/* ========================================
   data/echoes.js - 回响版本内容
   ======================================== */

const ECHO_LEVELS = {
  0: { name: "静默", desc: "桌面完全正常", effects: [] },
  1: { name: "低语", desc: "极偶尔文件闪烁",
       effects: ["file_flicker_0.1s", "timestamp_glitch_occasional"] },
  2: { name: "涟漪", desc: "部分文件出现回响版本",
       effects: ["echo_version_unlocked_partial", "deleted_chat_flicker"] },
  3: { name: "断裂", desc: "回响版本常态化，桌面轻微异常",
       effects: ["echo_version_full", "icon_displacement", "window_shake"] },
  4: { name: "崩塌", desc: "桌面不稳定，时钟跳动",
       effects: ["window_auto_close", "clock_jump", "file_auto_switch", "screen_glitch"] },
};

const ECHO_VERSIONS = {
  "echo_travel_127": {
    id: "echo_travel_127",
    sourceFile: "D:\\私人\\旅游计划.txt",
    loopNumber: 127,
    label: "回响·第127次",
    content: `计划去海滨乐园。\n已经试过了。安安在去海滨乐园的路上出了车祸。\n下一次不让他出门。`,
  },
  "echo_travel_341": {
    id: "echo_travel_341",
    sourceFile: "D:\\私人\\旅游计划.txt",
    loopNumber: 341,
    label: "回响·第341次",
    content: `海滨乐园。游乐园。都不行。\n无论去哪里，他都会出意外。\n是不是我不该让他回来？`,
  },
  "echo_essay_499": {
    id: "echo_essay_499",
    sourceFile: "D:\\私人\\随笔.txt",
    loopNumber: 499,
    label: "回响·第499次",
    content: `又是这一天。\n安安又不接电话。\n老刘说他到了。\n然后又说出了事。\n499次了。\n李思说超过500次我会变成鬼。\n那就别循环了。\n用别的办法。\n以命换命。\n写了。写了。写了。\n明天。\n明天安安就会安全了。\n明天我就会……\n不。没有明天。\n对我来说没有。`,
  },
  "echo_memo_001": {
    id: "echo_memo_001",
    sourceFile: "日常备忘录.txt",
    loopNumber: 1,
    label: "回响·第1次",
    content: `明天早上开股东大会\n钟点工下午不来\n给逸安打电话... 算了。\n\n（下方有潦草的追加）\n他没接。\n他肯定还在生气。\n没关系，明天他回来了我当面说。`,
  },
  "echo_memo_200": {
    id: "echo_memo_200",
    sourceFile: "日常备忘录.txt",
    loopNumber: 200,
    label: "回响·第200次",
    content: `明天早上开股东大会（取消了）\n钟点工下午不来（无所谓了）\n给逸安打电话... 算了。（第200次了。他不会接的。）\n\n（下方有颤抖的字迹）\n又是这一天。\n他又死了。\n这次是电梯。\n电梯怎么会断？\n这不正常。\n但每次都不正常。`,
  },
  "echo_search_early": {
    id: "echo_search_early",
    sourceFile: "browser_history",
    loopNumber: 50,
    label: "回响·搜索记录(早期)",
    content: `搜索历史（第50次循环残留）：\n- "如何让儿子原谅我"\n- "父子关系修复"\n- "50岁生日礼物推荐"\n- "糖醋排骨 做法"`,
  },
  "echo_search_late": {
    id: "echo_search_late",
    sourceFile: "browser_history",
    loopNumber: 499,
    label: "回响·搜索记录(末期)",
    content: `搜索历史（第499次循环残留）：\n- "以命换命 后果"\n- "如何彻底抹除一个人的存在"\n- "时间幽灵"\n- "林俊生 存在 痕迹"\n- "儿子会忘记我吗"`,
  },
  "echo_gift_499": {
    id: "echo_gift_499",
    sourceFile: "D:\\私人\\给安安的生日礼物清单.txt",
    loopNumber: 499,
    label: "回响·第499次",
    content: `1. 那块他看了很久的表（已经没意义了）\n2. 海滨乐园门票（他每次去都会出事）\n3. 一封信（还是没写完）\n\n这是最后一次了。\n不需要礼物了。\n需要的是让他活着。\n以命换命。`,
  },
  "echo_complaint_499": {
    id: "echo_complaint_499",
    sourceFile: "D:\\工作\\客户投诉.txt",
    loopNumber: 499,
    label: "回响·第499次",
    content: `投诉编号: TS-2028-0417\n客户: 张氏地产\n投诉内容: 安防系统误报\n处理状态: 已修复\n\n投诉编号: TS-2028-0522\n客户: 私人住宅\n投诉内容: 监控系统"时间戳异常"，\n         录像中偶尔出现重复的画面片段。\n处理状态: 无法修复\n备注: 这不是设备故障。这是时间循环的物理残留。\n      我知道。因为是我造成的。`,
  },
  "echo_projectr_499": {
    id: "echo_projectr_499",
    sourceFile: "D:\\工作\\项目R_进度报告.txt",
    loopNumber: 499,
    label: "回响·第499次",
    content: `项目代号：R\n负责人：林俊生（亲自）\n参与方：FutureTech研究所 李思博士\n\n阶段1：现象观测 ✓\n阶段2：数据采集 ✓\n阶段3：循环实验 [499次全部失败]\n阶段4：以命换命 [准备执行]\n\n备注：所有实验数据已转移至安全邮箱。\n     第500次不是循环。是终结。\n     以我的存在，换他的生存。\n\n⚠ 这是最后一份报告。\n   写完之后，我就会消失。`,
  },
  "echo_meeting_499": {
    id: "echo_meeting_499",
    sourceFile: "D:\\工作\\会议纪要_0501.txt",
    loopNumber: 499,
    label: "回响·第499次",
    content: `参会人员：张总、刘秘书、我（缺席）。\n会议主题：关于新产品的发布时间推迟。\n决议：暂无结论，下周再议。\n\n────────────────────────\n刘秘书备注：\n林总今天又没来开会。\n他最近总是把自己关在办公室里。\n电脑屏幕上全是看不懂的公式和符号。\n我问他要不要吃饭，他说"别进来"。\n\n────────────────────────\n（下方有林俊生的手写追加）\n时间不多了。\n李思说的临界值是500次。\n我已经499次了。\n明天就是最后一次。\n不能再循环了。\n必须用那个办法。`,
  },
};

// 回响版本与文件的映射（用于UI显示）
const FILE_ECHO_MAP = {
  "D:\\私人\\旅游计划.txt": ["echo_travel_127", "echo_travel_341"],
  "D:\\私人\\随笔.txt": ["echo_essay_499"],
  "日常备忘录.txt": ["echo_memo_001", "echo_memo_200"],
  "browser_history": ["echo_search_early", "echo_search_late"],
  "D:\\私人\\给安安的生日礼物清单.txt": ["echo_gift_499"],
  "D:\\工作\\客户投诉.txt": ["echo_complaint_499"],
  "D:\\工作\\项目R_进度报告.txt": ["echo_projectr_499"],
  "D:\\工作\\会议纪要_0501.txt": ["echo_meeting_499"],
};