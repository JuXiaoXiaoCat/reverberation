/* ========================================
   js/hint.js - 直觉提示系统
   ======================================== */

const HintSystem = {
  hintTimer: null,
  idleThreshold: 120000, // 2分钟无操作触发提示

  // === 启动提示系统 ===
  start() {
    this.resetTimer();
    document.addEventListener('click', () => this.resetTimer());
    document.addEventListener('keydown', () => this.resetTimer());
  },

  resetTimer() {
    if (this.hintTimer) clearTimeout(this.hintTimer);
    GameStore.resetActionTimer();

    this.hintTimer = setTimeout(() => {
      this.checkAndShowHint();
    }, this.idleThreshold);
  },

  // === 检查并显示提示 ===
  checkAndShowHint() {
    if (GameState.hintCooldown) return;
    if (GameState.ending) return;

    const hint = this.generateHint();
    if (hint) {
      this.showHint(hint);
      GameState.hintCooldown = true;
      setTimeout(() => {
        GameState.hintCooldown = false;
      }, 60000); // 1分钟冷却
    }
  },

  // === 根据当前状态生成提示 ===
  generateHint() {
    // Scene 2: 刚进入桌面
    if (GameState.scene === 2 && GameState.readFiles.length === 0) {
      return "桌面上有一个记事本图标，也许可以看看里面有什么。";
    }

    // Scene 2: 读了文件但没发现邮箱凭证
    if (GameState.scene >= 2 && !GameState.flags.foundEmailCredentials) {
      const hasReadSome = GameState.readFiles.length > 0;
      if (hasReadSome) {
        return "记事本的'文件'菜单里有很多文件。仔细看看列表，有没有什么特别的？";
      }
      return "试试打开记事本，看看'文件'菜单里的'最近打开'列表。";
    }

    // 发现了邮箱凭证但还没登录
    if (GameState.flags.foundEmailCredentials && !GameState.flags.emailLoggedIn) {
      return "邮箱应用图标好像亮了起来。密码提示说'密码是安安名字'——安安是谁？";
    }

    // 邮箱已登录但没读完星标
    if (GameState.flags.emailLoggedIn && !GameState.flags.readAllStarred) {
      const starredRead = EMAILS.starred.filter(e => GameState.readEmails.includes(e.id)).length;
      return `星标邮件还有${EMAILS.starred.length - starredRead}封未读。有些邮件的附件可能需要密码。`;
    }

    // 星标读完但浏览器还没解锁
    if (GameState.flags.readAllStarred && GameState.echoLevel === 0) {
      return "IE浏览器的图标好像可以用了。试试打开看看收藏夹里有什么。";
    }

    // 回响Lv.0但还没发现回响研究
    if (GameState.echoLevel === 0 && GameState.flags.readAllStarred) {
      return "浏览器收藏夹里有个'研究'文件夹，里面也许有线索。";
    }

    // 回响Lv.1 但没恢复回收站
    if (GameState.echoLevel === 1) {
      const restored = GameState.restoredFiles.length;
      if (restored < RECYCLE_FILES.length) {
        return `回收站里还有${RECYCLE_FILES.length - restored}个文件没有恢复。`;
      }
    }

    // 回响Lv.2 但没看微信李思对话
    if (GameState.echoLevel === 2 && !GameState.flags.understoodLoop) {
      return "微信里和'李思'的对话也许能看到更多。";
    }

    // 回响Lv.3 但没看禁术
    if (GameState.echoLevel === 3 && !GameState.flags.foundSacrificeTech) {
      return "文件资源管理器里有个'机密'文件夹需要密码。密码可能和循环次数有关。";
    }

    // 发现禁术但还没理解
    if (GameState.flags.foundSacrificeTech && !GameState.flags.understoodSacrifice) {
      return "D:\\机密\\以命换命_研究笔记.txt 里也许有更多关于禁术的信息。";
    }

    // 最终文件还没出现
    if (GameState.flags.understoodSacrifice && !GameState.flags.finalFileAppeared) {
      return "有些文件的内容好像变了。试试在不同文件间切换'回响版本'看看。";
    }

    return null;
  },

  showHint(text) {
    const bubble = document.getElementById('hintBubble');
    if (!bubble) return;
    bubble.textContent = "💭 " + text;
    bubble.classList.remove('hidden');
    bubble.onclick = () => bubble.classList.add('hidden');

    setTimeout(() => {
      bubble.classList.add('hidden');
    }, 15000);
  },
};