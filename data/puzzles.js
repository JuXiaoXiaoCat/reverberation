/* ========================================
   data/puzzles.js - 谜题定义
   ======================================== */

const PUZZLES = {
  p01_login: {
    id: "p01_login",
    type: "password",
    location: "lock_screen",
    prompt: "纯数字",
    answer: "19781201",
    clues: [
      "密码提示：纯数字",
      "父亲50岁生日（2028年12月1日）→ 1978年出生",
      "生日 = 1978年12月01日 → 19781201",
    ],
    hints: [
      { after: 3, text: "父亲的50岁生日" },
      { after: 6, text: "2028 - 50 = ?年几月几日" },
      { after: 10, text: "1978年12月01日" },
    ],
    onSolve: { scene: 2 },
  },

  p03_email_login: {
    id: "p03_email_login",
    type: "dual_input",
    location: "email_app",
    account: "Lin_Js_Backup@darkmail.com",
    password: "linyian",
    clues: [
      "D:\\机密\\务必记住此地址.txt → 账号 + '密码是安安名字'",
      "日常备忘录.txt → '给逸安打电话' → 安安 = 逸安 = 林逸安",
      "旅游计划.txt → '安安好像更喜欢游乐园' → 确认",
      "随笔.txt → '安安小时候' → 确认安安是儿子",
    ],
    hints: [
      { after: 2, text: "安安……是谁的称呼？" },
      { after: 4, text: "记事本里多次提到'安安'，结合用户名linjunsheng……" },
      { after: 6, text: "安安 = 林逸安。密码是名字的拼音小写" },
    ],
    onSolve: { gate: "gate_03", scene: 5 },
  },

  p04_starred_attachment: {
    id: "p04_starred_attachment",
    type: "password",
    location: "email_app",
    prompt: "附件密码",
    answer: "19980520",
    clues: [
      "星标邮件S1附件密码提示：'那个最快乐的日子'",
      "D:\\私人\\旅游计划.txt → '1998年5月20日，那天的海风很冷，但他笑得很开心'",
      "草稿#1致安安 → '1998年5月20日。那是爸爸这辈子最好的一天'",
    ],
    hints: [
      { after: 3, text: "'最快乐的日子'——在哪个文件里提到过？" },
      { after: 6, text: "旅游计划.txt中提到了一个日期" },
      { after: 10, text: "19980520" },
    ],
    onSolve: { unlockAttachment: "starred_01" },
  },

  p08_hidden_folder: {
    id: "p08_hidden_folder",
    type: "password",
    location: "file_explorer",
    prompt: "文件夹密码",
    answer: "499",
    clues: [
      "回收站循环日志中多次提到循环次数",
      "邮件#14李思提到'499次'",
      "草稿#1致安安提到'试了499次'",
      "黑色笔记本提到'第500次'→说明已完成499次",
    ],
    hints: [
      { after: 3, text: "父亲做了多少次尝试？" },
      { after: 6, text: "查看回收站中的循环日志" },
      { after: 10, text: "499" },
    ],
    onSolve: { gate: "gate_07" },
  },

  p10_encrypted_bookmark: {
    id: "p10_encrypted_bookmark",
    type: "password",
    location: "browser",
    prompt: "加密书签密码",
    answer: "echo",
    clues: [
      "浏览器收藏夹→研究→'回响现象 文献'页面中提到Echo",
      "C:\\Windows\\readme.txt版本号v2.0.1.4（彩蛋，非必需）",
      "整体游戏中'回响'是核心概念，英文即echo",
    ],
    hints: [
      { after: 3, text: "这个游戏的核心概念是什么？" },
      { after: 6, text: "回响的英文是？" },
    ],
    onSolve: { unlockPage: "cache_hidden_final" },
  },

  p10_starred10_attachment: {
    id: "p10_starred10_attachment",
    type: "password",
    location: "email_app",
    prompt: "附件密码",
    answer: "echo",
    clues: [
      "星标邮件S10附件密码提示：'请查看李博士最近的邮件'",
      "李思的邮件和微信中多次提到'回响'(Echo)",
      "浏览器收藏夹→研究→'回响现象 文献'中提到Echo",
    ],
    hints: [
      { after: 3, text: "李博士的研究主题是什么？" },
      { after: 6, text: "回响的英文" },
    ],
    onSolve: { unlockAttachment: "starred_10" },
  },
};

