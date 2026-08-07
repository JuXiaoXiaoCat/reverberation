/* ========================================
   js/apps/notepad.js - 记事本应用
   ======================================== */

const NotepadApp = {
  currentFile: null,
  currentVersion: 'normal', // 'normal' or echo ID

  render(container, params) {
    // 如果指定了文件，直接打开
    if (params && FILES[params]) {
      this.currentFile = params;
      this.currentVersion = 'normal';
      this.renderFileView(container, params);
    } else {
      // 默认打开日常备忘录
      this.currentFile = '日常备忘录.txt';
      this.currentVersion = 'normal';
      this.renderFileView(container, '日常备忘录.txt');
    }
  },

  renderFileView(container, filePath) {
    const file = FILES[filePath];
    if (!file) {
      container.innerHTML = '<div style="padding:20px;">文件不存在或无法访问。</div>';
      return;
    }

    this.currentFile = filePath;

    // 记录已读
    App.readFile(filePath);

    // 获取回响版本
    const echoes = EchoSystem.getFileEchoes(filePath);
    const showEchoToggle = echoes.length > 0 && GameState.echoLevel >= 2;

    // 菜单栏
    let menuHTML = `
      <div class="window-menubar">
        <div class="menu-item" onclick="NotepadApp.toggleMenu('file')">文件</div>
        <div class="menu-item" onclick="NotepadApp.toggleMenu('edit')">编辑</div>
        <div class="menu-item">格式</div>
        <div class="menu-item">查看</div>
        <div class="menu-item">帮助</div>
      </div>
    `;

    // 回响版本切换
    let echoToggleHTML = '';
    if (showEchoToggle) {
      echoToggleHTML = `
        <div class="echo-banner">
          ⚡ 检测到回响残留。可切换查看不同循环版本：
          <button class="echo-version-btn ${this.currentVersion === 'normal' ? 'active' : ''}" onclick="NotepadApp.switchVersion('normal')">正常</button>
          ${echoes.map(e => `
            <button class="echo-version-btn ${this.currentVersion === e.id ? 'active' : ''}" onclick="NotepadApp.switchVersion('${e.id}')">${e.label}</button>
          `).join('')}
        </div>
      `;
    }

    // 文件内容
    let content = file.content;
    let contentClass = '';
    if (this.currentVersion !== 'normal') {
      const echo = ECHO_VERSIONS[this.currentVersion];
      if (echo) {
        content = echo.content;
        contentClass = 'echo-text';
        // 标记已查看
        EchoSystem.markEchoViewed(this.currentVersion);
      }
    }

    container.innerHTML = `
      ${menuHTML}
      <div class="notepad-content selectable" id="notepadContent">
        ${echoToggleHTML}
        <div class="${contentClass}">${this.escapeHtml(content)}</div>
      </div>
      <div class="window-statusbar">
        <span>第 1 行, 第 1 列</span>
        <span>UTF-8</span>
        <span>${this.currentVersion === 'normal' ? '100%' : '回响版本'}</span>
      </div>
    `;

    // 文件菜单
    this.setupFileMenu();
  },

  setupFileMenu() {
    // 菜单已经通过 onclick 绑定
  },

  toggleMenu(menuName) {
    // 移除已有的下拉菜单
    const existing = document.querySelector('.menu-dropdown');
    if (existing) {
      existing.remove();
      return;
    }

    if (menuName === 'file') {
      const menuItem = event.target;
      const dropdown = document.createElement('div');
      dropdown.className = 'menu-dropdown';

      // 随机排序文件列表（关键项位置随机）
      const shuffled = [...NOTEPAD_RECENT_FILES];
      // 打乱顺序
      for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
      }

      // 添加"新建"和"打开"
      dropdown.innerHTML = `
        <div class="menu-dropdown-item" style="color:#999;">新建 (Ctrl+N)</div>
        <div class="menu-dropdown-item" style="color:#999;">打开... (Ctrl+O)</div>
        <div style="border-top:1px solid #eee; margin:4px 0;"></div>
        <div style="padding:4px 12px; font-size:11px; color:#999;">最近打开的文件</div>
        ${shuffled.map(path => `
          <div class="menu-dropdown-item" onclick="NotepadApp.openFile('${path.replace(/\\/g, '\\\\')}')">${path}</div>
        `).join('')}
      `;

      menuItem.appendChild(dropdown);

      // 点击外部关闭
      setTimeout(() => {
        document.onclick = (e) => {
          if (!menuItem.contains(e.target)) {
            dropdown.remove();
            document.onclick = null;
          }
        };
      }, 0);
    }
  },

  openFile(filePath) {
    // 关闭菜单
    const dropdown = document.querySelector('.menu-dropdown');
    if (dropdown) dropdown.remove();

    // 获取窗口内容容器
    const win = SceneManager.openWindows['notepad'];
    if (!win) return;

    const container = win.querySelector('.window-content');
    this.currentVersion = 'normal';
    this.renderFileView(container, filePath);

    // 更新标题
    const file = FILES[filePath];
    if (file) {
      win.querySelector('.window-title').textContent = file.title;
    }
  },

  switchVersion(versionId) {
    this.currentVersion = versionId;
    const win = SceneManager.openWindows['notepad'];
    if (!win) return;
    const container = win.querySelector('.window-content');

    // 添加过渡动画
    const content = container.querySelector('.notepad-content');
    if (content) {
      content.classList.add('echo-version-transition');
      setTimeout(() => {
        this.renderFileView(container, this.currentFile);
      }, 150);
    } else {
      this.renderFileView(container, this.currentFile);
    }
  },

  escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML.replace(/\n/g, '<br>');
  },
};
