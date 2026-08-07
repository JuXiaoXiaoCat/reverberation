/* ========================================
   data/files.js - 所有文件内容（记事本/WPS/隐藏文件）
   ======================================== */

const FILES = {
  // === 记事本初始文件 ===
  "日常备忘录.txt": {
    id: "file_memo",
    path: "日常备忘录.txt",
    app: "notepad",
    title: "日常备忘录.txt - 记事本",
    content: `明天早上开股东大会\n钟点工下午不来\n给逸安打电话... 算了。`,
    fragments: ["frag_name_yian", "frag_event_shareholder_meeting"],
    echoVersions: ["echo_memo_001", "echo_memo_200"],
    availableAt: "gate_01",
    isDefault: true,
  },

  // === 记事本"最近打开"列表文件 ===
  "D:\\私人\\旅游计划.txt": {
    id: "file_travel_plan",
    path: "D:\\私人\\旅游计划.txt",
    app: "notepad",
    title: "旅游计划.txt - 记事本",
    content: `计划去海滨乐园，但安安好像更喜欢游乐园。\n1998年5月20日，那天的海风很冷，但他笑得很开心。\n如果能永远留在那一天就好了。`,
    fragments: ["frag_time_19980520", "frag_emotion_nostalgia", "frag_name_anan"],
    echoVersions: ["echo_travel_127", "echo_travel_341"],
    availableAt: "gate_01",
  },

  "D:\\私人\\旧照片扫描件.txt": {
    id: "file_old_photos",
    path: "D:\\私人\\旧照片扫描件.txt",
    app: "notepad",
    title: "旧照片扫描件.txt - 记事本",
    content: `[照片查看器链接] → 点击可打开照片查看器\n\n照片1: 海滩上的小男孩（1998年5月20日，元数据显示）\n照片2: 游乐园旋转木马（日期不明）\n照片3: 一家三口合照（模糊，女人面部被划掉）`,
    fragments: ["frag_relation_family", "frag_photo_link"],
    availableAt: "gate_01",
    unlocksApp: "photos",
  },

  "D:\\机密\\务必记住此地址.txt": {
    id: "file_email_creds",
    path: "D:\\机密\\务必记住此地址.txt",
    app: "notepad",
    title: "务必记住此地址.txt - 记事本",
    content: `邮箱账号已经换了三个了，为了安全，我只记住这一个。\n账号：Lin_Js_Backup@darkmail.com\n密码：密码是安安名字`,
    fragments: ["frag_email_account", "frag_email_password_hint"],
    availableAt: "gate_01",
    triggersGate: "gate_02",
  },

  "C:\\Windows\\readme.txt": {
    id: "file_readme",
    path: "C:\\Windows\\readme.txt",
    app: "notepad",
    title: "readme.txt - 记事本",
    content: `感谢使用本软件。\n版本号：v2.0.1.4\n版权所有 (C) 2028 FutureTech.\n本程序受国际版权法保护。\n\n▓▒░█▓▒░█▓▒░█▓▒░█▓▒░█▓▒░█▓▒░█▓▒░█\n▓▒░ 本软件受著作权法及国际条约保护 ▒░█\n▓▒░ 未经授权不得复制、传播或修改 █▓▒\n░█▓▒░█▓▒░█▓▒░█▓▒░█▓▒░█▓▒░█▓▒░█▓▒░█\n▓▒░ 任何侵权行为将追究法律责任 ▒░█▓\n░█▓▒░█▓▒░█▓▒░█▓▒░█▓▒░█▓▒░█▓▒░█▓▒░\n▓▒░█▓▒░█▓▒░█▓▒░█▓▒░█▓▒░█▓▒░█▓▒░█\n▓▒░ FutureTech Industries, 2028 ▒░█\n░█▓▒░█▓▒░█▓▒░█▓▒░█▓▒░█▓▒░█▓▒░█▓▒\n▓▒░ All Rights Reserved. █▓▒░█▓▒░█\n░█▓▒░█▓▒░█▓▒░█▓▒░█▓▒░█▓▒░█▓▒░█▓▒░\n▓▒░█▓▒░█▓▒░█▓▒░█▓▒░█▓▒░█▓▒░█▓▒░█\n▓▒░ 本程序包含受保护的专有技术 ▒░█\n░█▓▒░█▓▒░█▓▒░█▓▒░█▓▒░█▓▒░█▓▒░█▓▒\n▓▒░ 严禁逆向工程或反编译 █▓▒░█▓▒░\n░█▓▒░█▓▒░█▓▒░█▓▒░█▓▒░█▓▒░█▓▒░█▓▒░\n▓▒░█▓▒░█▓▒░█▓▒░█▓▒░█▓▒░█▓▒░█▓▒░█`,
    fragments: ["frag_easter_egg_version"],
    availableAt: "gate_01",
  },

  "D:\\工作\\客户投诉.txt": {
    id: "file_complaint",
    path: "D:\\工作\\客户投诉.txt",
    app: "notepad",
    title: "客户投诉.txt - 记事本",
    content: `投诉编号: TS-2028-0417\n客户: 张氏地产\n投诉内容: 交付的安防系统在10月15日凌晨出现误报，\n         导致整栋办公楼安保人员紧急出动。\n         经查为系统升级后的兼容性问题。\n处理状态: 已修复\n备注: 林总对此非常重视，要求全面排查。\n\n投诉编号: TS-2028-0522\n客户: 私人住宅（地址略）\n投诉内容: 监控系统频繁出现"时间戳异常"，\n         录像中偶尔出现重复的画面片段。\n处理状态: 待核实\n备注: 技术部表示可能是存储设备故障，但林总不让动。`,
    fragments: ["frag_event_timestamp_anomaly", "frag_event_duplicate_frames"],
    echoVersions: ["echo_complaint_499"],
    availableAt: "gate_01",
  },

  "D:\\私人\\随笔.txt": {
    id: "file_essay",
    path: "D:\\私人\\随笔.txt",
    app: "notepad",
    title: "随笔.txt - 记事本",
    content: `昨晚梦见安安小时候。\n他站在旋转木马上，木马转得越来越快，停不下来。\n我叫他下来，他听不见。\n声音太吵了。\n\n这臭小子一直不回来。\n烦。\n让老刘去接他。`,
    fragments: ["frag_emotion_anxiety", "frag_relation_liu", "frag_event_pickup_son"],
    echoVersions: ["echo_essay_499"],
    availableAt: "gate_01",
  },

  "D:\\工作\\会议纪要_0501.txt": {
    id: "file_meeting",
    path: "D:\\工作\\会议纪要_0501.txt",
    app: "notepad",
    title: "会议纪要_0501.txt - 记事本",
    content: `参会人员：张总、刘秘书、我（缺席）。\n会议主题：关于新产品的发布时间推迟。\n决议：暂无结论，下周再议。\n\n────────────────────────\n刘秘书备注：\n林总今天又没来开会。\n他最近总是把自己关在办公室里。\n电脑屏幕上全是看不懂的公式和符号。\n我问他要不要吃饭，他说"别进来"。`,
    fragments: ["frag_event_father_behavior", "frag_relation_liu_secretary"],
    echoVersions: ["echo_meeting_499"],
    availableAt: "gate_01",
  },

  "D:\\私人\\给安安的生日礼物清单.txt": {
    id: "file_gift_list",
    path: "D:\\私人\\给安安的生日礼物清单.txt",
    app: "notepad",
    title: "给安安的生日礼物清单.txt - 记事本",
    content: `1. 那块他看了很久的表（已下单）\n2. 海滨乐园门票（他小时候最喜欢）\n3. 一封信（还没写完）\n\n希望他这次回来能多待几天。\n三年了，他还在生我的气吗？`,
    fragments: ["frag_emotion_father_love", "frag_event_3_years_estranged"],
    echoVersions: ["echo_gift_499"],
    availableAt: "gate_01",
  },

  "D:\\工作\\项目R_进度报告.txt": {
    id: "file_project_r",
    path: "D:\\工作\\项目R_进度报告.txt",
    app: "notepad",
    title: "项目R_进度报告.txt - 记事本",
    content: `项目代号：R\n负责人：林俊生（亲自）\n参与方：FutureTech研究所 李思博士\n\n阶段1：现象观测 ✓\n阶段2：数据采集 ✓\n阶段3：循环实验 [进行中]\n阶段4：[机密]\n\n备注：所有实验数据已转移至安全邮箱。\n     本地仅保留阶段性摘要。\n     如需完整数据，联系李思。\n\n⚠ 警告：本文件仅限林俊生本人查阅。`,
    fragments: ["frag_project_r", "frag_name_lisi", "frag_org_futuretech"],
    echoVersions: ["echo_projectr_499"],
    availableAt: "gate_01",
  },

  // === 红鲱鱼文件 ===
  "C:\\Users\\linjunsheng\\Desktop\\日程表.txt": {
    id: "file_schedule",
    path: "C:\\Users\\linjunsheng\\Desktop\\日程表.txt",
    app: "notepad",
    title: "日程表.txt - 记事本",
    content: `2028年12月日程\n\n12/1（周五）\n  09:00 安安回国接机\n  14:00 生日宴准备\n  18:00 50岁生日宴\n\n12/2（周六）\n  和安安谈话\n\n12/3（周日）\n  安安返程送机\n\n12/5（周二）\n  股东大会\n\n12/15（周五）\n  年度总结汇报`,
    fragments: [],
    availableAt: "gate_01",
  },

  "D:\\私人\\读书笔记.txt": {
    id: "file_reading_notes",
    path: "D:\\私人\\读书笔记.txt",
    app: "notepad",
    title: "读书笔记.txt - 记事本",
    content: `《时间简史》笔记\n\n- 时间是相对的，不是绝对的\n- 引力会弯曲时空\n- 如果一个物体的速度超过光速，时间会倒流？\n  （理论上不可能，但……）\n\n《量子力学导论》笔记\n\n- 观测者效应：观测行为本身会改变结果\n- 薛定谔的猫：在被观测之前，猫同时处于生和死的状态\n- 多世界诠释：每一个量子选择都创造一个新的平行宇宙\n\n如果时间真的可以循环……\n那每一次循环，是不是都是一个"平行宇宙"？\n但为什么我什么都记不住？`,
    fragments: ["frag_topic_time_physics"],
    availableAt: "gate_01",
  },

  "D:\\私人\\体检报告.txt": {
    id: "file_medical",
    path: "D:\\私人\\体检报告.txt",
    app: "notepad",
    title: "体检报告.txt - 记事本",
    content: `林俊生 男 50岁\n体检日期：2028年10月10日\n\n一般检查：\n身高 178cm 体重 75kg BMI 23.7\n血压 120/80 心率 72\n\n血常规：正常\n尿常规：正常\n肝功能：正常\n肾功能：正常\n血脂：正常\n血糖：正常\n心电图：正常\n胸部CT：正常\n\n综合评估：身体健康\n\n医生备注：\n患者主诉近期频繁头痛、失眠。\n建议减少工作压力，保证睡眠。\n必要时可做进一步神经科检查。`,
    fragments: ["frag_symptom_headache_insomnia"],
    availableAt: "gate_01",
  },

  "D:\\工作\\出差记录.txt": {
    id: "file_business_travel",
    path: "D:\\工作\\出差记录.txt",
    app: "notepad",
    title: "出差记录.txt - 记事本",
    content: `2028年出差记录\n\n3月  北京  商务谈判（3天）\n5月  深圳  供应商考察（2天）\n7月  成都  分公司视察（4天）\n8月  云南 某偏远地区  （2天，目的未注明）\n9月  北京  FutureTech研究所对接（1天）\n10月 上海  临时出差（半天）\n11月 无出差记录`,
    fragments: ["frag_travel_futuretech"],
    availableAt: "gate_01",
  },

  "D:\\私人\\菜谱.txt": {
    id: "file_recipe",
    path: "D:\\私人\\菜谱.txt",
    app: "notepad",
    title: "菜谱.txt - 记事本",
    content: `糖醋排骨（安安小时候最爱）\n\n材料：\n排骨 500g\n白糖 3勺\n醋 2勺\n生抽 1勺\n料酒 1勺\n姜 几片\n\n步骤：\n1. 排骨焯水去血沫\n2. 热油下姜爆香\n3. 排骨煎至两面金黄\n4. 加料酒、生抽\n5. 加水没过排骨，大火烧开\n6. 小火炖40分钟\n7. 加糖和醋，大火收汁\n\n备注：安安小时候每次吃这个都能吃两碗饭。\n不知道他现在还爱不爱吃。`,
    fragments: ["frag_emotion_father_love"],
    availableAt: "gate_01",
  },

  "D:\\工作\\合同范本_设备采购.txt": {
    id: "file_contract",
    path: "D:\\工作\\合同范本_设备采购.txt",
    app: "notepad",
    title: "合同范本_设备采购.txt - 记事本",
    content: `设备采购合同\n\n甲方：林氏集团\n乙方：[供应商名称]\n\n采购清单：\n1. 高清监控摄像头 ×48\n2. 红外夜视摄像头 ×12\n3. 监控存储服务器 ×4\n4. 安防门禁系统 ×6\n5. GPS追踪设备 ×20\n6. 便携式信号屏蔽器 ×2\n\n备注：以上设备用于公馆安保升级。\n林总要求所有设备具备"特殊功能"调试接口。`,
    fragments: ["frag_event_security_upgrade"],
    availableAt: "gate_01",
  },

  // === 隐藏文件夹文件 ===
  "D:\\机密\\循环日志_完整版.txt": {
    id: "file_full_loop_log",
    path: "D:\\机密\\循环日志_完整版.txt",
    app: "fileexplorer",
    title: "循环日志_完整版.txt",
    content: `499次循环 · 完整记录\n整理人：林俊生\n日期：2028年11月30日\n\nR-001~R-050: 电话通知/警告\n  尝试打电话告诉安安不要回国。\n  结果：安安不接电话/不信/仍然回国。\n  死因：车祸（高架追尾）。\n  R-007: 直接去机场接他 → 高架追尾。\n  R-023: 让人把他关在家里 → 他从窗户坠落。\n  R-042: 检查了所有食物 → 食物中毒（外卖）。\n  R-050: 每次都不一样。每次他都死了。\n\nR-051~R-150: 直接干预/飞往M国\n  尝试提前飞去M国找安安。\n  结果：航班延误/到达后车祸/电梯事故/食物中毒。\n  R-089: 在安安门口守了一整夜 → 他早上出门被花盆砸到。\n  R-127: 提前三天打电话告诉他别回国 → 他不信，仍然回来。\n  R-150: 确认——安安不管接不接电话，都会在12/1到达S市。\n\nR-151~R-250: 第三方干预/派人保护\n  尝试派人24小时保护安安。\n  结果：保护者反而触发意外。\n  R-178: 保镖推开安安，保镖被车撞，安安被另一辆车撞。\n  R-203: 安安被关在安全屋，突发心脏骤停（他心脏没问题）。\n  R-250: 保护行为本身成为意外触发条件。\n\nR-251~R-350: 强制隔离/限制行动\n  尝试限制安安的行动范围。\n  R-267: 安安逃脱隔离，在逃跑途中出事。\n  R-300: 安安被限制在房间，房间上方建筑构件脱落。\n  R-341: 综合方案（隔离+保护+预警）→ 建筑坍塌。\n  R-350: 意外形式越来越离奇，无法预防。\n\nR-351~R-499: 综合方案/多线干预\n  尝试同时使用多种方法。\n  R-400: 安安在室内吃了一口花生，过敏休克。\n  R-430: 安安在安全区域被飞鸟撞击。\n  R-470: 安安在完全隔离的房间中心脏病发。\n  R-499: 所有方案均失败。命运节点无法通过循环改变。\n\n结论：\n锚定事件（安安的死亡）无法通过循环内的行为修改来避免。\n唯一的解决方案：修改命运节点本身。\n即——以命换命。\n\n——林俊生\n2028年11月30日`,
    fragments: ["frag_loop_full", "frag_truth_anchor_event"],
    availableAt: "gate_07",
  },

  "D:\\机密\\以命换命_研究笔记.txt": {
    id: "file_sacrifice_notes",
    path: "D:\\机密\\以命换命_研究笔记.txt",
    app: "fileexplorer",
    title: "以命换命_研究笔记.txt",
    content: `以命换命 — 研究笔记\n整理人：林俊生\n日期：2028年11月30日\n\n一、禁术原理\n- 抹除施术者在世界中的全部存在痕迹\n- 释放的"存在能量"转化为时间能量\n- 时间能量可强行修改一个命运节点\n\n二、施术条件\n- 施术者必须处于"回响"状态\n- 必须有明确的"锚定目标"（我要救的人）\n- 施术者必须自愿（文献强调"自愿"）\n\n三、施术过程\n[根据文献整理，步骤复杂，此处省略]\n关键步骤：在本名上施加抹除之术。\n\n四、效果\n1. 施术者"从未存在过"——不是死亡，是消失\n2. 命运节点被修改——锚定目标不再死于该节点\n3. 锚定目标被"冻结"在循环发生的时间点\n4. 锚定目标的意识仍在，但不自知（类似循环者）\n\n五、不可逆性\n- 一旦施术，无法撤销\n- 施术者不会知道自己施了术（记忆被抹除）\n- 世界上不会有人记得施术者\n\n六、我的理解\n我试了499次。\n每次安安都死了。\n有时候是车祸，有时候是电梯，有时候是被花盆砸到。\n有一次，他只是在路边走着，一块广告牌掉下来。\n还有一次，他吃了口花生，过敏。\n每次的形式不同，但结果一样。\n\n这不是运气问题。\n这是"命运节点"——一个时间线上必须发生的事。\n唯一的办法，不是改变"怎么发生"，\n而是让"发生"这件事本身变得不可能。\n\n以命换命。\n用我的存在，换他的生存。\n\n我不知道我会变成什么。\n可能什么都变不成。\n就是……没了。\n\n但安安会活着。\n他会一直停留在12月1日。\n他不知道自己在循环。\n不知道就不痛。\n\n这就够了。`,
    fragments: ["frag_truth_sacrifice", "frag_truth_freeze"],
    availableAt: "gate_07",
    triggersGate: "gate_09",
  },

  "D:\\机密\\时间标记_检测报告.txt": {
    id: "file_time_marker",
    path: "D:\\机密\\时间标记_检测报告.txt",
    app: "fileexplorer",
    title: "时间标记_检测报告.txt",
    content: `FutureTech研究所 · 时间异常检测报告\n\n检测对象：林俊生 男 50岁\n检测日期：2028年10月18日\n\n检测结果：\n时间标记密度：极高（超出仪器量程）\n推算循环次数：约350次（±50次）\n时间线状态：不稳定\n\n详细数据：\n- 对象身上检测到密集的时间折叠痕迹\n- 每次循环在对象身上留下微弱的时间标记\n- 标记密度与循环次数正相关\n- 部分标记出现"叠加"现象，提示循环可能已超过初始估算\n\n分析结论：\n1. 对象确处于"回响"状态\n2. 回响触发原因：极度的悔恨（具体事件对象未透露）\n3. 锚定目标已确认（对象透露为其子）\n4. 临界值计算：50（年龄）×10 = 500次\n5. 当前循环次数已接近临界值\n\n⚠ 警告：\n如循环次数超过500次，对象将化为"时间幽灵"。\n时间幽灵既不存在于任何时间线，也无法停止循环。\n请务必在临界值前采取干预措施。\n\n检测人：李思\nFutureTech研究所 时间异常研究组`,
    fragments: ["frag_truth_echo_confirmed", "frag_truth_critical_500"],
    availableAt: "gate_07",
  },

  "D:\\机密\\安安_命运节点分析.txt": {
    id: "file_fate_analysis",
    path: "D:\\机密\\安安_命运节点分析.txt",
    app: "fileexplorer",
    title: "安安_命运节点分析.txt",
    content: `命运节点分析报告\n分析人：林俊生\n日期：2028年11月30日\n\n锚定目标：林逸安（安安），男，25岁\n\n死亡模式统计（499次循环）：\n\n交通事故类：237次（47.5%）\n  - 车祸（高架/高速/国道/市区）：152次\n  - 坠落（电梯/楼梯/窗户）：61次\n  - 其他交通：24次\n\n意外事故类：142次（28.5%）\n  - 坠物砸击：48次\n  - 食物过敏/中毒：37次\n  - 突发疾病：31次\n  - 其他意外：26次\n\n不可抗力类：120次（24.0%）\n  - 建筑坍塌/结构失效：42次\n  - 极端天气：28次\n  - 动物/昆虫攻击：19次\n  - 完全无法归类的离奇事故：31次\n\n规律分析：\n1. 时间：100%发生在12月1日\n2. 地点：S市范围内（100%）\n3. 方式：每次不同，无法预测具体形式\n4. 干预效果：无论何种干预措施，死亡率100%\n5. 意外形式随循环次数增加而愈发离奇\n\n结论：\n这不是概率事件，是命运节点。\n命运节点是时间线上"必须发生"的事件。\n无法通过改变"如何发生"来避免。\n只能通过修改"是否发生"来解决。\n\n以命换命是唯一方案。`,
    fragments: ["frag_truth_fate_node", "frag_truth_death_patterns"],
    availableAt: "gate_07",
  },

  // === 最终文件（gate_10后出现） ===
  "D:\\给安安.txt": {
    id: "file_final_letter",
    path: "D:\\给安安.txt",
    app: "notepad",
    title: "给安安.txt - 记事本",
    content: `安安：\n\n如果你看到这个文件，说明有两种可能。\n一，禁术出了什么差错，有些东西没被完全抹除。\n二，你很聪明，比爸爸想象的聪明。\n\n不管是哪种，你能看到这些字，我就很高兴。\n\n我不知道现在是什么情况。\n因为我写下这些字的时候，还没有施术。\n等我施术之后，这个文件应该也会消失。\n但如果它没消失——那说明我对禁术的理解有偏差。\n\n无所谓了。\n只要你安全。\n\n安安，有些话爸爸当着你的面说不出来。\n你从小就知道你爸是个闷葫芦。\n你妈走的时候我没哭。\n你高考我没去送。\n你出国我没去机场。\n你觉得我不在乎。\n\n我在乎。\n我太在乎了。\n在乎到不知道怎么表达。\n在乎到每次想打电话给你，最后都放下了。\n\n我试了499次。\n每一次我都想，这次一定要把话说清楚。\n但每一次，我都没来得及。\n因为每次到了12月1日，你就出事了。\n我就又回到循环开始。\n\n499次，我一次都没能跟你说"对不起"。\n一次都没能抱抱你。\n\n所以我现在写下来。\n\n安安，对不起。\n爸爸不是不爱你。\n爸爸是太笨了，笨到用499次才想明白：\n有些事不是靠"做到"就能改变的，\n而是靠"放下"。\n\n我放下了。\n我放下我自己，换你一条命。\n\n如果你还在12月1日——\n如果你发现自己出不去这一天——\n不要害怕。\n那不是惩罚，是保护。\n爸爸用全部的存在换来的保护。\n\n也许有一天这个"暂停"会解除。\n也许不会。\n但不管怎样，你是活着的。\n活着就有可能。\n活着就够了。\n\n安安，别找了。\n去过你的人生。\n\n如果可以的话——\n偶尔想起一个说不清是谁的人。\n一个笨手笨脚的、不会说话的、\n试了499次都没能说出"我爱你"的人。\n\n那就够了。\n\n爸\n2028年12月1日 凌晨3:17\n写于第499次循环的最后一夜`,
    fragments: ["frag_final_letter"],
    availableAt: "gate_10",
    triggersGate: "gate_11",
  },
};

