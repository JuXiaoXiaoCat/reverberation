/* ========================================
   js/apps/fileexplorer.js - 文件资源管理器
   ======================================== */

const FileExplorerApp = {
  currentPath: 'D:\\',
  passwordPromptActive: false,

  render(container, params) {
    this.currentPath = 'D:\\';
    this.renderExplorer(container);
  },

  renderExplorer(container) {
    container.innerHTML = `
      <div class="fileexplorer-app">
        <div class="fe-addressbar">
          <button class="fe-nav-btn" onclick="FileExplorerApp.navigateUp()">↑</button>
          <button class="fe-nav-btn" onclick="FileExplorerApp.goHome()">🏠</button>
          <div class="fe-path" id="fePath">${this.currentPath}</div>
        </div>
        <div class="fe-content">
          <div class="fe-sidebar">
            <div class="fe-sidebar-item" onclick="FileExplorerApp.navigateTo('C:\\')">
              💽 C盘
            </div>
            <div class="fe-sidebar-item active" onclick="FileExplorerApp.navigateTo('D:\\')">
              💽 D盘
            </div>
            <div class="fe-sidebar-item" onclick="FileExplorerApp.navigateTo('D:\\私人\\')">
              📁 私人
            </div>
            <div class="fe-sidebar-item" onclick="FileExplorerApp.navigateTo('D:\\工作\\')">
              📁 工作
            </div>
            <div class="fe-sidebar-item" onclick="FileExplorerApp.navigateTo('D:\\机密\\')">
              🔒 机密
            </div>
          </div>
          <div class="fe-main" id="feMain">
            ${this.renderCurrentPath()}
          </div>
        </div>
      </div>
    `;
  },

  renderCurrentPath() {
    const path = this.currentPath;

    if (path === 'D:\\') {
      return `
        <div class="fe-file-grid">
          <div class="fe-file-item" onclick="FileExplorerApp.navigateTo('D:\\私人\\')">
            <div class="fe-file-icon">📁</div>
            <div class="fe-file-name">私人</div>
          </div>
          <div class="fe-file-item" onclick="FileExplorerApp.navigateTo('D:\\工作\\')">
            <div class="fe-file-icon">📁</div>
            <div class="fe-file-name">工作</div>
          </div>
          <div class="fe-file-item ${GameState.flags.foundLoopJournal ? '' : 'locked'}" onclick="FileExplorerApp.tryOpenSecret()">
            <div class="fe-file-icon">${GameState.flags.foundLoopJournal ? '📁' : '🔒'}</div>
            <div class="fe-file-name">机密</div>
          </div>
          ${GameState.flags.finalFileAppeared ? `
            <div class="fe-file-item" onclick="FileExplorerApp.openFile('D:\\给安安.txt')">
              <div class="fe-file-icon">📄</div>
              <div class="fe-file-name">给安安.txt</div>
            </div>
          ` : ''}
        </div>
      `;
    }

    if (path === 'D:\\私人\\') {
      return `
        <div class="fe-file-grid">
          <div class="fe-file-item" onclick="FileExplorerApp.openFile('D:\\私人\\旅游计划.txt')">
            <div class="fe-file-icon">📄</div>
            <div class="fe-file-name">旅游计划.txt</div>
          </div>
          <div class="fe-file-item" onclick="FileExplorerApp.openFile('D:\\私人\\随笔.txt')">
            <div class="fe-file-icon">📄</div>
            <div class="fe-file-name">随笔.txt</div>
          </div>
          <div class="fe-file-item" onclick="FileExplorerApp.openFile('D:\\私人\\给安安的生日礼物清单.txt')">
            <div class="fe-file-icon">📄</div>
            <div class="fe-file-name">给安安的生日礼物清单.txt</div>
          </div>
          <div class="fe-file-item" onclick="FileExplorerApp.openFile('D:\\私人\\读书笔记.txt')">
            <div class="fe-file-icon">📄</div>
            <div class="fe-file-name">读书笔记.txt</div>
          </div>
          <div class="fe-file-item" onclick="FileExplorerApp.openFile('D:\\私人\\体检报告.txt')">
            <div class="fe-file-icon">📄</div>
            <div class="fe-file-name">体检报告.txt</div>
          </div>
          <div class="fe-file-item" onclick="FileExplorerApp.openFile('D:\\私人\\菜谱.txt')">
            <div class="fe-file-icon">📄</div>
            <div class="fe-file-name">菜谱.txt</div>
          </div>
        </div>
      `;
    }

    if (path === 'D:\\工作\\') {
      return `
        <div class="fe-file-grid">
          <div class="fe-file-item" onclick="FileExplorerApp.openFile('D:\\工作\\客户投诉.txt')">
            <div class="fe-file-icon">📄</div>
            <div class="fe-file-name">客户投诉.txt</div>
          </div>
          <div class="fe-file-item" onclick="FileExplorerApp.openFile('D:\\工作\\会议纪要_0501.txt')">
            <div class="fe-file-icon">📄</div>
            <div class="fe-file-name">会议纪要_0501.txt</div>
          </div>
          <div class="fe-file-item" onclick="FileExplorerApp.openFile('D:\\工作\\项目R_进度报告.txt')">
            <div class="fe-file-icon">📄</div>
            <div class="fe-file-name">项目R_进度报告.txt</div>
          </div>
          <div class="fe-file-item" onclick="FileExplorerApp.openFile('D:\\工作\\出差记录.txt')">
            <div class="fe-file-icon">📄</div>
            <div class="fe-file-name">出差记录.txt</div>
          </div>
          <div class="fe-file-item" onclick="FileExplorerApp.openFile('D:\\工作\\合同范本_设备采购.txt')">
            <div class="fe-file-icon">📄</div>
            <div class="fe-file-name">合同范本_设备采购.txt</div>
          </div>
        </div>
      `;
    }

    if (path === 'D:\\机密\\') {
      if (!GameState.flags.foundLoopJournal) {
        // 需要密码才能访问
        setTimeout(() => this.tryOpenSecret(), 50);
        return '<div style="padding:40px; text-align:center; color:#999;">🔒 此文件夹需要密码才能访问<br><br>点击"机密"文件夹可输入密码</div>';
      }

      return `
        <div class="fe-file-grid">
          <div class="fe-file-item" onclick="FileExplorerApp.openFile('D:\\机密\\循环日志_完整版.txt')">
            <div class="fe-file-icon">📄</div>
            <div class="fe-file-name">循环日志_完整版.txt</div>
          </div>
          <div class="fe-file-item" onclick="FileExplorerApp.openFile('D:\\机密\\以命换命_研究笔记.txt')">
            <div class="fe-file-icon">📄</div>
            <div class="fe-file-name">以命换命_研究笔记.txt</div>
          </div>
          <div class="fe-file-item" onclick="FileExplorerApp.openFile('D:\\机密\\时间标记_检测报告.txt')">
            <div class="fe-file-icon">📄</div>
            <div class="fe-file-name">时间标记_检测报告.txt</div>
          </div>
          <div class="fe-file-item" onclick="FileExplorerApp.openFile('D:\\机密\\安安_命运节点分析.txt')">
            <div class="fe-file-icon">📄</div>
            <div class="fe-file-name">安安_命运节点分析.txt</div>
          </div>
        </div>
      `;
    }

    if (path === 'C:\\') {
      return `
        <div class="fe-file-grid">
          <div class="fe-file-item" onclick="FileExplorerApp.navigateTo('C:\\Windows\\')">
            <div class="fe-file-icon">📁</div>
            <div class="fe-file-name">Windows</div>
          </div>
          <div class="fe-file-item" onclick="FileExplorerApp.navigateTo('C:\\Users\\')">
            <div class="fe-file-icon">📁</div>
            <div class="fe-file-name">Users</div>
          </div>
        </div>
      `;
    }

    return '<div style="padding:20px; color:#999;">此文件夹为空或无法访问。</div>';
  },

  navigateTo(path) {
    this.currentPath = path;

    // 更新路径显示
    const pathEl = document.getElementById('fePath');
    if (pathEl) pathEl.textContent = path;

    // 更新侧边栏高亮
    document.querySelectorAll('.fe-sidebar-item').forEach(el => el.classList.remove('active'));

    // 更新主区域
    const main = document.getElementById('feMain');
    if (main) main.innerHTML = this.renderCurrentPath();
  },

  navigateUp() {
    const path = this.currentPath;
    if (path === 'D:\\' || path === 'C:\\') return;

    // 简化：返回到D盘根目录
    if (path.startsWith('D:\\')) {
      const parts = path.split('\\').filter(p => p);
      if (parts.length <= 1) {
        this.navigateTo('D:\\');
      } else {
        parts.pop();
        this.navigateTo(parts.join('\\') + '\\');
      }
    } else if (path.startsWith('C:\\')) {
      this.navigateTo('C:\\');
    }
  },

  goHome() {
    this.navigateTo('D:\\');
  },

  // === 机密文件夹密码 ===
  tryOpenSecret() {
    if (GameState.flags.foundLoopJournal) {
      this.navigateTo('D:\\机密\\');
      return;
    }

    if (this.passwordPromptActive) return;
    this.passwordPromptActive = true;

    const main = document.getElementById('feMain');
    if (!main) return;

    main.innerHTML = `
      <div class="fe-password-prompt">
        <div class="pp-title">🔒 请输入文件夹密码</div>
        <input type="password" id="folderPassword" placeholder="输入密码" style="width:200px; text-align:center; padding:8px; margin-bottom:12px;" autofocus>
        <div>
          <button onclick="FileExplorerApp.verifyFolderPassword()">确认</button>
          <button class="cancel" onclick="FileExplorerApp.cancelPassword()">取消</button>
        </div>
        <div class="pp-error" id="folderError"></div>
        <div class="pp-hints" id="folderHint"></div>
      </div>
    `;

    document.getElementById('folderPassword').addEventListener('keydown', (e) => {
      if (e.key === 'Enter') this.verifyFolderPassword();
    });
  },

  verifyFolderPassword() {
    const input = document.getElementById('folderPassword').value.trim();
    const result = PuzzleSystem.verifyPassword('p08_hidden_folder', input);

    const errorEl = document.getElementById('folderError');
    const hintEl = document.getElementById('folderHint');

    if (result.success) {
      errorEl.textContent = '✓ 密码正确';
      errorEl.style.color = 'var(--win11-success)';
      this.passwordPromptActive = false;

      // 触发门控
      const gate = GATES.find(g => g.id === 'gate_07');
      if (gate) GameStore.triggerGate(gate);

      setTimeout(() => {
        this.navigateTo('D:\\机密\\');
      }, 500);
    } else {
      errorEl.textContent = '密码错误';
      if (result.hint) hintEl.textContent = result.hint;
      document.getElementById('folderPassword').value = '';
    }
  },

  cancelPassword() {
    this.passwordPromptActive = false;
    this.navigateTo('D:\\');
  },

  // === 打开文件 ===
  openFile(filePath) {
    const file = FILES[filePath];
    if (!file) {
      App.showNotification("文件不存在或无法访问");
      return;
    }

    // 使用记事本窗口打开
    SceneManager.closeWindow('fileexplorer');
    SceneManager.openApp('notepad', filePath);
  },
};
