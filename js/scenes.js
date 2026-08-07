/* ========================================
   js/scenes.js - 场景控制器
   ======================================== */

const SceneManager = {
  currentWindow: null,
  openWindows: {},
  windowZIndex: 100,

  // === 场景切换 ===
  transitionTo(act, scene) {
    GameState.act = act;
    GameState.scene = scene;
    GameStore.notify('scene', scene);
    GameStore.autoSave();
    this.onSceneChange(scene);
  },

  onSceneChange(scene) {
    switch(scene) {
      case 0:
        this.startPrologue();
        break;
      case 1:
        this.showLockScreen();
        break;
      case 2:
        this.showDesktop();
        break;
      case 5:
        // 邮箱登录成功后，邮箱自动打开
        break;
      case 10:
        this.triggerScene10();
        break;
      case 14:
        this.triggerScene14();
        break;
      case 15:
        this.triggerScene15();
        break;
      case 16:
        this.triggerScene16();
        break;
      case 17:
        this.triggerScene17();
        break;
    }
  },

  // === Scene 0: 前言 ===
  startPrologue() {
    const prologue = document.getElementById('prologue');
    prologue.classList.remove('hidden');
    const textContainer = prologue.querySelector('.prologue-text');

    const lines = [
      "2028年12月1日。",
      "",
      "你站在林家公馆二楼，父亲林俊生的书房门口。",
      "",
      "刚从M国回国的长途飞行让你有些疲惫，但此刻你精神紧绷。",
      "今天是父亲50岁的生日，也是你们父子关系冰封三年后的第一次见面。",
      "",
      "你原本做好了争吵的准备，做好了应对他一贯威严训斥的准备。",
      "",
      "但当你推开那扇厚重的红木门时，迎接你的只有死一般的寂静。",
      "",
      "整座豪宅像是一个巨大的、精美的空壳。",
      "",
      "父亲林俊生，这位S市赫赫有名的商业巨鳄，",
      "就在你即将踏入这座房子的时刻，凭空蒸发了。",
      "",
      "你的目光落在了宽大的书桌正中央。",
      "",
      "那里孤零零地放着一台笔记本电脑。",
      "",
      "这似乎是他特意留给你的，又或者是他匆忙消失前来不及关闭的。",
    ];

    textContainer.innerHTML = '';
    lines.forEach((line, i) => {
      const p = document.createElement('p');
      p.textContent = line || '\u00A0';
      p.style.animationDelay = (i * 0.6) + 's';
      textContainer.appendChild(p);
    });

    // 点击跳过
    let prologueClicked = false;
    prologue.onclick = () => {
      if (!prologueClicked) {
        prologueClicked = true;
        // 显示所有文字
        textContainer.querySelectorAll('p').forEach(p => {
          p.classList.add('skip-anim');
          p.style.opacity = '1';
        });
        // 3秒后过渡到锁屏
        setTimeout(() => {
          this.transitionTo(1, 1);
        }, 3000);
      } else {
        this.transitionTo(1, 1);
      }
    };

    // 自动过渡（所有文字显示完毕后）
    const totalTime = lines.length * 600 + 4000;
    setTimeout(() => {
      if (!prologueClicked) {
        prologueClicked = true;
        this.transitionTo(1, 1);
      }
    }, totalTime);
  },

  // === Scene 1: 锁屏 ===
  showLockScreen() {
    document.getElementById('prologue').classList.add('hidden');
    const lockscreen = document.getElementById('lockscreen');
    lockscreen.classList.remove('hidden');

    // 更新时钟
    this.updateLockClock();

    lockscreen.onclick = () => {
      lockscreen.classList.add('hidden');
      document.getElementById('loginScreen').classList.remove('hidden');
      document.getElementById('loginPassword').focus();
    };
  },

  updateLockClock() {
    const now = new Date();
    const h = String(now.getHours()).padStart(2, '0');
    const m = String(now.getMinutes()).padStart(2, '0');
    const lockClock = document.getElementById('lockClock');
    const lockDate = document.getElementById('lockDate');
    if (lockClock) lockClock.textContent = h + ':' + m;
    if (lockDate) lockDate.textContent = '2028年12月1日 周五';
  },

  // === Scene 2: 桌面 ===
  showDesktop() {
    document.getElementById('loginScreen').classList.add('hidden');
    document.getElementById('lockscreen').classList.add('hidden');

    // 加载动画
    const loading = document.createElement('div');
    loading.className = 'desktop-loading';
    loading.innerHTML = '<div class="spinner"></div><div class="loading-text">正在加载桌面...</div>';
    document.body.appendChild(loading);

    setTimeout(() => {
      loading.remove();
      const desktop = document.getElementById('desktop');
      desktop.classList.remove('hidden');

      this.renderDesktopIcons();
      this.renderTaskbarIcons();
      this.startTaskbarClock();
      this.updateEchoEffects();

      // 记事本首次脉动
      const notepadIcon = document.querySelector('.app-icon[data-app="notepad"]');
      if (notepadIcon) {
        notepadIcon.classList.add('pulse-once');
        setTimeout(() => notepadIcon.classList.remove('pulse-once'), 500);
      }

      GameStore.resetActionTimer();
    }, 2000);
  },

  // === 渲染桌面图标 ===
  renderDesktopIcons() {
    const container = document.getElementById('desktopIcons');
    container.innerHTML = '';

    Object.entries(APP_CONFIG).forEach(([appKey, config]) => {
      const isUnlocked = GameState.unlockedApps.includes(appKey) || config.defaultUnlock || (config.gate && GameState.unlockedGates.includes(config.gate));
      const icon = document.createElement('div');
      icon.className = 'app-icon';
      icon.dataset.app = appKey;

      if (!isUnlocked) {
        icon.classList.add('disabled');
      }

      // 高亮条件
      if (appKey === 'email' && GameState.flags.foundEmailCredentials && !isUnlocked) {
        icon.classList.add('highlighted');
      }

      icon.innerHTML = `
        <div class="icon-emoji">${config.icon}</div>
        <div class="icon-label">${config.label}</div>
      `;

      icon.ondblclick = () => {
        if (isUnlocked) {
          this.openApp(appKey);
        } else if (appKey === 'email' && GameState.flags.foundEmailCredentials) {
          this.openApp('email');
        } else {
          App.showNotification("该应用当前不可用");
        }
      };

      // 单击也支持打开（方便移动端）
      let clickTimer = null;
      icon.onclick = () => {
        if (clickTimer) {
          clearTimeout(clickTimer);
          clickTimer = null;
          if (isUnlocked || (appKey === 'email' && GameState.flags.foundEmailCredentials)) {
            this.openApp(appKey);
          } else {
            App.showNotification("该应用当前不可用");
          }
        } else {
          clickTimer = setTimeout(() => {
            clickTimer = null;
          }, 300);
        }
      };

      container.appendChild(icon);
    });

    // 桌面文件（gate_10后出现）
    if (GameState.flags.finalFileAppeared) {
      const fileIcon = document.createElement('div');
      fileIcon.className = 'desktop-file desktop-file-appear';
      fileIcon.innerHTML = '<div class="file-emoji">📄</div><div class="file-label">给安安.txt</div>';
      fileIcon.ondblclick = () => this.openApp('notepad', 'D:\\给安安.txt');
      fileIcon.onclick = () => {
        let t = null;
        if (t) { clearTimeout(t); t = null; this.openApp('notepad', 'D:\\给安安.txt'); }
        else { t = setTimeout(() => { t = null; }, 300); }
      };
      container.appendChild(fileIcon);
    }
  },

  // === 渲染任务栏图标 ===
  renderTaskbarIcons() {
    const container = document.getElementById('taskbarIcons');
    container.innerHTML = '';

    ['notepad', 'fileexplorer', 'email', 'browser', 'wechat'].forEach(appKey => {
      const config = APP_CONFIG[appKey];
      if (!config) return;

      const isUnlocked = GameState.unlockedApps.includes(appKey) || config.defaultUnlock || (config.gate && GameState.unlockedGates.includes(config.gate));
      const icon = document.createElement('div');
      icon.className = 'taskbar-app-icon';
      icon.dataset.app = appKey;

      if (!isUnlocked && !(appKey === 'email' && GameState.flags.foundEmailCredentials)) {
        icon.style.opacity = '0.3';
      }

      icon.textContent = config.icon;
      icon.title = config.label;
      icon.onclick = () => {
        if (isUnlocked || (appKey === 'email' && GameState.flags.foundEmailCredentials)) {
          this.openApp(appKey);
        } else {
          App.showNotification("该应用当前不可用");
        }
      };

      container.appendChild(icon);
    });
  },

  // === 任务栏时钟 ===
  startTaskbarClock() {
    const update = () => {
      const now = new Date();
      const h = String(now.getHours()).padStart(2, '0');
      const m = String(now.getMinutes()).padStart(2, '0');
      const timeEl = document.getElementById('taskbarTime');
      const dateEl = document.getElementById('taskbarDate');
      if (timeEl) timeEl.textContent = h + ':' + m;
      if (dateEl) dateEl.textContent = '2028/12/1';
    };
    update();
    setInterval(update, 1000);
  },

  // === 打开应用 ===
  openApp(appKey, params) {
    GameStore.resetActionTimer();

    // 如果窗口已存在，聚焦它
    if (this.openWindows[appKey]) {
      this.focusWindow(appKey);
      // 重新渲染内容（可能有回响变化）
      this.refreshApp(appKey, params);
      return;
    }

    const config = APP_CONFIG[appKey];
    const windowId = 'win_' + appKey;
    const win = this.createWindow(windowId, config.label, appKey);

    this.openWindows[appKey] = win;
    this.currentWindow = appKey;

    // 渲染应用内容
    const content = win.querySelector('.window-content');
    switch(appKey) {
      case 'notepad':
        NotepadApp.render(content, params);
        break;
      case 'email':
        EmailApp.render(content, params);
        break;
      case 'browser':
        BrowserApp.render(content, params);
        break;
      case 'wechat':
        WeChatApp.render(content, params);
        break;
      case 'recyclebin':
        RecycleBinApp.render(content, params);
        break;
      case 'fileexplorer':
        FileExplorerApp.render(content, params);
        break;
      case 'wps':
        WpsApp.render(content, params);
        break;
      case 'photos':
        PhotosApp.render(content, params);
        break;
      case 'calculator':
        CalculatorApp.render(content, params);
        break;
    }

    // 更新任务栏
    this.updateTaskbarActive();
  },

  refreshApp(appKey, params) {
    const win = this.openWindows[appKey];
    if (!win) return;
    const content = win.querySelector('.window-content');
    switch(appKey) {
      case 'notepad': NotepadApp.render(content, params); break;
      case 'email': EmailApp.render(content, params); break;
      case 'browser': BrowserApp.render(content, params); break;
      case 'wechat': WeChatApp.render(content, params); break;
      case 'recyclebin': RecycleBinApp.render(content, params); break;
      case 'fileexplorer': FileExplorerApp.render(content, params); break;
    }
  },

  // === 创建窗口 ===
  createWindow(id, title, appKey) {
    const container = document.getElementById('windowContainer');
    const win = document.createElement('div');
    win.className = 'window focused';
    win.id = id;
    win.dataset.app = appKey;

    // 窗口位置和大小
    const offsets = Object.keys(this.openWindows).length;
    win.style.left = (80 + offsets * 30) + 'px';
    win.style.top = (20 + offsets * 30) + 'px';
    win.style.width = this.getDefaultWindowSize(appKey).w + 'px';
    win.style.height = this.getDefaultWindowSize(appKey).h + 'px';
    win.style.zIndex = ++this.windowZIndex;

    win.innerHTML = `
      <div class="window-titlebar">
        <div class="window-title">${title}</div>
        <div class="window-controls">
          <button class="window-btn minimize" onclick="SceneManager.minimizeWindow('${appKey}')">─</button>
          <button class="window-btn maximize" onclick="SceneManager.toggleMaximize('${appKey}')">□</button>
          <button class="window-btn close" onclick="SceneManager.closeWindow('${appKey}')">✕</button>
        </div>
      </div>
      <div class="window-content"></div>
    `;

    // 拖动
    this.makeDraggable(win);

    // 聚焦
    win.onclick = () => this.focusWindow(appKey);

    container.appendChild(win);

    // 取消其他窗口的聚焦
    Object.values(this.openWindows).forEach(w => {
      if (w !== win) w.classList.remove('focused');
    });

    return win;
  },

  getDefaultWindowSize(appKey) {
    const sizes = {
      notepad: { w: 600, h: 500 },
      email: { w: 900, h: 600 },
      browser: { w: 800, h: 600 },
      wechat: { w: 800, h: 550 },
      recyclebin: { w: 700, h: 500 },
      fileexplorer: { w: 800, h: 550 },
      wps: { w: 700, h: 550 },
      photos: { w: 700, h: 500 },
      calculator: { w: 320, h: 420 },
    };
    return sizes[appKey] || { w: 600, h: 500 };
  },

  // === 窗口拖动 ===
  makeDraggable(win) {
    const titlebar = win.querySelector('.window-titlebar');
    let isDragging = false;
    let startX, startY, startLeft, startTop;

    titlebar.onmousedown = (e) => {
      if (e.target.classList.contains('window-btn')) return;
      isDragging = true;
      startX = e.clientX;
      startY = e.clientY;
      startLeft = parseInt(win.style.left);
      startTop = parseInt(win.style.top);
      win.classList.add('dragging');
      e.preventDefault();
    };

    document.onmousemove = (e) => {
      if (!isDragging) return;
      const newLeft = startLeft + e.clientX - startX;
      const newTop = Math.max(0, startTop + e.clientY - startY);
      win.style.left = newLeft + 'px';
      win.style.top = newTop + 'px';
    };

    document.onmouseup = () => {
      if (isDragging) {
        isDragging = false;
        win.classList.remove('dragging');
      }
    };
  },

  // === 窗口操作 ===
  focusWindow(appKey) {
    const win = this.openWindows[appKey];
    if (!win) return;
    win.style.zIndex = ++this.windowZIndex;
    Object.values(this.openWindows).forEach(w => w.classList.remove('focused'));
    win.classList.add('focused');
    this.currentWindow = appKey;
    this.updateTaskbarActive();
  },

  closeWindow(appKey) {
    const win = this.openWindows[appKey];
    if (!win) return;
    win.remove();
    delete this.openWindows[appKey];
    if (this.currentWindow === appKey) {
      this.currentWindow = null;
    }
    this.updateTaskbarActive();
  },

  minimizeWindow(appKey) {
    const win = this.openWindows[appKey];
    if (!win) return;
    win.style.display = 'none';
    this.updateTaskbarActive();
  },

  toggleMaximize(appKey) {
    const win = this.openWindows[appKey];
    if (!win) return;
    if (win.dataset.maximized === 'true') {
      win.dataset.maximized = 'false';
      win.style.width = this.getDefaultWindowSize(appKey).w + 'px';
      win.style.height = this.getDefaultWindowSize(appKey).h + 'px';
      win.style.left = '80px';
      win.style.top = '20px';
    } else {
      win.dataset.maximized = 'true';
      win.style.left = '0';
      win.style.top = '0';
      win.style.width = '100%';
      win.style.height = 'calc(100% - 48px)';
    }
  },

  updateTaskbarActive() {
    document.querySelectorAll('.taskbar-app-icon').forEach(icon => {
      const app = icon.dataset.app;
      if (this.openWindows[app] && this.openWindows[app].style.display !== 'none') {
        icon.classList.add('active');
      } else {
        icon.classList.remove('active');
      }
    });
  },

  // === 回响效果更新 ===
  updateEchoEffects() {
    const desktop = document.getElementById('desktop');
    if (!desktop) return;

    // 移除旧的回响等级类
    for (let i = 0; i <= 4; i++) {
      desktop.classList.remove('echo-lv' + i);
    }
    desktop.classList.add('echo-lv' + GameState.echoLevel);
  },

  // === Scene 10: 多线交汇 ===
  triggerScene10() {
    const text = `你揉了揉眼睛。\n\n刚才那个文件……内容是不是变了？\n\n你不确定。\n也许是长途飞行太累了。\n也许是时差。\n\n你看了看右下角的时钟。\n08:47。\n2028年12月1日。\n\n你记得自己已经在这台电脑前坐了很久了。\n但时钟……好像没怎么动过？`;
    App.showNarrative(text, () => {
      GameState.scene = 11;
      GameStore.autoSave();
    });
  },

  // === Scene 14: 玩家觉醒 ===
  triggerScene14() {
    const text = `你停下了。\n\n不是因为你找到了答案。\n是因为你突然意识到一件事。\n\n你看了这么多文件，这么多邮件，这么多聊天记录。\n你在这台电脑前坐了多久了？\n一小时？两小时？五小时？\n\n但窗外……还是早晨。\n时钟……还是8点多。\n\n你试过关机。\n你试过修改时间。\n你试过离开这个房间。\n\n你做不到。\n\n因为你不在这个房间里。\n你在这台电脑里。\n不——\n你在12月1日里。\n\n就像父亲在499次循环里一样。\n你也在循环。\n但你不知道。\n你不知道自己已经在这个"早晨"醒来过多少次了。\n\n每一次，你都推开书房的门。\n每一次，你都坐到电脑前。\n每一次，你都读着同样的文件。\n然后你忘记。\n然后你再醒来。\n\n你以为这是第一次。\n但也许这是第一千次。\n\n父亲用499次循环没能救你。\n最后他选择了消失。\n\n而你的循环……\n什么时候才会结束？`;
    App.showNarrative(text, () => {
      // gate_10 触发
      if (!GameState.flags.finalFileAppeared) {
        GameStore.setFlag('finalFileAppeared', true);
        GameStore.addToArray('unlockedPaths', "D:\\给安安.txt");
        this.renderDesktopIcons();
        App.showNotification("桌面正中央出现了新文件：给安安.txt");
      }
    });
  },

  // === Scene 15: 父亲遗言 ===
  triggerScene15() {
    this.openApp('notepad', 'D:\\给安安.txt');
  },

  // === Scene 16: 结局选择 ===
  triggerScene16() {
    const overlay = document.createElement('div');
    overlay.className = 'narrative-overlay';
    overlay.style.zIndex = 9500;

    // 计算可选项
    const fragmentCount = GameState.readFiles.length + GameState.readEmails.length +
                         GameState.readChats.length + GameState.viewedEchoes.length;
    const echoViewed = GameState.viewedEchoes.length;

    const options = [
      { id: 'breaker', text: '"不。我不要这种保护。\n如果爸爸的存在换来的是这种结果——\n那我宁愿打破它。\n哪怕代价是失去他所做的一切。"', label: '打破循环' },
      { id: 'echo', text: '"爸爸用499次和自己的存在换来了我的命。\n我不能让它白费。\n我留在这里。\n等待。"', label: '继续等待' },
    ];

    if (echoViewed >= 5) {
      options.push({
        id: 'peace',
        text: '"我明白了。\n爸爸不是要我找他。\n爸爸是要我……活。\n\n好。\n我活。"',
        label: '接受一切'
      });
    }

    overlay.innerHTML = `
      <div class="narrative-text" style="text-align:center; margin-bottom:40px;">
        屏幕渐暗。\n\n${options.length}个选择浮现在黑暗中。
      </div>
      <div style="display:flex; flex-direction:column; gap:20px; max-width:500px;">
        ${options.map((opt, i) => `
          <button class="ending-choice-btn" data-ending="${opt.id}" style="
            padding: 20px 30px;
            background: rgba(255,255,255,0.05);
            border: 1px solid rgba(255,255,255,0.2);
            color: #ddd;
            border-radius: 8px;
            font-size: 14px;
            line-height: 2;
            cursor: pointer;
            white-space: pre-line;
            text-align: left;
            font-family: inherit;
            transition: all 0.2s;
          " onmouseover="this.style.background='rgba(255,255,255,0.1)'" onmouseout="this.style.background='rgba(255,255,255,0.05)'">
            <div style="font-size:12px; color:#888; margin-bottom:8px;">[选项${String.fromCharCode(65+i)}: ${opt.label}]</div>
            ${opt.text}
          </button>
        `).join('')}
      </div>
    `;

    document.body.appendChild(overlay);

    overlay.querySelectorAll('.ending-choice-btn').forEach(btn => {
      btn.onclick = () => {
        const endingId = btn.dataset.ending;
        overlay.remove();
        this.triggerEnding(endingId);
      };
    });
  },

  // === Scene 17: 结局演出 ===
  triggerEnding(endingId) {
    // 选项B特殊处理：回响查看率≤50%时变为「知晓之痛」变体
    if (endingId === 'echo') {
      const totalEchoes = Object.keys(ECHO_VERSIONS).length;
      const echoRate = GameState.viewedEchoes.length / totalEchoes;
      if (echoRate <= 0.5) {
        endingId = 'awareness_variant';
      }
    }

    const endings = {
      breaker: {
        title: '破局者',
        text: `你选择了打破循环。\n\n你闭上眼睛，用力——\n不是用肌肉，是用某种你说不清的力量。\n\n桌面碎裂。\n文件消失。\n12月1日……碎了。\n\n你睁开眼。\n窗外是阳光。\n日历上写着……12月2日。\n\n你自由了。\n但当你翻看手机通讯录时——\n没有"爸爸"。\n没有"林俊生"。\n那个名字，那个位置，空空荡荡。\n\n你记不起他的脸。\n但你的心口有一种说不清的空。\n好像有人曾经在那里。\n好像有人为了你，把自己从世界上删掉了。\n\n你想哭。\n但你不知道为什么。\n\n你走出公馆。\n阳光很好。\n但你一个人都不认识了。\n公馆的佣人叫你"林先生"——\n不是"林公子"。\n因为这里没有"林俊生"了。\n\n你自由了。\n代价是——\n你永远不会知道，有人爱过你。\n\n【破局者 · 完】`,
      },
      echo: {
        title: '回响之继',
        text: `你选择了继续等待。\n\n你坐在电脑前。\n一天又一天——不，是同一天，一遍又一遍。\n\n你开始理解父亲了。\n499次。\n他每一次醒来都以为这是第一次。\n就像你现在一样。\n\n但渐渐地，你开始记住了。\n潜意识里的恐惧变成了清醒的记忆。\n你知道自己在循环了。\n你知道父亲为你做了什么。\n\n你拿起笔，在桌上的纸上写：\n"如果你看到这行字，说明又过了一轮。\n你在12月1日。你在循环。\n爸爸用命换了你的命。\n别打破它。接受它。\n去看D:\\给安安.txt"\n\n你放下笔。\n然后你忘了。\n然后你醒来，看到桌上有张纸条。\n"如果你看到这行字……"\n\n你成了新的回响者。\n用文字给自己留信。\n一遍又一遍。\n\n也许有一天，纸条会失效。\n也许那一天就是终点。\n\n但不是今天。\n今天是12月1日。\n你的父亲50岁生日。\n\n你不知道为什么，但你哭了。\n\n【回响之继 · 完】`,
      },
      peace: {
        title: '安息（真结局）',
        text: `你选择了接受。\n\n不是放弃。不是认输。\n是接受。\n\n你接受了父亲的爱。\n你接受了父亲的笨拙。\n你接受了499次的失败。\n你接受了他用存在换来的这个"暂停"。\n\n你坐在电脑前，看着"给安安.txt"的最后一行：\n\n"偶尔想起一个说不清是谁的人。\n那就够了。"\n\n你说："够了。"\n\n屏幕开始变亮。\n不是故障，是阳光。\n\n你抬头。\n窗外——\n是朝阳。\n\n不是12月1日的早晨。\n是12月2日的早晨。\n\n时钟跳了一下。\n08:00。\n12月2日。\n\n时间……动了。\n\n你站起身。\n你的腿很麻——好像坐了很久很久。\n但你的心很轻。\n\n你走出书房，走下楼梯。\n公馆的佣人看到你，愣了一下：\n"林公子？您……您怎么还在？"\n"林总他……"\n\n她顿住了。\n因为她也想不起来"林总"是谁了。\n只有公馆还在。\n只有你的房间还在。\n只有冰箱里有一排糖醋排骨——\n你不知道谁做的，但闻起来很熟悉。\n\n你打开门。\n12月2日的阳光照在你脸上。\n\n你不知道未来会怎样。\n但你活着。\n有人用499次和全部的存在确保了这一点。\n\n你深吸一口气。\n\n"爸——"\n\n没有人回应。\n但你笑了。\n\n"谢谢你。"\n\n【安息 · 真结局 · 完】`,
      },
      oblivion: {
        title: '遗忘之眠',
        text: `你合上了电脑。\n\n眼皮很沉。\n你不知道自己在电脑前坐了多久。\n那些文件、邮件、聊天记录……\n它们在你脑子里搅成一团。\n但你没看多少。\n大部分东西你都没点开。\n\n算了。\n明天再看吧。\n\n你趴在桌上。\n闭上了眼。\n\n……\n\n……\n\n……\n\n闹钟响了。\n\n08:00。\n12月1日。\n\n你揉揉眼睛，从书房的桌上抬起头。\n电脑屏幕亮着。\n还是那个桌面。\n还是那个时间。\n\n你记不清昨晚看了什么。\n好像有些文件？\n好像有一封邮件？\n算了，想不起来了。\n\n你站起身，伸了个懒腰。\n窗外是早晨的阳光。\n今天爸爸过生日。\n等他回来，一家人好好吃顿饭。\n\n你走出书房。\n你没有回头看那台电脑。\n\n你不知道你在循环。\n你不知道你昨天就坐在这里。\n你不知道前天也是。\n\n你什么都不知道。\n\n这或许……\n也是一种幸福。\n\n【遗忘之眠 · 完】`,
      },
      awareness: {
        title: '知晓之痛',
        text: `你合上了电脑。\n\n但睡不着。\n\n你看了很多。\n文件、邮件、聊天记录、搜索历史……\n有些东西不对劲。\n你清楚这一点。\n\n时间不对。\n你在这台电脑前坐了很久，但窗外还是早晨。\n那些搜索记录——"时间循环""以命换命"——\n它们是什么意思？\n那个叫李思的人是谁？\n爸爸在研究什么？\n\n你知道爸爸失踪了。\n你知道有些事情超出了你的理解。\n但你拼不出完整的图。\n碎片散落一地，你捡起了一些，\n但它们不构成一幅画。\n\n你坐在黑暗中。\n屏幕已经暗了。\n但你总觉得它在看着你。\n\n你试着不去想。\n但你闭上眼，脑子里全是那些字——\n"循环"\n"499"\n"安安"\n"以命换命"\n\n你不知道它们连在一起意味着什么。\n但你的心在发沉。\n\n你趴在桌上。\n你睡不着。\n你也不知道该做什么。\n\n你就这样待着。\n在12月1日的早晨。\n不知道时间会不会走。\n不知道爸爸去了哪里。\n不知道自己该不该继续找。\n\n你只知道——\n有些东西你看到了。\n但有些东西你错过了。\n而你不知道错过的那些，\n是不是最重要的。\n\n【知晓之痛 · 完】`,
      },
      awareness_variant: {
        title: '知晓之痛',
        text: `你选择了继续等待。\n\n你坐在电脑前。\n等着。\n\n但你不确定自己在等什么。\n\n你看了那些文件。\n你读了那些邮件。\n你知道父亲做了什么——\n用499次循环，用自己的存在，\n换你活着。\n\n但你没看完所有的回响。\n那些文件内容的变化——\n那些从不同循环中渗透出来的文字——\n你没注意。\n或者你看到了，但没理解。\n\n所以你坐在这里。\n你知道自己在循环。\n你知道父亲牺牲了。\n但你不完全理解这意味着什么。\n\n你选择等待。\n但你不知道在等什么。\n你选择不打破。\n但你不确定不打破是不是对的。\n\n你拿起笔，想写点什么。\n但写不出来。\n\n你放下笔。\n看着屏幕。\n看着12月1日。\n\n你选择了不选择。\n你选择了留在原地。\n\n这不是放弃。\n这是——\n不知道该怎么做时的沉默。\n\n也许下一次，你会看得更多。\n也许下一次，你会理解更多。\n\n但下一次是什么时候？\n你不知道。\n你只知道现在是12月1日。\n永远是12月1日。\n\n【知晓之痛 · 完】`,
      },
    };

    const ending = endings[endingId];
    if (!ending) return;

    GameState.ending = endingId;
    GameStore.setFlag('madeChoice', true);
    GameStore.autoSave();

    const screen = document.getElementById('endingScreen');
    const textEl = document.getElementById('endingText');
    screen.classList.remove('hidden');

    // 逐行显示
    textEl.innerHTML = '';
    const lines = ending.text.split('\n');
    lines.forEach((line, i) => {
      const p = document.createElement('p');
      p.textContent = line || '\u00A0';
      p.style.opacity = '0';
      p.style.transition = 'opacity 0.8s';
      p.style.animationDelay = (i * 0.15) + 's';
      textEl.appendChild(p);
      setTimeout(() => { p.style.opacity = '1'; }, i * 150);
    });

    // 结局统计画面（延迟显示）
    const statsEl = document.getElementById('endingStats');
    if (statsEl) {
      statsEl.innerHTML = '';
      statsEl.classList.remove('show');
      const totalLines = lines.length;
      const showDelay = totalLines * 150 + 2000;

      setTimeout(() => {
        const rate = GameStore.getFragmentRate();
        const ratePercent = Math.round(rate * 100);
        const echoCount = GameState.viewedEchoes.length;
        const totalEchoes = Object.keys(ECHO_VERSIONS).length;

        const hints = {
          oblivion: '你错过了很多。这台电脑里还有更多故事……',
          awareness: '有些文件的内容似乎在变化。你注意到了吗？',
          awareness_variant: '那些回响版本——也许还有更多没看到的……',
          breaker: '如果选择继续等待，结局会不同吗？',
          echo: '如果接受一切呢？也许那才是父亲想要的。',
          peace: '你已经看到了全部的真相。',
        };

        statsEl.innerHTML = `
          ────────────────────────<br>
          碎片收集率: ${ratePercent}%<br>
          回响版本查看: ${echoCount}/${totalEchoes}<br>
          <span class="stat-hint">${hints[endingId] || ''}</span>
        `;
        statsEl.classList.add('show');
      }, showDelay);
    }
  },

  triggerScene17() {
    // 由 triggerEnding 处理
  },
};