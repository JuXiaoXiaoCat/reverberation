/* ========================================
   js/state.js - 状态管理（GameState + GameStore）
   ======================================== */

// === 完整游戏状态对象 ===
let GameState = {
  // === 进度 ===
  act: 1,
  scene: 0,
  echoLevel: 0,

  // === 探索记录 ===
  readFiles: [],
  readEmails: [],
  readChats: [],
  restoredFiles: [],
  viewedEchoes: [],
  visitedPages: [],

  // === 解锁状态 ===
  unlockedApps: ['notepad'],
  unlockedPaths: [],
  emailLoggedIn: false,
  showHiddenFiles: false,
  hiddenFolderUnlocked: false,
  unlockedGates: [],

  // === 谜题 ===
  completedPuzzles: [],
  attemptedPasswords: {},

  // === 标志位 ===
  flags: {
    foundEmailCredentials: false,
    emailLoggedIn: false,
    readAllStarred: false,
    foundEchoResearch: false,
    foundLoopJournal: false,
    understoodLoop: false,
    foundSacrificeTech: false,
    understoodSacrifice: false,
    finalFileAppeared: false,
    madeChoice: false,
    emailDecrypted: {},
  },

  // === 提示系统 ===
  hintLevel: 0,
  lastActionTime: Date.now(),
  hintCooldown: false,

  // === 结局 ===
  ending: null,

  // === 存档 ===
  saveTime: null,
  playTime: 0,
};

// === 应用配置 ===
const APP_CONFIG = {
  notepad: { icon: "📋", label: "记事本", defaultUnlock: true },
  email: { icon: "📧", label: "邮箱", defaultUnlock: false, gate: "gate_03" },
  browser: { icon: "🌐", label: "IE浏览器", defaultUnlock: false, gate: "gate_04" },
  wechat: { icon: "💬", label: "微信", defaultUnlock: false, gate: "gate_04" },
  recyclebin: { icon: "🗑️", label: "回收站", defaultUnlock: true },
  fileexplorer: { icon: "📁", label: "文件资源管理器", defaultUnlock: true },
  wps: { icon: "📝", label: "WPS文档", defaultUnlock: true },
  photos: { icon: "🖼️", label: "照片查看器", defaultUnlock: false, gate: "gate_02" },
  calculator: { icon: "🔢", label: "计算器", defaultUnlock: true },
};

