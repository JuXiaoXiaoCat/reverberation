/* ========================================
   js/apps/recyclebin.js - 回收站应用
   ======================================== */

const RecycleBinApp = {
  currentView: 'list', // 'list' or 'file'

  render(container, params) {
    this.currentView = 'list';
    this.renderList(container);
  },

  renderList(container) {
    const restoredCount = GameState.restoredFiles.length;
    const totalCount = RECYCLE_FILES.length;

    container.innerHTML = `
      <div class="recyclebin-app">
        <div class="recyclebin-toolbar">
          <button onclick="RecycleBinApp.restoreAll()" ${restoredCount === totalCount ? 'disabled' : ''}>
            ↩ 恢复所有项目
          </button>
          <span style="margin-left:auto; color:#666; font-size:12px;">
            ${restoredCount}/${totalCount} 项已恢复
          </span>
        </div>
        <div class="recyclebin-list" id="recyclebinList">
          ${RECYCLE_FILES.map(file => {
            const isRestored = GameState.restoredFiles.includes(file.id);
            return `
              <div class="recyclebin-item ${isRestored ? 'restored' : ''}">
                <div class="rb-icon">${file.icon}</div>
                <div class="rb-info">
                  <div class="rb-name">${file.name}</div>
                  <div class="rb-path">原位置: ${file.originalPath} | 删除日期: ${file.deleteDate}</div>
                  <div class="rb-recovery">可恢复度: ${Math.round(file.recoverability * 100)}%</div>
                </div>
                <div class="rb-actions">
                  ${isRestored ?
                    `<button onclick="RecycleBinApp.viewFile('${file.id}')">👁 查看</button>` :
                    `<button class="rb-restore-btn" onclick="RecycleBinApp.restoreFile('${file.id}')">↩ 恢复</button>
                     <button onclick="RecycleBinApp.restoreAndView('${file.id}')">恢复并查看</button>`
                  }
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;
  },

  restoreFile(fileId) {
    if (!GameState.restoredFiles.includes(fileId)) {
      GameState.restoredFiles.push(fileId);
      GameStore.checkGates();
      GameStore.autoSave();

      const file = RECYCLE_FILES.find(f => f.id === fileId);
      if (file) {
        App.showNotification(`已恢复: ${file.name}`);
      }

      // 重新渲染列表
      const win = SceneManager.openWindows['recyclebin'];
      if (win) this.renderList(win.querySelector('.window-content'));
    }
  },

  restoreAndView(fileId) {
    this.restoreFile(fileId);
    setTimeout(() => this.viewFile(fileId), 300);
  },

  restoreAll() {
    RECYCLE_FILES.forEach(file => {
      if (!GameState.restoredFiles.includes(file.id)) {
        GameState.restoredFiles.push(file.id);
      }
    });
    GameStore.checkGates();
    GameStore.autoSave();
    App.showNotification("所有文件已恢复");

    const win = SceneManager.openWindows['recyclebin'];
    if (win) this.renderList(win.querySelector('.window-content'));
  },

  viewFile(fileId) {
    const file = RECYCLE_FILES.find(f => f.id === fileId);
    if (!file) return;

    // 必须先恢复才能查看
    if (!GameState.restoredFiles.includes(file.id)) {
      App.showNotification("请先恢复文件再查看");
      return;
    }

    const win = SceneManager.openWindows['recyclebin'];
    if (!win) return;

    const container = win.querySelector('.window-content');
    const recoveryPercent = Math.round(file.recoverability * 100);

    container.innerHTML = `
      <div class="recyclebin-toolbar">
        <button onclick="RecycleBinApp.backToList()">← 返回列表</button>
        <span style="margin-left:8px; font-size:13px;">${file.name}</span>
      </div>
      <div class="recyclebin-file-viewer selectable">
        <div class="recovery-info">
          📄 文件恢复度: ${recoveryPercent}% | 部分内容可能损坏或不可读
        </div>
        ${this.escapeHtml(file.content)}
      </div>
    `;

    // 更新标题
    win.querySelector('.window-title').textContent = file.name + ' - 回收站';
  },

  backToList() {
    const win = SceneManager.openWindows['recyclebin'];
    if (!win) return;
    win.querySelector('.window-title').textContent = '回收站';
    this.renderList(win.querySelector('.window-content'));
  },

  escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML.replace(/\n/g, '<br>');
  },
};
