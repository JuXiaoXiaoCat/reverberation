/* ========================================
   js/puzzles.js - 谜题验证逻辑
   ======================================== */

const PuzzleSystem = {
  // === 验证密码谜题 ===
  verifyPassword(puzzleId, input) {
    const puzzle = PUZZLES[puzzleId];
    if (!puzzle) return false;

    // 记录尝试
    if (!GameState.attemptedPasswords[puzzleId]) {
      GameState.attemptedPasswords[puzzleId] = [];
    }
    GameState.attemptedPasswords[puzzleId].push(input);

    const correct = input.toLowerCase() === puzzle.answer.toLowerCase();

    if (correct) {
      this.onPuzzleSolved(puzzleId);
      return { success: true };
    } else {
      const attempts = GameState.attemptedPasswords[puzzleId].length;
      const hint = this.getHint(puzzleId, attempts);
      return { success: false, hint: hint, attempts: attempts };
    }
  },

  // === 验证双输入谜题（账号+密码） ===
  verifyDualInput(puzzleId, account, password) {
    const puzzle = PUZZLES[puzzleId];
    if (!puzzle) return false;

    if (!GameState.attemptedPasswords[puzzleId]) {
      GameState.attemptedPasswords[puzzleId] = [];
    }
    GameState.attemptedPasswords[puzzleId].push({ account, password });

    const accountCorrect = account.toLowerCase() === puzzle.account.toLowerCase();
    const passwordCorrect = password.toLowerCase() === puzzle.password.toLowerCase();

    if (accountCorrect && passwordCorrect) {
      this.onPuzzleSolved(puzzleId);
      return { success: true };
    } else {
      const attempts = GameState.attemptedPasswords[puzzleId].length;
      const hint = this.getHint(puzzleId, attempts);
      let errorMsg = '';
      if (!accountCorrect && !passwordCorrect) {
        errorMsg = '账号或密码错误';
      } else if (!accountCorrect) {
        errorMsg = '账号错误';
      } else {
        errorMsg = '密码错误';
      }
      return { success: false, hint: hint, attempts: attempts, error: errorMsg };
    }
  },

  // === 获取提示 ===
  getHint(puzzleId, attempts) {
    const puzzle = PUZZLES[puzzleId];
    if (!puzzle || !puzzle.hints) return null;

    let currentHint = null;
    puzzle.hints.forEach(h => {
      if (attempts >= h.after) {
        currentHint = h.text;
      }
    });
    return currentHint;
  },

  // === 谜题完成处理 ===
  onPuzzleSolved(puzzleId) {
    if (GameState.completedPuzzles.includes(puzzleId)) return;
    GameState.completedPuzzles.push(puzzleId);

    const puzzle = PUZZLES[puzzleId];
    const onSolve = puzzle.onSolve;

    if (onSolve) {
      if (onSolve.scene) {
        SceneManager.transitionTo(GameState.act, onSolve.scene);
      }
      if (onSolve.gate) {
        const gate = GATES.find(g => g.id === onSolve.gate);
        if (gate) {
          GameStore.triggerGate(gate);
        }
      }
      if (onSolve.unlockAttachment) {
        // 附件解锁逻辑由 email.js 处理
      }
      if (onSolve.unlockPage) {
        // 页面解锁逻辑由 browser.js 处理
      }
    }

    GameStore.notify('puzzle_solved', puzzleId);
    GameStore.autoSave();
  },

  // === 检查文件读取是否触发谜题 ===
  checkFileRead(filePath) {
    // 检查是否有门控由文件读取触发
    GameStore.checkGates();

    // 检查是否触发 foundSacrificeTech
    if (filePath === "D:\\机密\\以命换命_研究笔记.txt") {
      GameStore.setFlag('foundSacrificeTech', true);
    }
  },

  // === 检查页面访问 ===
  checkPageVisit(pageId) {
    if (!GameState.visitedPages.includes(pageId)) {
      GameState.visitedPages.push(pageId);
      GameStore.checkGates();
      GameStore.autoSave();
    }
  },

  // === 检查聊天读取 ===
  checkChatRead(chatId) {
    if (!GameState.readChats.includes(chatId)) {
      GameState.readChats.push(chatId);
      GameStore.checkGates();
      GameStore.autoSave();
    }
  },
};