// 叙事门控
const GATES = [
  {
    id: "gate_01",
    name: "记事本可用",
    trigger: { type: "auto", scene: 2 },
    unlock: { apps: ["notepad"] },
  },
  {
    id: "gate_02",
    name: "发现邮箱凭证文件",
    trigger: { type: "file_read", path: "D:\\机密\\务必记住此地址.txt" },
    unlock: { flags: ["foundEmailCredentials"], apps: ["photos"] },
    feedback: "邮箱应用图标微微高亮，照片查看器解锁",
  },
  {
    id: "gate_03",
    name: "邮箱登录成功",
    trigger: { type: "puzzle_complete", puzzleId: "p03_email_login" },
    unlock: { flags: ["emailLoggedIn"], apps: ["email"] },
    feedback: "邮箱界面加载，收件箱可见",
  },
  {
    id: "gate_04",
    name: "读完全部星标邮件",
    trigger: { type: "condition",
               check: () => EMAILS.starred.every(e => GameState.readEmails.includes(e.id)) },
    unlock: { flags: ["readAllStarred"], apps: ["browser", "wechat"] },
    feedback: "IE浏览器和微信图标解除灰显",
  },
  {
    id: "gate_05",
    name: "发现回响研究",
    trigger: { type: "page_visited", pageId: "cache_echo_research" },
    unlock: { echoLevel: 1, flags: ["foundEchoResearch"] },
    feedback: "屏幕极轻微闪烁，回响系统Lv.1激活",
  },
  {
    id: "gate_06",
    name: "回收站文件恢复完成",
    trigger: { type: "condition",
               check: () => RECYCLE_FILES.filter(f => f.recoverability > 0).every(f => GameState.restoredFiles.includes(f.id)) },
    unlock: { echoLevel: 2, scene: 10 },
    feedback: "部分文件开始出现回响版本",
  },
  {
    id: "gate_07",
    name: "隐藏文件夹解锁",
    trigger: { type: "puzzle_complete", puzzleId: "p08_hidden_folder" },
    unlock: { flags: ["foundLoopJournal"], paths: ["D:\\机密\\循环日志_完整版.txt", "D:\\机密\\以命换命_研究笔记.txt", "D:\\机密\\时间标记_检测报告.txt", "D:\\机密\\安安_命运节点分析.txt"] },
    feedback: "D:\\机密\\ 文件夹完全展开",
  },
  {
    id: "gate_08",
    name: "微信秘密对话发现",
    trigger: { type: "chat_read", chatId: "wechat_lisi" },
    unlock: { echoLevel: 3, flags: ["understoodLoop"] },
    feedback: "回响版本常态化，文件可切换查看",
  },
  {
    id: "gate_09",
    name: "禁术理解",
    trigger: { type: "condition",
               check: () => GameState.flags.foundSacrificeTech &&
                              GameState.readFiles.includes("D:\\机密\\以命换命_研究笔记.txt") },
    unlock: { echoLevel: 4, flags: ["understoodSacrifice"] },
    feedback: "桌面开始不稳定（窗口抖动、图标移位）",
  },
  {
    id: "gate_10",
    name: "最终文件出现",
    trigger: { type: "condition",
               check: () => GameState.flags.understoodSacrifice &&
                              GameState.viewedEchoes.length >= 3 },
    unlock: { scene: 14 },
    feedback: "你感到一阵眩晕……",
  },
  {
    id: "gate_11",
    name: "结局选择",
    trigger: { type: "file_read", path: "D:\\给安安.txt" },
    unlock: { act: 4, scene: 16, sceneDelay: 5000 },
    feedback: "阅读完毕后，屏幕渐暗，结局选择界面浮现",
  },
];
