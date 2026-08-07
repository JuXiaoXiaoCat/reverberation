/* ========================================
   js/apps/wechat.js - 微信应用
   ======================================== */

const WeChatApp = {
  currentChat: null,

  render(container, params) {
    this.currentChat = null;

    container.innerHTML = `
      <div class="wechat-app">
        <div class="wechat-sidebar" id="wechatSidebar">
          ${this.renderChatList()}
        </div>
        <div class="wechat-chat-window" id="wechatChatWindow">
          <div class="wechat-chat-header" style="color:#999;">
            选择一个对话开始查看
          </div>
          <div class="wechat-messages" style="display:flex; align-items:center; justify-content:center; color:#999;">
            点击左侧联系人查看聊天记录
          </div>
        </div>
      </div>
    `;
  },

  renderChatList() {
    const chatList = Object.values(CHATS);
    return chatList.map(chat => {
      const isCurrent = this.currentChat === chat.id;
      const isDeleted = chat.deleted;
      const hasEchoFragments = chat.echoFragments && chat.echoFragments.length > 0;
      const echoAvailable = !hasEchoFragments || GameState.echoLevel >= (chat.requiresEcho || 0);

      return `
        <div class="wechat-chat-item ${isCurrent ? 'active' : ''} ${isDeleted ? 'deleted' : ''}" onclick="WeChatApp.openChat('${chat.id}')">
          <div class="chat-avatar" style="background:${chat.avatarBg || '#555'};">${chat.avatar || '?'}</div>
          <div class="chat-info">
            <div class="chat-name">${chat.name}</div>
            <div class="chat-preview">${isDeleted ? '消息已删除' : this.escapeHtml(chat.preview || '')}</div>
          </div>
          ${chat.time ? `<span style="color:#777; font-size:10px;">${chat.time}</span>` : ''}
        </div>
      `;
    }).join('');
  },

  openChat(chatId) {
    const chat = CHATS[chatId];
    if (!chat) return;

    this.currentChat = chatId;

    // 更新侧边栏高亮
    const sidebar = document.getElementById('wechatSidebar');
    if (sidebar) sidebar.innerHTML = this.renderChatList();

    const chatWindow = document.getElementById('wechatChatWindow');

    // 记录聊天已读
    App.readChat(chatId);

    // 触发门控（注：GATES 为复数形式，定义在 data/puzzles.js）
    if (chat.triggersGate) {
      const gate = GATES.find(g => g.id === chat.triggersGate);
      if (gate) GameStore.triggerGate(gate);
    }

    if (chat.deleted) {
      // 已删除对话
      const echoAvailable = GameState.echoLevel >= (chat.requiresEcho || 999);
      if (echoAvailable && chat.echoFragments) {
        chatWindow.innerHTML = `
          <div class="wechat-chat-header" style="color:var(--echo-color);">
            ${chat.name} · 回响残留
          </div>
          <div class="wechat-messages">
            <div style="text-align:center; color:var(--echo-color); font-size:12px; margin-bottom:16px; font-style:italic;">
              ⚡ 以下内容为时间循环残留的碎片信息
            </div>
            ${chat.echoFragments.map(msg => `
              <div class="wechat-msg ${msg.from === 'father' ? 'from-father' : 'from-other'}">
                <div class="msg-avatar" style="background:${msg.from === 'father' ? '#4caf50' : '#666'};">${msg.from === 'father' ? '👨' : '?'}</div>
                <div class="msg-bubble echo-fragment">${this.escapeHtml(msg.text)}</div>
              </div>
            `).join('')}
          </div>
        `;
      } else {
        chatWindow.innerHTML = `
          <div class="wechat-chat-header" style="color:#999;">${chat.name}</div>
          <div class="wechat-messages">
            <div class="wechat-deleted-notice">
              此对话已被删除。<br>
              消息内容无法恢复。
            </div>
          </div>
        `;
      }
      return;
    }

    // 正常对话
    let messagesHTML = '';
    let lastTime = '';

    chat.messages.forEach(msg => {
      if (msg.time && msg.time !== lastTime) {
        messagesHTML += `<div class="wechat-msg-time">${msg.time}</div>`;
        lastTime = msg.time;
      }

      const fromFather = msg.from === 'father';
      const avatarBg = fromFather ? '#4caf50' :
                       (msg.from === 'liu' ? '#4caf50' :
                        (msg.from === 'lisi' ? '#9c27b0' :
                         (msg.from === 'son' ? '#ff9800' :
                          (msg.from === 'zhang' ? '#2196f3' : '#666'))));
      const avatarIcon = fromFather ? '👨' :
                         (msg.from === 'liu' ? '👤' :
                          (msg.from === 'lisi' ? '🔬' :
                           (msg.from === 'son' ? '👦' :
                            (msg.from === 'zhang' ? '🧑' : '👤'))));

      messagesHTML += `
        <div class="wechat-msg ${fromFather ? 'from-father' : 'from-other'}">
          <div class="msg-avatar" style="background:${avatarBg};">${avatarIcon}</div>
          <div class="msg-bubble">${this.escapeHtml(msg.text)}</div>
        </div>
      `;
    });

    chatWindow.innerHTML = `
      <div class="wechat-chat-header">${chat.name}</div>
      <div class="wechat-messages">${messagesHTML}</div>
    `;

    // 滚动到底部
    const messages = chatWindow.querySelector('.wechat-messages');
    if (messages) messages.scrollTop = messages.scrollHeight;
  },

  escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML.replace(/\n/g, '<br>');
  },
};
