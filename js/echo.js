/* ========================================
   js/echo.js - 回响系统控制器
   ======================================== */

const EchoSystem = {
  // === 获取文件的回响版本 ===
  getFileEchoes(filePath) {
    const file = FILES[filePath];
    if (!file) return [];

    // 优先使用文件定义中的 echoVersions，回退到 FILE_ECHO_MAP
    const echoIds = file.echoVersions || (FILE_ECHO_MAP && FILE_ECHO_MAP[filePath]) || [];
    if (!echoIds || echoIds.length === 0) return [];

    return echoIds.filter(echoId => {
      return this.isEchoAvailable(echoId);
    }).map(echoId => ECHO_VERSIONS[echoId]);
  },

  // === 判断回响版本是否可见 ===
  isEchoAvailable(echoId) {
    const echo = ECHO_VERSIONS[echoId];
    if (!echo) return false;

    // Lv.3+: 全部可见
    if (GameState.echoLevel >= 3) return true;

    // Lv.2: loopNumber <= 200 可见
    if (GameState.echoLevel >= 2 && echo.loopNumber <= 200) return true;

    // Lv.1: 10%概率闪烁显示（实际在UI中处理）
    if (GameState.echoLevel >= 1) return true; // 在UI中显示但不稳定

    return false;
  },

  // === 标记回响已查看 ===
  markEchoViewed(echoId) {
    if (!GameState.viewedEchoes.includes(echoId)) {
      GameState.viewedEchoes.push(echoId);
      GameStore.checkGates();
      GameStore.autoSave();
    }
  },

  // === 获取回响等级信息 ===
  getLevelInfo() {
    return ECHO_LEVELS[GameState.echoLevel] || ECHO_LEVELS[0];
  },

  // === 升级回响等级 ===
  setLevel(level) {
    if (level > GameState.echoLevel) {
      GameState.echoLevel = level;
      SceneManager.updateEchoEffects();
      GameStore.notify('echoLevel', level);
      GameStore.autoSave();

      const info = ECHO_LEVELS[level];
      if (info) {
        App.showNotification(`回响系统升级：Lv.${level} ${info.name}\n${info.desc}`);
      }
    }
  },

  // === 触发故障效果 ===
  triggerGlitch() {
    const level = GameState.echoLevel;
    if (level === 0) return;

    // Lv.1: 文字闪烁
    if (level >= 1 && Math.random() < 0.3) {
      this.flickerText();
    }

    // Lv.4: 屏幕故障
    if (level >= 4 && Math.random() < 0.2) {
      this.screenGlitch();
    }
  },

  flickerText() {
    const windows = document.querySelectorAll('.window-content');
    windows.forEach(w => {
      w.classList.add('echo-text-flicker');
      setTimeout(() => w.classList.remove('echo-text-flicker'), 100);
    });
  },

  screenGlitch() {
    const desktop = document.getElementById('desktop');
    if (desktop) {
      desktop.classList.add('screen-glitch');
      setTimeout(() => desktop.classList.remove('screen-glitch'), 100);
    }
  },

  // === 获取浏览器历史的回响版本 ===
  getBrowserHistoryEchoes() {
    if (GameState.echoLevel < 2) return [];
    return ['echo_search_early', 'echo_search_late'].filter(id => this.isEchoAvailable(id));
  },

  // === 随机触发回响效果（定时器） ===
  startRandomGlitches() {
    setInterval(() => {
      if (GameState.echoLevel > 0 && GameState.scene >= 2) {
        this.triggerGlitch();
      }
    }, 15000); // 每15秒检查一次
  },
};