// 记事本"最近打开"列表（20条，关键项位置随机）
const NOTEPAD_RECENT_FILES = [
  "D:\\私人\\旅游计划.txt",
  "D:\\私人\\旧照片扫描件.txt",
  "D:\\机密\\务必记住此地址.txt",
  "C:\\Windows\\readme.txt",
  "D:\\工作\\客户投诉.txt",
  "D:\\私人\\随笔.txt",
  "D:\\工作\\会议纪要_0501.txt",
  "D:\\私人\\给安安的生日礼物清单.txt",
  "D:\\工作\\项目R_进度报告.txt",
  "C:\\Users\\linjunsheng\\Desktop\\日程表.txt",
  "D:\\私人\\读书笔记.txt",
  "D:\\工作\\合同范本_设备采购.txt",
  "D:\\私人\\体检报告.txt",
  "D:\\工作\\出差记录.txt",
  "D:\\私人\\菜谱.txt",
];

// 回收站文件
const RECYCLE_FILES = [
  {
    id: "recycle_001",
    name: "循环日志_001-050.txt",
    originalPath: "D:\\机密\\",
    deleteDate: "2028/11/30",
    recoverability: 0.30,
    icon: "📄",
    content: `[乱码]……第1次。\n[乱码]……安安12月1日回国。\n给他打了电话，告诉他别回来。\n他不听。\n\n[乱码]\n\n第7次。\n没告诉他。直接去机场接他。\n[乱码]……高架……追尾……\n安安[乱码]。\n\n第23次。\n让人把他关在家里。\n他从窗户[乱码]。\n\n第42次。\n[乱码]……食物中毒……\n怎么会这样？我[乱码]了所有食物。\n\n第50次。\n每次都不一样。\n每次他都[乱码]。\n我开始[乱码]……这是不可能阻止的。`,
    fragments: ["frag_loop_early"],
  },
  {
    id: "recycle_002",
    name: "循环日志_051-150.txt",
    originalPath: "D:\\机密\\",
    deleteDate: "2028/11/30",
    recoverability: 0.20,
    icon: "📄",
    content: `[乱码]……第51次。\n飞去M国找安安。\n[乱码]……航班延误……\n到的时候[乱码]。\n\n第89次。\n在他门口守了一整夜。\n[乱码]……花盆……\n他早上出门[乱码]。\n\n第127次。\n提前三天打电话告诉安安不要回国。\n安安反应：[乱码]……不信……[乱码]……坚持要回来。\n\n[乱码]\n\n第150次。\n确认了。安安不管接不接电话，都会在12/1到达S市。\n他甚至不记得我打过电话。\n记忆重置了。\n[乱码]……不是巧合。\n有什么东西在确保这个结果。`,
    fragments: ["frag_loop_mid"],
  },
  {
    id: "recycle_003",
    name: "循环日志_251-350.txt",
    originalPath: "D:\\机密\\",
    deleteDate: "2028/11/30",
    recoverability: 0.25,
    icon: "📄",
    content: `[乱码]……第251次。\n把安安关在安全屋里。\n[乱码]……他逃跑了……\n逃跑途中[乱码]。\n\n第267次。\n保镖推开安安。\n保镖被车撞了。\n安安被[乱码]……另一辆车。\n\n第300次。\n安安被限制在房间。\n房间上方[乱码]……建筑构件脱落。\n\n第341次。\n综合方案。隔离+保护+预警。\n[乱码]……建筑坍塌。\n整栋楼都塌了。只有安安那间[乱码]。\n\n第350次。\n意外形式越来越离奇。\n[乱码]……无法预防。`,
    fragments: ["frag_loop_late"],
  },
  {
    id: "recycle_004",
    name: "循环日志_351-499.txt",
    originalPath: "D:\\机密\\",
    deleteDate: "2028/11/30",
    recoverability: 0.15,
    icon: "📄",
    content: `[乱码]……第351次。\n[乱码]\n\n第400次。\n安安在室内。\n吃了一口花生。\n[乱码]……过敏休克。\n他以前从不对花生过敏。\n\n第430次。\n安安在完全安全的区域。\n被一只飞鸟[乱码]……撞击。\n\n第470次。\n安安在完全隔离的房间。\n[乱码]……心脏病发。\n他心脏没有问题。\n\n[乱码]\n\n第499次。\n[乱码]……全部失败。\n命运节点[乱码]……无法通过循环修改。\n\n[乱码]……以命换命[乱码]\n[乱码]\n[乱码]`,
    fragments: ["frag_loop_final"],
  },
  {
    id: "recycle_005",
    name: "黑色笔记本扫描件.jpg",
    originalPath: "D:\\私人\\",
    deleteDate: "2028/11/30",
    recoverability: 0.80,
    icon: "🖼️",
    content: `[手写文字，部分模糊]\n\n11月30日\n\n明天就是第500次了。\n李思说超过500次我会变成时间幽灵。\n那不行。\n时间幽灵什么都做不了。\n\n但"以命换命"可以。\n不需要第500次循环。\n只需要抹掉"林俊生"。\n全部的"林俊生"。\n名字、照片、记忆、痕迹。\n然后安安就安全了。\n\n我会不知道自己做过什么。\n因为"做过"这件事也会被抹掉。\n但没关系。\n安安活着就行。\n\n他可能会被卡在12/1。\n李思说他不知道自己在循环。\n就像我一样。\n\n不知道就不痛。\n\n安安，对不起。\n爸爸不是不爱你。\n爸爸是太笨了。\n试了499次，最后只能想到这个办法。\n\n————\n\n[最后一行，字迹颤抖]\n\n如果有一天你看到了这些。\n说明有什么地方出了差错。\n禁术没有完全生效。\n但你一定是安全的。\n因为你还在。\n\n别找我了。\n去过你的人生。`,
    fragments: ["frag_blacknotebook", "frag_truth_sacrifice_confirmed"],
  },
  {
    id: "recycle_006",
    name: "安安_成长记录.txt",
    originalPath: "D:\\私人\\",
    deleteDate: "2028/11/30",
    recoverability: 0.90,
    icon: "📄",
    content: `安安成长记录\n\n1998年5月20日\n安安出生了。7斤2两。\n他的哭声很大。\n我第一次抱他的时候手在抖。\n\n2003年\n安安5岁。第一次去海滨乐园。\n他笑了一整天。\n海风很冷，但他不怕。\n他说"爸爸我们明天还来"。\n\n2008年\n安安10岁。妈妈走了。\n他没有哭。\n他只是把自己关在房间里。\n我在门外站了一夜。\n\n2013年\n安安15岁。叛逆期。\n他说"你根本不在乎我"。\n我说"我在乎"。\n他说"那你为什么从来不说"。\n\n2016年\n安安18岁。高考。\n我没去送他。\n他考上了好大学。\n庆祝的饭桌上，我们没说几句话。\n\n2020年\n安安22岁。去M国读书。\n我没去机场。\n他走的时候给我发了条消息："我走了"。\n我回："好"。\n\n2025年\n安安27岁。三年没联系了。\n他最后一次跟我说话是："你从来就不配当爸爸"。\n\n2028年\n安安要回来了。\n12月1日。\n我50岁生日。\n\n这次，我一定要把话说清楚。`,
    fragments: ["frag_growth_record", "frag_emotion_father_love"],
  },
  {
    id: "recycle_007",
    name: "删除的监控录像_12_01.mp4",
    originalPath: "C:\\监控\\",
    deleteDate: "2028/11/30",
    recoverability: 0.40,
    icon: "🎬",
    content: `[视频文件已损坏，仅恢复部分元数据]\n\n文件名: CAM_FRONT_20281201_080000.mp4\n时长: [损坏]\n分辨率: 1920x1080\n\n可恢复帧数据:\n[帧 0001] 画面: 公馆大门，晨光，无人\n[帧 0140] 画面: [乱码]……模糊人影……\n[帧 0141] 画面: 空白\n[帧 0142] 画面: 公馆大门，晨光，无人（与帧0001完全相同）\n[帧 0143] 画面: [乱码]……不同人影……\n[帧 0144] 画面: 空白\n[帧 0145] 画面: 公馆大门，晨光，无人\n...\n[帧 0578] 画面: [乱码]……强烈干扰……\n[帧 0579] 画面: [乱码]……时钟显示12/2……\n[帧 0580] 画面: 公馆大门，晨光，无人\n\n分析备注:\n同一位置的连续帧中，画面内容不一致。\n部分帧显示"12/2"但被立即覆盖。\n这不符合正常录像的逻辑。\n视频文件的时间戳存在严重异常。`,
    fragments: ["frag_surveillance_anomaly"],
  },
  {
    id: "recycle_008",
    name: "旧邮件备份.eml",
    originalPath: "D:\\私人\\",
    deleteDate: "2028/11/29",
    recoverability: 0.70,
    icon: "📧",
    content: `From: lisi@research.org\nTo: Lin_Js_Backup@darkmail.com\nSubject: 初步分析结果\nDate: 2028年10月12日\n\n林先生：\n\n感谢您信任我们团队。\n\n关于您描述的"重复经历同一天"的现象，\n我们已完成初步的数据采集和分析。\n\n需要面谈。请于下周来研究所一趟。\n\n有些事，电话里说不清。\n\n李思\nFutureTech研究所\n\n────────────────────────\n\nFrom: Lin_Js_Backup@darkmail.com\nTo: lisi@research.org\nSubject: Re: 初步分析结果\nDate: 2028年10月13日\n\n李博士：\n\n我下周来。\n\n但我需要提前知道一件事：\n我是不是疯了？\n\n如果只是精神问题，我去看医生就好。\n但如果是真的……\n\n请告诉我实话。\n\n林俊生\n\n────────────────────────\n\nFrom: lisi@research.org\nTo: Lin_Js_Backup@darkmail.com\nSubject: Re: Re: 初步分析结果\nDate: 2028年10月14日\n\n林先生：\n\n您没有疯。\n\n来研究所吧。\n\n李思`,
    fragments: ["frag_email_early_lisi"],
  },
];