// === GameStore: 观察者模式状态管理 ===
const GameStore = {
  state: null,
  listeners: [],

  init() {
    this.state = GameState;
  },

  set(key, value) {
    this.state[key] = value;
    this.notify(key, value);
    this.checkGates();
    this.autoSave();
  },

  setFlag(flag, value) {
    this.state.flags[flag] = value;
    this.notify('flags', this.state.flags);
    this.checkGates();
    this.autoSave();
  },

  addToArray(key, value) {
    if (!this.state[key].includes(value)) {
      this.state[key].push(value);
      this.notify(key, this.state[key]);
      this.checkGates();
      this.autoSave();
    }
  },

  removeFromArray(key, value) {
    const idx = this.state[key].indexOf(value);
    if (idx > -1) {
      this.state[key].splice(idx, 1);
      this.notify(key, this.state[key]);
      this.autoSave();
    }
  },

  subscribe(callback) {
    this.listeners.push(callback);
  },

  notify(key, value) {
    this.listeners.forEach(cb => cb(key, value));
  },

  resetActionTimer() {
    this.state.lastActionTime = Date.now();
    this.state.hintCooldown = false;
  },

  // === 门控检查 ===
  checkGates() {
    if (!window.GATES) return;
    GATES.forEach(gate => {
      if (this.state.unlockedGates.includes(gate.id)) return;

      let triggered = false;

      if (gate.trigger.type === 'auto' && this.state.scene >= gate.trigger.scene) {
        triggered = true;
      } else if (gate.trigger.type === 'file_read' && this.state.readFiles.includes(gate.trigger.path)) {
        triggered = true;
      } else if (gate.trigger.type === 'puzzle_complete' && this.state.completedPuzzles.includes(gate.trigger.puzzleId)) {
        triggered = true;
      } else if (gate.trigger.type === 'page_visited' && this.state.visitedPages.includes(gate.trigger.pageId)) {
        triggered = true;
      } else if (gate.trigger.type === 'chat_read' && this.state.readChats.includes(gate.trigger.chatId)) {
        triggered = true;
      } else if (gate.trigger.type === 'condition' && gate.trigger.check) {
        try {
          triggered = gate.trigger.check();
        } catch(e) {
          triggered = false;
        }
      }

      if (triggered) {
        this.triggerGate(gate);
      }
    });
  },

  triggerGate(gate) {
    if (this.state.unlockedGates.includes(gate.id)) return;
    this.state.unlockedGates.push(gate.id);

    const unlock = gate.unlock;
    if (unlock.apps) {
      unlock.apps.forEach(app => {
        if (!this.state.unlockedApps.includes(app)) {
          this.state.unlockedApps.push(app);
        }
      });
    }
    if (unlock.flags) {
      unlock.flags.forEach(flag => {
        this.state.flags[flag] = true;
      });
    }
    if (unlock.paths) {
      unlock.paths.forEach(path => {
        if (!this.state.unlockedPaths.includes(path)) {
          this.state.unlockedPaths.push(path);
        }
      });
    }
    if (unlock.echoLevel !== undefined) {
      this.state.echoLevel = Math.max(this.state.echoLevel, unlock.echoLevel);
    }
    if (unlock.act) {
      this.state.act = unlock.act;
    }

    if (gate.feedback) {
      App.showNotification(gate.feedback);
    }

    // 场景转场（延迟执行，避免在checkGates循环中同步触发）
    if (unlock.scene) {
      const sceneNum = unlock.scene;
      const delay = unlock.sceneDelay || 500;
      setTimeout(() => {
        SceneManager.transitionTo(this.state.act, sceneNum);
      }, delay);
    }

    this.notify('gate', gate);
    this.autoSave();
  },

  // === 存档 ===
  autoSave() {
    try {
      this.state.saveTime = new Date().toISOString();
      localStorage.setItem('reverberation_save', JSON.stringify(this.state));
    } catch(e) {
      console.warn('Auto-save failed:', e);
    }
  },

  loadSave() {
    try {
      const saved = localStorage.getItem('reverberation_save');
      if (saved) {
        const data = JSON.parse(saved);
        GameState = Object.assign(GameState, data);
        this.state = GameState;
        return true;
      }
    } catch(e) {
      console.warn('Load save failed:', e);
    }
    return false;
  },

  clearSave() {
    localStorage.removeItem('reverberation_save');
  },

  hasSave() {
    return localStorage.getItem('reverberation_save') !== null;
  },

  // === 碎片收集率计算 ===
  getFragmentRate() {
    const discovered = GameState.readFiles.length +
                       GameState.readEmails.length +
                       GameState.readChats.length +
                       GameState.viewedEchoes.length +
                       GameState.visitedPages.length +
                       GameState.restoredFiles.length;
    // 总可发现项：21文件 + 38邮件 + 7聊天 + 11回响 + 20浏览器页面 + 8回收站 = 105
    const TOTAL_FRAGMENTS = 105;
    return Math.min(discovered / TOTAL_FRAGMENTS, 1.0);
  },

  reset() {
    this.clearSave();
    GameState = {
      act: 1, scene: 0, echoLevel: 0,
      readFiles: [], readEmails: [], readChats: [],
      restoredFiles: [], viewedEchoes: [], visitedPages: [],
      unlockedApps: ['notepad'], unlockedPaths: [],
      emailLoggedIn: false, showHiddenFiles: false,
      hiddenFolderUnlocked: false, unlockedGates: [],
      completedPuzzles: [], attemptedPasswords: {},
      flags: {
        foundEmailCredentials: false, emailLoggedIn: false,
        readAllStarred: false, foundEchoResearch: false,
        foundLoopJournal: false, understoodLoop: false,
        foundSacrificeTech: false, understoodSacrifice: false,
        finalFileAppeared: false, madeChoice: false,
        emailDecrypted: {},
      },
      hintLevel: 0, lastActionTime: Date.now(), hintCooldown: false,
      ending: null, saveTime: null, playTime: 0,
    };
    this.state = GameState;
  },
};