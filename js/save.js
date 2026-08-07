/* ========================================
   js/save.js - 存档/读档系统
   ======================================== */

const SaveSystem = {
  save() {
    GameStore.autoSave();
    App.showNotification("游戏已保存");
  },

  load() {
    return GameStore.loadSave();
  },

  hasSave() {
    return GameStore.hasSave();
  },

  clear() {
    GameStore.clearSave();
  },

  // 获取存档信息
  getSaveInfo() {
    try {
      const saved = localStorage.getItem('reverberation_save');
      if (!saved) return null;
      const data = JSON.parse(saved);
      return {
        act: data.act,
        scene: data.scene,
        echoLevel: data.echoLevel,
        saveTime: data.saveTime,
        playTime: data.playTime,
      };
    } catch(e) {
      return null;
    }
  },

  // 更新游戏时长
  updatePlayTime() {
    if (GameState.scene > 0) {
      GameState.playTime++;
      if (GameState.playTime % 30 === 0) {
        GameStore.autoSave();
      }
    }
  },
};

// 每5秒更新一次游戏时长
setInterval(() => {
  if (typeof SaveSystem !== 'undefined' && GameState.scene > 0) {
    SaveSystem.updatePlayTime();
  }
}, 5000);