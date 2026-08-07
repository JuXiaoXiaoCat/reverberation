/* ========================================
   js/apps/email.js - 邮箱应用
   ======================================== */

const EmailApp = {
  currentFolder: 'inbox',
  currentEmail: null,

  render(container, params) {
    if (!GameState.flags.emailLoggedIn) {
      this.renderLogin(container);
    } else {
      this.renderMailbox(container);
    }
  },

  // === 登录界面 ===
  renderLogin(container) {
    container.innerHTML = `
      <div class="email-login-page">
        <div class="email-login-card">
          <div class="login-logo">dark<span>mail</span></div>
          <input type="text" id="emailAccount" placeholder="请输入邮箱地址" autocomplete="off">
          <input type="password" id="emailPassword" placeholder="请输入密码" autocomplete="off">
          <div class="login-error-msg" id="emailLoginError"></div>
          <button class="login-submit" onclick="EmailApp.attemptLogin()">登录</button>
          <div class="login-hint-msg" id="emailLoginHint"></div>
        </div>
      </div>
    `;

    // 回车登录
    document.getElementById('emailPassword').addEventListener('keydown', (e) => {
      if (e.key === 'Enter') this.attemptLogin();
    });
  },

  attemptLogin() {
    const account = document.getElementById('emailAccount').value.trim();
    const password = document.getElementById('emailPassword').value.trim();
    const errorEl = document.getElementById('emailLoginError');
    const hintEl = document.getElementById('emailLoginHint');

    if (!account || !password) {
      errorEl.textContent = '请输入账号和密码';
      return;
    }

    const result = PuzzleSystem.verifyDualInput('p03_email_login', account, password);

    if (result.success) {
      errorEl.textContent = '';
      hintEl.textContent = '';
      GameState.flags.emailLoggedIn = true;
      GameStore.checkGates();
      // 渲染邮箱
      const win = SceneManager.openWindows['email'];
      if (win) {
        win.querySelector('.window-title').textContent = '邮箱 - darkmail.com';
        this.renderMailbox(win.querySelector('.window-content'));
      }
    } else {
      errorEl.textContent = result.error || '账号或密码错误';
      if (result.hint) {
        hintEl.textContent = result.hint;
      }
      document.getElementById('emailPassword').value = '';
    }
  },

  // === 邮箱主界面 ===
  renderMailbox(container) {
    this.currentFolder = 'inbox';
    this.currentEmail = null;

    container.innerHTML = `
      <div class="email-app">
        <div class="email-sidebar">
          <div class="email-folder ${this.currentFolder === 'inbox' ? 'active' : ''}" onclick="EmailApp.switchFolder('inbox')">
            📥 收件箱 <span class="badge">${EMAILS.inbox.length}</span>
          </div>
          <div class="email-folder ${this.currentFolder === 'starred' ? 'active' : ''}" onclick="EmailApp.switchFolder('starred')">
            ⭐ 星标邮件 <span class="badge">${EMAILS.starred.length}</span>
          </div>
          <div class="email-folder ${this.currentFolder === 'drafts' ? 'active' : ''}" onclick="EmailApp.switchFolder('drafts')">
            📝 草稿箱 <span class="badge">${EMAILS.drafts.length}</span>
          </div>
          <div class="email-folder ${this.currentFolder === 'deleted' ? 'active' : ''}" onclick="EmailApp.switchFolder('deleted')">
            🗑️ 已删除 <span class="badge">${EMAILS.deleted.length}</span>
          </div>
          <div class="email-folder" onclick="EmailApp.switchFolder('sent')">
            📤 已发送
          </div>
        </div>
        <div class="email-list-panel" id="emailListPanel"></div>
        <div class="email-detail-panel" id="emailDetailPanel">
          <div style="text-align:center; padding:40px; color:#999;">请选择一封邮件查看</div>
        </div>
      </div>
    `;

    this.renderEmailList();
  },

  switchFolder(folder) {
    this.currentFolder = folder;
    this.currentEmail = null;

    // 更新侧边栏高亮
    const win = SceneManager.openWindows['email'];
    if (win) {
      win.querySelectorAll('.email-folder').forEach(el => el.classList.remove('active'));
    }
    if (event && event.target) {
      event.target.classList.add('active');
    }

    this.renderEmailList();
    const detailPanel = document.getElementById('emailDetailPanel');
    if (detailPanel) {
      detailPanel.innerHTML = '<div style="text-align:center; padding:40px; color:#999;">请选择一封邮件查看</div>';
    }
  },

  renderEmailList() {
    const panel = document.getElementById('emailListPanel');
    if (!panel) return;

    let emails = [];
    switch(this.currentFolder) {
      case 'inbox': emails = EMAILS.inbox; break;
      case 'starred': emails = EMAILS.starred; break;
      case 'drafts': emails = EMAILS.drafts; break;
      case 'deleted': emails = EMAILS.deleted; break;
      case 'sent': panel.innerHTML = '<div style="padding:20px; color:#999;">已发送文件夹为空</div>'; return;
    }

    panel.innerHTML = emails.map(email => {
      const isRead = GameState.readEmails.includes(email.id);
      const isCurrent = this.currentEmail === email.id;

      let icon = '';
      if (this.currentFolder === 'starred') icon = '⭐ ';
      if (email.encrypted) icon += '🔒 ';
      if (email.hasAttachment) icon += '📎 ';

      let subjectDisplay = email.subject;
      if (this.currentFolder === 'deleted') {
        subjectDisplay = `[${Math.round(email.recoverability * 100)}%可恢复] ${email.subject}`;
      }

      return `
        <div class="email-item ${isRead ? '' : 'unread'} ${isCurrent ? 'active' : ''}" onclick="EmailApp.openEmail('${email.id}')">
          <span class="email-date">${email.date}</span>
          <div class="email-from">${icon}${this.currentFolder === 'drafts' ? '收件人: ' + email.to : email.from}</div>
          <div class="email-subject">${subjectDisplay}</div>
        </div>
      `;
    }).join('');
  },

  openEmail(emailId) {
    let email = null;
    let folder = null;

    ['inbox', 'starred', 'drafts', 'deleted'].forEach(f => {
      const found = EMAILS[f].find(e => e.id === emailId);
      if (found) { email = found; folder = f; }
    });

    if (!email) return;

    this.currentEmail = emailId;
    App.readEmail(emailId);

    // 更新列表高亮
    this.renderEmailList();

    const panel = document.getElementById('emailDetailPanel');
    const isDeleted = folder === 'deleted';
    const isDraft = folder === 'drafts';

    let bodyContent = email.body;
    if (isDeleted && email.recoverability < 1) {
      // 已删除邮件显示损坏内容
      bodyContent = this.renderCorruptedText(email.body, email.recoverability);
    }

    // 加密邮件处理
    if (email.encrypted) {
      if (!GameState.flags.emailDecrypted) GameState.flags.emailDecrypted = {};
      const isDecrypted = GameState.flags.emailDecrypted[emailId];
      if (!isDecrypted) {
        bodyContent = email.body;
      } else {
        bodyContent = email.decryptedBody || email.body;
      }
    }

    // 加密邮件密码输入区
    let encryptedEmailHTML = '';
    if (email.encrypted) {
      if (!GameState.flags.emailDecrypted) GameState.flags.emailDecrypted = {};
      const isDecrypted = GameState.flags.emailDecrypted[emailId];
      if (!isDecrypted) {
        encryptedEmailHTML = `
          <div class="attachment-area" style="margin-top:16px;">
            <div class="att-locked">🔒 此邮件已加密，输入密码查看完整内容</div>
            <div class="att-password-input">
              <input type="password" id="emailPassword_${emailId}" placeholder="输入邮件密码">
              <button onclick="EmailApp.tryDecryptEmail('${emailId}')">解密</button>
            </div>
            <div class="pp-error" id="emailDecryptError_${emailId}" style="color:var(--win11-error); font-size:12px; margin-top:4px; min-height:16px;"></div>
          </div>
        `;
      }
    }

    let attachmentHTML = '';
    if (email.hasAttachment) {
      const isAttachmentUnlocked = GameState.completedPuzzles.includes('p04_starred_attachment') && email.id === 'starred_01' ||
                                    GameState.completedPuzzles.includes('p10_starred10_attachment') && email.id === 'starred_10';

      if (isAttachmentUnlocked) {
        attachmentHTML = `
          <div class="attachment-area">
            <div class="att-name">📎 ${email.id === 'starred_01' ? '项目R_详细报告.enc' : '项目R_最终阶段方案.enc'}</div>
            <div class="attachment-content selectable">${this.escapeHtml(email.attachmentContent)}</div>
          </div>
        `;
      } else {
        const puzzleId = email.id === 'starred_01' ? 'p04_starred_attachment' : 'p10_starred10_attachment';
        attachmentHTML = `
          <div class="attachment-area">
            <div class="att-name">📎 ${email.id === 'starred_01' ? '项目R_详细报告.enc' : '项目R_最终阶段方案.enc'}</div>
            <div class="att-locked">🔒 附件已加密。密码提示：${email.id === 'starred_01' ? '那个最快乐的日子' : '请查看李博士最近的邮件'}</div>
            <div class="att-password-input">
              <input type="password" id="attPassword_${email.id}" placeholder="输入附件密码">
              <button onclick="EmailApp.tryUnlockAttachment('${email.id}', '${puzzleId}')">解密</button>
            </div>
            <div class="pp-error" id="attError_${email.id}" style="color:var(--win11-error); font-size:12px; margin-top:4px; min-height:16px;"></div>
            <div class="pp-hints" id="attHint_${email.id}" style="color:#999; font-size:12px; margin-top:4px; min-height:16px;"></div>
          </div>
        `;
      }
    }

    panel.innerHTML = `
      <div class="detail-header">
        <div class="detail-subject">${email.subject}</div>
        <div class="detail-meta">
          <span>发件人: ${isDraft ? '(草稿)' : email.from}</span>
          <span>日期: ${email.date}</span>
          ${isDeleted ? `<span style="color:#e67c00;">可恢复度: ${Math.round(email.recoverability * 100)}%</span>` : ''}
        </div>
      </div>
      <div class="detail-body selectable">${this.escapeHtml(bodyContent)}</div>
      ${encryptedEmailHTML}
      ${attachmentHTML}
    `;
  },

  tryDecryptEmail(emailId) {
    let email = null;
    ['inbox', 'starred', 'drafts', 'deleted'].forEach(f => {
      const found = EMAILS[f].find(e => e.id === emailId);
      if (found) email = found;
    });
    if (!email || !email.password) return;

    const input = document.getElementById('emailPassword_' + emailId).value.trim();
    const errorEl = document.getElementById('emailDecryptError_' + emailId);

    if (input.toLowerCase() === email.password.toLowerCase()) {
      if (!GameState.flags.emailDecrypted) GameState.flags.emailDecrypted = {};
      GameState.flags.emailDecrypted[emailId] = true;
      GameStore.autoSave();
      errorEl.textContent = '✓ 解密成功';
      errorEl.style.color = 'var(--win11-success)';
      setTimeout(() => { this.openEmail(emailId); }, 500);
    } else {
      errorEl.textContent = '密码错误';
      document.getElementById('emailPassword_' + emailId).value = '';
    }
  },

  tryUnlockAttachment(emailId, puzzleId) {
    const input = document.getElementById('attPassword_' + emailId).value.trim();
    const result = PuzzleSystem.verifyPassword(puzzleId, input);

    const errorEl = document.getElementById('attError_' + emailId);
    const hintEl = document.getElementById('attHint_' + emailId);

    if (result.success) {
      errorEl.textContent = '✓ 解密成功';
      errorEl.style.color = 'var(--win11-success)';

      // 重新渲染邮件显示附件内容
      setTimeout(() => {
        this.openEmail(emailId);
      }, 500);
    } else {
      errorEl.textContent = '密码错误';
      if (result.hint) {
        hintEl.textContent = result.hint;
      }
      document.getElementById('attPassword_' + emailId).value = '';
    }
  },

  renderCorruptedText(text, recoverability) {
    // 根据可恢复度添加乱码效果
    // 这里简化处理，直接使用文本中的[乱码]标记
    return text;
  },

  escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML.replace(/\n/g, '<br>');
  },
};
