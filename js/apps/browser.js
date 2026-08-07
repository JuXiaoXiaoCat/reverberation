/* ========================================
   js/apps/browser.js - IE浏览器应用
   ======================================== */

const BrowserApp = {
  currentView: 'home', // 'home', 'bookmarks', 'history', 'page'
  currentPageId: null,

  render(container, params) {
    this.currentView = 'home';
    this.currentPageId = null;

    container.innerHTML = `
      <div class="browser-app">
        <div class="browser-toolbar">
          <button onclick="BrowserApp.goHome()">←</button>
          <button>→</button>
          <button onclick="BrowserApp.goHome()">🏠</button>
          <div class="browser-address">⚠ 无网络连接</div>
          <button onclick="BrowserApp.showBookmarks()">★</button>
        </div>
        <div class="browser-content" id="browserContent">
          ${this.getHomeContent()}
        </div>
      </div>
    `;
  },

  getHomeContent() {
    return `
      <div class="browser-no-network">
        <div class="no-net-icon">🌐</div>
        <h2>无法连接到网络</h2>
        <p>您的计算机似乎未连接到互联网。</p>
        <p style="margin-top:20px;">您可以浏览以下离线内容：</p>
        <div style="display:flex; gap:12px; justify-content:center; margin-top:16px;">
          <button onclick="BrowserApp.showBookmarks()" style="padding:8px 20px; background:#f0f0f0; border:1px solid #ccc; border-radius:6px; cursor:pointer;">📖 收藏夹</button>
          <button onclick="BrowserApp.showHistory()" style="padding:8px 20px; background:#f0f0f0; border:1px solid #ccc; border-radius:6px; cursor:pointer;">📋 历史记录</button>
        </div>
      </div>
    `;
  },

  goHome() {
    this.currentView = 'home';
    this.currentPageId = null;
    const content = document.getElementById('browserContent');
    if (content) content.innerHTML = this.getHomeContent();
  },

  // === 收藏夹 ===
  showBookmarks() {
    this.currentView = 'bookmarks';
    const content = document.getElementById('browserContent');
    if (!content) return;

    const bookmarks = BROWSER.bookmarks;

    content.innerHTML = `
      <h3 style="margin-bottom:16px;">📖 收藏夹</h3>
      <div class="browser-bookmarks">
        ${Object.entries(bookmarks).map(([folderName, items]) => `
          <div class="browser-bookmark-folder open" onclick="BrowserApp.toggleBookmarkFolder(this)">
            <span class="folder-arrow">▶</span>
            <span>📁 ${folderName}</span>
          </div>
          <div class="browser-bookmark-items open">
            ${items.map(item => {
              if (item.encrypted) {
                const isUnlocked = GameState.completedPuzzles.includes('p10_encrypted_bookmark');
                return `
                  <div class="browser-bookmark-item encrypted" onclick="BrowserApp.tryEncryptedBookmark('${item.pageId}')">
                    🔒 ${item.title}
                  </div>
                `;
              } else if (item.pageId) {
                return `
                  <div class="browser-bookmark-item" onclick="BrowserApp.openCachedPage('${item.pageId}')">
                    📄 ${item.title}
                  </div>
                `;
              } else {
                return `
                  <div class="browser-bookmark-item" style="color:#999; cursor:default;" title="${item.url}">
                    📄 ${item.title}
                  </div>
                `;
              }
            }).join('')}
          </div>
        `).join('')}
      </div>
    `;
  },

  toggleBookmarkFolder(el) {
    el.classList.toggle('open');
    const items = el.nextElementSibling;
    if (items) items.classList.toggle('open');
  },

  // === 加密书签 ===
  tryEncryptedBookmark(pageId) {
    const puzzleId = 'p10_encrypted_bookmark';
    const isAlreadyUnlocked = GameState.completedPuzzles.includes(puzzleId);

    if (isAlreadyUnlocked) {
      this.openCachedPage(pageId);
      return;
    }

    // 显示密码输入框
    const content = document.getElementById('browserContent');
    content.innerHTML = `
      <div style="max-width:400px; margin:40px auto; text-align:center;">
        <h3>🔒 加密书签</h3>
        <p style="color:#666; margin:12px 0;">此书签已加密，请输入密码：</p>
        <input type="password" id="bookmarkPassword" placeholder="输入密码" style="width:200px; text-align:center; padding:8px; margin:8px 0;">
        <br>
        <button onclick="BrowserApp.verifyBookmarkPassword('${pageId}')" style="padding:8px 24px; background:var(--win11-accent); color:#fff; border:none; border-radius:6px; cursor:pointer;">确认</button>
        <div id="bookmarkError" style="color:var(--win11-error); font-size:12px; margin-top:8px; min-height:16px;"></div>
        <div id="bookmarkHint" style="color:#999; font-size:12px; margin-top:4px; min-height:16px;"></div>
        <button onclick="BrowserApp.showBookmarks()" style="margin-top:16px; padding:6px 16px; background:#f0f0f0; border:1px solid #ccc; border-radius:4px; cursor:pointer;">返回收藏夹</button>
      </div>
    `;

    document.getElementById('bookmarkPassword').addEventListener('keydown', (e) => {
      if (e.key === 'Enter') this.verifyBookmarkPassword(pageId);
    });
  },

  verifyBookmarkPassword(pageId) {
    const input = document.getElementById('bookmarkPassword').value.trim();
    const result = PuzzleSystem.verifyPassword('p10_encrypted_bookmark', input);

    const errorEl = document.getElementById('bookmarkError');
    const hintEl = document.getElementById('bookmarkHint');

    if (result.success) {
      errorEl.textContent = '✓ 密码正确';
      errorEl.style.color = 'var(--win11-success)';
      setTimeout(() => this.openCachedPage(pageId), 500);
    } else {
      errorEl.textContent = '密码错误';
      if (result.hint) hintEl.textContent = result.hint;
      document.getElementById('bookmarkPassword').value = '';
    }
  },

  // === 历史记录 ===
  showHistory() {
    this.currentView = 'history';
    const content = document.getElementById('browserContent');
    if (!content) return;

    // 检查回响版本
    const echoHistory = EchoSystem.getBrowserHistoryEchoes();

    content.innerHTML = `
      <h3 style="margin-bottom:16px;">📋 历史记录</h3>
      <div class="browser-history-list">
        ${BROWSER.history.map(item => `
          <div class="browser-history-item" onclick="BrowserApp.openCachedPage('${item.pageId}')">
            <span class="hist-time">${item.time}</span>
            <span class="hist-query">${item.query}</span>
            <span style="color:#999; font-size:11px;">📄 缓存</span>
          </div>
        `).join('')}
      </div>
      ${echoHistory.length > 0 ? `
        <div style="margin-top:24px; border-top:1px solid #eee; padding-top:16px;">
          <h4 style="color:var(--echo-color); margin-bottom:12px;">⚡ 回响残留 - 搜索记录</h4>
          <div class="browser-history-list">
            ${echoHistory.map(echoId => {
              const echo = ECHO_VERSIONS[echoId];
              return `
                <div class="browser-history-item" style="background:rgba(179,136,255,0.05);" onclick="BrowserApp.showEchoHistory('${echoId}')">
                  <span class="hist-time" style="color:var(--echo-color);">${echo.label}</span>
                  <span class="hist-query" style="color:var(--echo-color); font-style:italic;">[回响残留] 点击查看</span>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      ` : ''}
    `;
  },

  showEchoHistory(echoId) {
    const echo = ECHO_VERSIONS[echoId];
    if (!echo) return;
    EchoSystem.markEchoViewed(echoId);

    const content = document.getElementById('browserContent');
    content.innerHTML = `
      <div class="browser-cached-page">
        <div class="page-title" style="color:var(--echo-color);">${echo.label}</div>
        <div class="echo-text" style="color:var(--echo-color); font-style:italic;">${this.escapeHtml(echo.content)}</div>
        <div style="margin-top:20px;">
          <button onclick="BrowserApp.showHistory()" style="padding:6px 16px; background:#f0f0f0; border:1px solid #ccc; border-radius:4px; cursor:pointer;">← 返回历史记录</button>
        </div>
      </div>
    `;
  },

  // === 打开缓存页面 ===
  openCachedPage(pageId) {
    this.currentView = 'page';
    this.currentPageId = pageId;

    // 记录页面访问
    App.visitPage(pageId);

    const page = BROWSER.cachedPages[pageId];
    if (!page) return;

    const content = document.getElementById('browserContent');
    content.innerHTML = `
      <div class="browser-cached-page">
        <div class="page-title">${page.title}</div>
        <div class="selectable">${this.escapeHtml(page.body)}</div>
        <div style="margin-top:20px;">
          <button onclick="BrowserApp.showBookmarks()" style="padding:6px 16px; background:#f0f0f0; border:1px solid #ccc; border-radius:4px; cursor:pointer;">← 返回收藏夹</button>
        </div>
      </div>
    `;

    // 更新地址栏
    const address = document.querySelector('.browser-address');
    if (address) address.textContent = '📄 ' + page.title + ' (缓存页面)';
  },

  escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML.replace(/\n/g, '<br>');
  },
};
