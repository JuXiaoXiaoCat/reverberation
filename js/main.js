/* ========================================
   js/main.js - 游戏初始化 + 主循环
   ======================================== */

const App = {
  init() {
    GameStore.init();

    // 检查是否有存档
    if (SaveSystem.hasSave()) {
      // 尝试加载存档
      SaveSystem.load();
    }

    // 启动场景
    if (GameState.scene === 0) {
      this.startNewGame();
    } else {
      // 从存档恢复
      this.resumeGame();
    }

    // 启动提示系统
    HintSystem.start();

    // 启动回响随机故障
    EchoSystem.startRandomGlitches();

    // 监听状态变化
    GameStore.subscribe((key, value) => {
      if (key === 'echoLevel') {
        SceneManager.updateEchoEffects();
      }
      if (key === 'gate') {
        SceneManager.renderDesktopIcons();
        SceneManager.renderTaskbarIcons();
      }
    });

    // 登录按钮事件
    const loginInput = document.getElementById('loginPassword');
    if (loginInput) {
      loginInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') this.loginAttempt();
      });
    }
  },

  startNewGame() {
    GameState.scene = 0;
    SceneManager.transitionTo(1, 0);
  },

  resumeGame() {
    // 隐藏所有场景
    document.getElementById('prologue').classList.add('hidden');
    document.getElementById('lockscreen').classList.add('hidden');
    document.getElementById('loginScreen').classList.add('hidden');

    if (GameState.scene >= 2) {
      document.getElementById('desktop').classList.remove('hidden');
      SceneManager.renderDesktopIcons();
      SceneManager.renderTaskbarIcons();
      SceneManager.startTaskbarClock();
      SceneManager.updateEchoEffects();
    } else if (GameState.scene === 1) {
      SceneManager.showLockScreen();
    }
  },

  // === 登录密码验证 ===
  loginAttempt() {
    const input = document.getElementById('loginPassword').value;
    const result = PuzzleSystem.verifyPassword('p01_login', input);

    const errorEl = document.getElementById('loginError');
    const hintsEl = document.getElementById('loginHintsArea');

    if (result.success) {
      errorEl.textContent = '';
      hintsEl.textContent = '';
      SceneManager.transitionTo(1, 2);
    } else {
      errorEl.textContent = '密码错误';
      if (result.hint) {
        hintsEl.textContent = result.hint;
      }
      document.getElementById('loginPassword').value = '';
      document.getElementById('loginPassword').focus();
    }
  },

  // === 任务栏搜索 ===
  taskbarSearch(e) {
    if (e.key === 'Enter') {
      App.showNotification("无结果");
      e.target.value = '';
    }
  },

  // === 开始按钮 ===
  clickStart() {
    const menu = document.getElementById('startMenu');
    menu.classList.remove('hidden');
  },

  closeStartMenu() {
    document.getElementById('startMenu').classList.add('hidden');
  },

  // === 合上电脑（早期退出结局） ===
  closeLaptop() {
    document.getElementById('startMenu').classList.add('hidden');

    // 如果已经到了觉醒阶段或结局选择，不允许退出
    if (GameState.scene >= 14 || GameState.flags.madeChoice || GameState.flags.finalFileAppeared) {
      this.showNotification("你放不下这台电脑。有什么还没看完。");
      return;
    }

    // 计算碎片收集率
    const rate = GameStore.getFragmentRate();

    if (rate < 0.40) {
      // 遗忘之眠
      SceneManager.triggerEnding('oblivion');
    } else if (rate < 0.70) {
      // 知晓之痛
      SceneManager.triggerEnding('awareness');
    } else {
      // 碎片率高但未到达结局选择 → 确认对话框
      const overlay = document.createElement('div');
      overlay.className = 'narrative-overlay';
      overlay.style.zIndex = 9500;
      overlay.innerHTML = `
        <div class="narrative-text" style="text-align:center; max-width:450px;">
          你看了看屏幕上的时间。\n\n还是早上八点多。\n你看了很久了，但窗外天色没变。\n\n你已经发现了很多。\n但好像……还差什么。\n\n真的要合上电脑吗？
        </div>
        <div style="display:flex; gap:16px; justify-content:center; margin-top:24px;">
          <button id="confirmClose" style="padding:10px 24px; background:rgba(255,255,255,0.05); border:1px solid rgba(255,255,255,0.2); color:#ddd; border-radius:6px; cursor:pointer; font-family:inherit;">合上电脑</button>
          <button id="cancelClose" style="padding:10px 24px; background:rgba(255,255,255,0.05); border:1px solid rgba(255,255,255,0.2); color:#ddd; border-radius:6px; cursor:pointer; font-family:inherit;">继续调查</button>
        </div>
      `;
      document.body.appendChild(overlay);
      document.getElementById('confirmClose').onclick = () => {
        overlay.remove();
        SceneManager.triggerEnding('awareness');
      };
      document.getElementById('cancelClose').onclick = () => {
        overlay.remove();
      };
    }
  },

  // === 通知 ===
  showNotification(text) {
    const bubble = document.getElementById('hintBubble');
    if (!bubble) return;
    bubble.textContent = "📌 " + text;
    bubble.classList.remove('hidden');
    bubble.onclick = () => bubble.classList.add('hidden');

    setTimeout(() => {
      bubble.classList.add('hidden');
    }, 8000);
  },

  // === 叙事覆层 ===
  showNarrative(text, callback) {
    const overlay = document.getElementById('narrativeOverlay');
    const textEl = document.getElementById('narrativeText');
    const continueEl = document.getElementById('narrativeContinue');

    // 存储回调供 continueNarrative 使用
    this._narrativeCallback = callback;

    overlay.classList.remove('hidden');
    continueEl.classList.add('hidden');
    textEl.innerHTML = '';

    const lines = text.split('\n');
    lines.forEach((line, i) => {
      const p = document.createElement('p');
      p.textContent = line || '\u00A0';
      p.style.opacity = '0';
      p.style.transition = 'opacity 0.8s';
      textEl.appendChild(p);
      setTimeout(() => { p.style.opacity = '1'; }, i * 100);
    });

    const totalTime = lines.length * 100 + 500;
    setTimeout(() => {
      continueEl.classList.remove('hidden');
    }, totalTime);

    overlay.onclick = () => {
      // 快速显示所有文字
      const allShown = Array.from(textEl.children).every(p => p.style.opacity === '1');
      if (!allShown) {
        textEl.querySelectorAll('p').forEach(p => p.style.opacity = '1');
        continueEl.classList.remove('hidden');
      } else {
        this.continueNarrative();
      }
    };
  },

  continueNarrative() {
    this.dismissNarrative();
    if (this._narrativeCallback) {
      const cb = this._narrativeCallback;
      this._narrativeCallback = null;
      cb();
    }
  },

  dismissNarrative() {
    const overlay = document.getElementById('narrativeOverlay');
    overlay.classList.add('hidden');
  },

  // === 重新开始 ===
  restart() {
    if (confirm("确定要重新开始吗？当前进度将丢失。")) {
      GameStore.reset();
      document.getElementById('endingScreen').classList.add('hidden');
      // 清除所有窗口
      Object.keys(SceneManager.openWindows).forEach(app => {
        SceneManager.closeWindow(app);
      });
      this.startNewGame();
    }
  },

  // === 文件读取记录 ===
  readFile(filePath) {
    GameStore.addToArray('readFiles', filePath);
    PuzzleSystem.checkFileRead(filePath);
    GameStore.resetActionTimer();

    // 检查文件是否有触发门控
    const file = FILES[filePath];
    if (file && file.triggersGate) {
      const gate = GATES.find(g => g.id === file.triggersGate);
      if (gate) {
        GameStore.triggerGate(gate);
      }
    }

    // 检查是否解锁应用
    if (file && file.unlocksApp) {
      if (!GameState.unlockedApps.includes(file.unlocksApp)) {
        GameState.unlockedApps.push(file.unlocksApp);
        SceneManager.renderDesktopIcons();
        SceneManager.renderTaskbarIcons();
        App.showNotification(`${APP_CONFIG[file.unlocksApp].label} 已解锁`);
      }
    }
  },

  // === 邮件读取记录 ===
  readEmail(emailId) {
    GameStore.addToArray('readEmails', emailId);
    GameStore.resetActionTimer();
    GameStore.checkGates();
  },

  // === 聊天读取记录 ===
  readChat(chatId) {
    PuzzleSystem.checkChatRead(chatId);
    GameStore.resetActionTimer();
  },

  // === 页面访问记录 ===
  visitPage(pageId) {
    PuzzleSystem.checkPageVisit(pageId);
    GameStore.resetActionTimer();

    // 检查特定页面设置标志位
    if (pageId === 'cache_forbidden_art') {
      GameStore.setFlag('foundSacrificeTech', true);
    }

    // 检查页面是否触发门控
    const page = BROWSER.cachedPages[pageId];
    if (page && page.triggersGate) {
      const gate = GATES.find(g => g.id === page.triggersGate);
      if (gate) {
        GameStore.triggerGate(gate);
      }
    }
  },
};

// === 启动游戏 ===
window.addEventListener('DOMContentLoaded', () => {
  App.init();
});