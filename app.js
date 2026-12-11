// =========================================================================
// Lumi 个人财务与日程助理 · 移动端高保真交互原型逻辑
// 完整打通：主对话页 <-> 任务管理 <-> 主动推荐 <-> 个人记忆中心（含连接器）
// =========================================================================

const state = {
  activeTab: 'chat',
  memorySubTab: 'knowledge',
  clientProfileOpen: false,
  highlightedMemoryId: null,
  aboutMemoryOpen: false,
  demoPushesOpen: false,
  researchClarifyOpen: {},
  recordReturnTab: 'chat',
  taskFilter: 'all',
  recFilter: 'all',
  memoryCategory: 'all',
  memorySearch: '',
  globalMemoryEnabled: true,
  activeSessionId: 'sess-main',
  personalCommunications: [
    {
      id: 'comm-personal-demo',
      type: '个人记录',
      clientId: null,
      time: '昨天 21:10',
      duration: '00:18:24',
      consent: false,
      title: '家庭资产配置沟通会',
      summary: '对齐了首付进度和腾讯仓位，结论是临近财报先不加仓。',
      actions: '1. 会后确认腾讯是否暂缓加仓\n2. 下周日再看首付进度',
      notes: '',
      transcript: '会上确认临近财报先不加仓，首付资金继续放在短债。'
    }
  ],
  knowledgeSearch: '',
  knowledgeSearchOpen: false,
  knowledgeFolder: 'invest',
  knowledgeScreen: 'home',
  knowledgeSourceConnected: { notion: true, drive: false, plaud: true },
  knowledgeConnectExpanded: false,
  knowledgePreviewId: null,
  reportPreview: null,
  researchReadingId: null,
  researchThreadStickBottom: false,
  researchThreadKey: null,
  researchParentThread: null,
  researchListNav: null,
  researchPlanMsgId: null,
  knowledgeTopicId: '',
  knowledgeTopicDismissed: [],
  knowledgeCustomSpaces: [],
  knowledgeLinks: { notion: 'notion-invest', drive: '', plaud: 'plaud-work' },
  knowledgeSkipped: { notion: [], drive: [], plaud: [] },
  knowledgeLibrary: [
    {
      id: 'kb-nvda-report',
      folder: '研究',
      name: '云厂商资本开支对照.md',
      kind: 'research',
      status: 'ready',
      source: 'Lemmic 网站知识库',
      updatedAt: '今天 09:20',
      preview: '头部云厂商 2027 年算力资本开支指引上修 14%。维持跌破 120 美元分批加仓，不追高。'
    },
    {
      id: 'kb-house-note',
      folder: '研究',
      name: '2028 购房首付进度说明.pdf',
      kind: 'research',
      status: 'processing',
      source: 'Lemmic 网站知识库',
      updatedAt: '今天 09:05',
      preview: '当前完成 82.2 万 / 120 万。这份文件还在解析，完成前不能被引用。'
    }
  ],
  knowledgePending: [
    {
      id: 'kb-weekly-brief',
      folder: '研究',
      name: '本周家庭资产复盘简报.md',
      kind: 'research',
      status: 'ready',
      source: '研究报告',
      updatedAt: '昨天 20:00',
      preview: '本周收益 +0.84%，买房首付目标达成 68.5%。科技仓位接近上限，建议关注平衡。'
    },
    {
      id: 'kb-zoom-agenda',
      folder: '已授权资料',
      name: '家庭资产配置沟通会 · 会前议题.pdf',
      kind: 'connector',
      connectorId: 'conn-zoom',
      permKey: 'readMeetings',
      status: 'ready',
      source: 'Zoom · 已授权读取会议议程',
      updatedAt: '今天 14:10',
      preview: '议题 1：核对购房首付进度。议题 2：12 月到期的 15 万定存去向。议题 3：腾讯财报前是否暂缓加仓。这是会前议题，不是会后纪要。'
    }
  ],
  settingsReturnTab: 'chat',
  settings: {
    tone: 'warm',
    thinkingSpeed: 'standard',
    notifyTaskConfirm: true,
    notifyEvents: true,
    advisorAuditAlwaysOn: true,
    advisorFeaturesEnabled: false,
    defaultClientId: 'c-chen',
    knowledgeAutoSave: true
  },

  sessions: [
    {
      id: 'sess-main',
      title: '今日管家简报与持仓盯守',
      updatedAt: '刚刚',
      conversationMemory: [],
      messages: []
    },
    {
      id: 'sess-q3-review',
      title: '11月家庭资产复盘与购房首付测算',
      updatedAt: '昨天 20:15',
      unreadCount: 1,
      messages: [
        {
          id: 'm-old-1',
          role: 'user',
          time: '昨天 20:10',
          text: '帮我算一下按现在每月定投 1.5 万的节奏，2028 年上半年买房首付 120 万稳不稳？'
        },
        {
          id: 'm-old-2',
          role: 'assistant',
          time: '昨天 20:12',
          text: '已对齐你的记忆「2028年购房首付 ¥120万」与「R3稳健平衡」。目前已完成 ¥82.2万（68.5%），按年化 4.8% 稳健收益估算，2028 年 3 月预计可达 ¥126.4万，留有约 ¥6.4万安全垫。建议保持债基与短债比例不低于 35%，避免临近购房期遭遇大回撤。'
        }
      ]
    }
  ],

  tasks: [
    {
      id: 't-meeting',
      type: '会议联动提醒',
      title: '今天 15:00 家庭资产配置沟通会',
      status: 'running',
      frequency: '这场会开始前',
      condition: '日历和 Zoom 里这场会快开始时，整理会上要核对的事',
      pausePolicy: '只把清单推到对话，不改你的安排',
      pauseReason: '',
      nextCheck: '今天 15:00 开始',
      progress: null,
      logs: [
        { time: '今天 14:20', level: 'sage', text: '从日历和 Zoom 读到这场会，会前要核对的三件事已推到对话。' }
      ]
    },
    {
      id: 't-tencent',
      type: '持仓跟踪 · 财报盯守',
      title: '腾讯控股(00700) 持仓异动与财报盯守',
      status: 'needs_confirm', // needs_confirm | running | paused | closed
      frequency: '盘中实时监控 · 财报日前 3 天强提醒',
      condition: '单日涨跌幅 ≥ ±4.5%，或发布重大业绩/回购公告',
      pausePolicy: '遇到重大公告或剧烈异动时自动暂停计划并推送确认',
      pauseReason: '腾讯今天盘中跌了 5.2%，财报还有 2 天。我先把你定的「逢跌分批加仓」停住了。建议财报出来之前先不加，我继续盯着。',
      nextCheck: '等待你的确认',
      progress: null,
      logs: [
        { time: '今天 14:22', level: 'alert', text: '触发关键节点暂停：盘中跌幅达 -5.2% 且临近 Q3 财报，已推送确认卡至主对话页。' },
        { time: '今天 11:30', level: 'normal', text: '午盘巡检：价格波动 -2.8%，未触达 -4.5% 预警线，继续监控。' },
        { time: '昨天 18:05', level: 'normal', text: '公告盯守：捕获港交所财报披露日程提醒，已标记为关键观察节点。' },
        { time: '11-26 09:40', level: 'sage', text: '用户通过一句话指令创建任务，系统自动拆解监控规则并启动守护。' }
      ]
    },
    {
      id: 't-repay',
      type: '还款日提醒',
      title: '招行信用卡 & 房贷月供还款守卫',
      status: 'running',
      frequency: '每月 5 日前 3 天起每日余额核验',
      condition: '检测到还款卡活期余额 < 本期应还总额（¥24,800）时立即预警',
      pausePolicy: '临近到期且活期余额不足时暂停静默等待，推送资金调拨确认',
      pauseReason: '',
      nextCheck: '12月5日 09:00 扣款',
      progress: null,
      logs: [
        { time: '今天 09:00', level: 'normal', text: '已核验还款卡余额。账户差额本期先不推送。' },
        { time: '11-05 08:30', level: 'sage', text: '上期还款 ¥23,410 已核验足额扣款成功，自动归档。' }
      ]
    },
    {
      id: 't-nvda-gold',
      type: '价格阈值监控',
      title: '英伟达(NVDA) & 黄金 ETF 价格狙击',
      status: 'running',
      frequency: '交易时段每 5 分钟巡检',
      condition: 'NVDA ≤ $120.00 或 黄金ETF(518880) ≤ ¥5.65 触发条件预警',
      pausePolicy: '触发目标价后推送分批建仓确认卡，不自动下单',
      pauseReason: '',
      nextCheck: '当前 NVDA $126.40 · 黄金 ¥5.82',
      progress: null,
      logs: [
        { time: '今天 14:15', level: 'normal', text: '例行巡检：NVDA 报 $126.40（距目标价 +5.3%），黄金 ETF 报 ¥5.82，未触发预警。' },
        { time: '11-29 22:35', level: 'normal', text: '美股开盘波动巡检：NVDA 最低触及 $122.10，未跌破 $120.00 阈值。' }
      ]
    },
    {
      id: 't-dca',
      type: '定投计划',
      title: '纳斯达克100 + 沪深300 双周定投计划',
      status: 'running',
      frequency: '每月 1 日、15 日 10:00 推送定投提醒',
      condition: '估值分位 > 85% 时建议减半定投，< 30% 时提示加倍',
      pausePolicy: '遇到估值极端高估或余额不足时暂停提醒并请确认',
      pauseReason: '',
      nextCheck: '下次提醒：12月15日 10:00',
      progress: { label: '本年度定投进度（22 / 24 期）', percent: 91.6 },
      logs: [
        { time: '12-01 10:00', level: 'sage', text: '已推送第 22 期定投提醒（纳指 ¥3,000 + 沪深300 ¥2,000），用户已标记完成。' },
        { time: '11-15 10:00', level: 'sage', text: '已推送第 21 期定投提醒，结合估值分位维持标准金额。' }
      ]
    },
    {
      id: 't-review',
      type: '目标追踪 · 定期复盘',
      title: '每周日家庭资产复盘简报 & 买房首付追踪',
      status: 'running',
      frequency: '每周日 20:00 按时推送资产简报',
      condition: '追踪购房首付 ¥120万目标进度、周度盈亏归因与风险敞口',
      pausePolicy: '权益回撤超 -8% 时提前加推临时风控简报',
      pauseReason: '',
      nextCheck: '下次简报：本周日 20:00',
      progress: { label: '购房首付目标 ¥82.2万 / ¥120万', percent: 68.5 },
      logs: [
        { time: '11-29 20:00', level: 'sage', text: '按时推送第 48 期周度资产简报：本周收益 +0.84%，买房首付目标达成 68.5%。' },
        { time: '11-22 20:00', level: 'sage', text: '按时推送第 47 期周度资产简报：提示科技仓位接近上限，建议关注平衡。' }
      ]
    },
    {
      id: 't-rebalance',
      type: '调仓计划追踪',
      title: '2026 Q4 股债再平衡调仓追踪',
      status: 'paused',
      frequency: '每周五收盘核验资产偏离度',
      condition: '权益占比偏离目标 55% 超过 ±5% 时触发分批调仓方案',
      pausePolicy: '每次调仓前暂停推送方案，确认后再记录执行进度',
      pauseReason: '',
      nextCheck: '用户已手动暂停（待下午家庭会议后恢复）',
      progress: { label: '已完成 1 / 3 批调仓', percent: 33 },
      logs: [
        { time: '11-28 16:40', level: 'normal', text: '用户手动暂停任务，备注：等 12 月家庭财务沟通会后再确定剩余两批调仓节奏。' },
        { time: '11-14 15:10', level: 'sage', text: '已完成第 1 批调仓：减持权益 ¥50,000 转入中短债基金。' }
      ]
    }
  ],

  recommendations: [
    {
      id: 'r-meeting',
      category: 'schedule',
      pushKind: 'meeting',
      sources: [
        { type: 'connector', label: '📅 日历日程' },
        { type: 'connector', label: '🎥 Zoom 会议' },
        { type: 'memory', label: '🧠 2028买房首付目标' }
      ],
      title: '下午 3 点的家庭资产配置会，会前要核对的三件事我整理好了。',
      why: '会快开始了。我按你的首付进度和今天腾讯的情况，把会上可以直接谈的三点放在这里。',
      planTitle: '会上可以谈这三件',
      plans: [
        '首付进度现在是 68.5%。会上可以定一下，2027 年起是不是把短债提到 45%。',
        '12 月到期的 15 万定存，定一下放去哪。优先留出两年内用得到的钱。',
        '腾讯财报前先不加仓，单股继续守在 20% 以内。'
      ],
      taskPreset: {
        type: '会议联动提醒',
        title: '家庭财务会议结论落实追踪',
        frequency: '会后次日 10:00 复核待办落实',
        condition: '自动核对本次会议确定的调仓与储蓄调整是否执行',
        pausePolicy: '关键资金调整前暂停推送确认'
      },
      relatedTaskId: 't-meeting',
      converted: false
    },
    {
      id: 'r-calendar-review',
      category: 'schedule',
      pushKind: 'calendar',
      sources: [
        { type: 'connector', label: '📅 日历日程' }
      ],
      title: '本周日晚上 8 点的家庭资产复盘，我看了日历，先把要过的三件事放这儿。',
      why: '这条日程在日历里。到点前我先把要看的数字准备好。',
      planTitle: '复盘时过这三件',
      plans: [
        '首付现在 82.2 万，目标还是 120 万。',
        '看本周收益，再看科技仓是不是还在 30% 以上。',
        '12 月 15 日的定投，我建议先按原来的金额。'
      ],
      taskPreset: null,
      relatedTaskId: 't-review',
      converted: false
    },
    {
      id: 'r-tech-risk',
      category: 'risk',
      sources: [
        { type: 'memory', label: '🧠 R3稳健平衡' },
        { type: 'memory', label: '🧠 回撤红线 -10%' },
        { type: 'normal', label: '📈 持仓结构预警' }
      ],
      title: '科技仓已经到 38% 了，高出你定的 30%。我建议先把大约 6.5 万浮盈分两批挪到短债，把回撤拉回到你能接受的范围。',
      why: '科技涨多了，仓位过了你的上限。买房的钱还在里面，我先给了一套分批挪出去的办法。',
      planTitle: '可以这样挪',
      plans: [
        '分两批做，先挪到同业存单，或者 1 到 3 年国开债。',
        '这样算下来，组合最大回撤大概能从 -12.4% 收到 -8.9%。',
        '英伟达底仓先留着，和你 9 月写的「AI 周期没破就不走」还对得上。'
      ],
      taskPreset: {
        type: '调仓计划追踪',
        title: '科技仓位分批止盈降波动追踪（38% → 30%）',
        frequency: '每周三、五收盘检测科技板块占比',
        condition: '科技仓位仍 > 32% 时推送下一批止盈提醒',
        pausePolicy: '单日大跌 > 3% 时暂停止盈提醒，避免低位卖出'
      },
      relatedTaskId: 't-rebalance',
      converted: false
    },
    {
      id: 'r-deposit',
      category: 'goal',
      sources: [
        { type: 'memory', label: '🧠 资金周期 2-3年' },
        { type: 'memory', label: '🧠 拒绝复杂衍生品' }
      ],
      title: '12 月有 15 万定存要到期，还有大约 10 天。我按你买房要用这笔钱，把锁太久、波动太大的去掉了，留了三套可以比的接法。',
      why: '钱快到账了。我按两年内要能拿出来用，帮你留了三套。',
      planTitle: '三套接法',
      plans: [
        '稳一点：70% 短债，30% 银行现金理财，大概一年 3% 到 3.5%。',
        '我更倾向这套：50% 中短债，30% 红利低波，20% 货币基金。买房要用的时候取得出来。',
        '最保守：再存两年大额存单。几乎不波动，但提前取会损失利息。'
      ],
      taskPreset: {
        type: '到期与现金流追踪',
        title: '¥15万定期存款到期资金衔接提醒',
        frequency: '到期前 3 天每日提醒',
        condition: '12月12日到账后核验是否完成稳健转入',
        pausePolicy: '到账当日推送最终配比确认卡'
      },
      converted: false
    },
    {
      id: 'r-ai-note',
      category: 'interest',
      sources: [
        { type: 'normal', label: '✨ 兴趣领域：AI半导体' },
        { type: 'memory', label: '🧠 持仓逻辑复核' }
      ],
      title: '你 9 月买英伟达时写过，只要北美云厂商还在加大 AI 开支就拿着。我看了最新季报，开支指引上修了 14%，这条逻辑还在。',
      why: '我拿你当时写的持有条件，对了一遍最新季报。',
      planTitle: '对照下来是这样',
      plans: [
        '云厂商把 2027 年算力开支指引上调了 14%，需求还在。',
        '毛利率因为新品爬坡降了大约 1.2%，财报前后波动可能会大一点。',
        '跌破 120 美元再分批加的规矩先不动，现在先别追。'
      ],
      taskPreset: null,
      relatedTaskId: 't-nvda-gold',
      noteContent: '【逻辑复核 2026-12】北美云厂商 AI 资本开支上修 14%，英伟达长期逻辑继续兑现，维持 $120 以下分批加仓纪律。',
      converted: false
    }
  ],

  researchSessions: [
    {
      id: 'rs-bond',
      researchId: 'rch-bond',
      runIndex: 1,
      status: 'needs_clarification',
      subject: '这笔浮盈放同业存单，还是 1 到 3 年国开债',
      clarification: bondClarificationCard(),
      updatedAt: '今天 10:20'
    },
    {
      id: 'rs-pension',
      researchId: 'rch-pension',
      runIndex: 1,
      status: 'needs_confirm',
      subject: '养老金每年 1.2 万，要不要配一点权益',
      detail: '研究计划收好了。只看你已经在缴的账户，不新开产品，权益不超过两成。',
      plans: [
        '范围只包括你现在的养老金账户。',
        '权益比例我先按不超过两成来写。',
        '不新开产品，也不拿这笔钱去碰期权。'
      ],
      runningLine: '养老金这笔我按你确认的范围开始查了，写好了再告诉你。',
      updatedAt: '昨天 18:40'
    },
    {
      id: 'rs-edu',
      researchId: 'rch-edu',
      runIndex: 1,
      status: 'done',
      subject: '子女教育金这十五年，沪深300和中证红利哪个更稳',
      questionText: '给孩子准备十五年后的教育金，沪深300和中证红利哪个更稳？',
      clarification: {
        questions: [{ id: 'target', title: '这笔钱到期要用多少？' }, { id: 'priority', title: '更看重收益，还是到期能用上钱？' }],
        answers: { target: { label: '目标是 60 万元。' }, priority: { label: '到期要交学费，控制回撤优先。' } }
      },
      confirmedPlan: { objective: '比较两种指数用于十五年教育金的适配度。', scope: ['沪深300和中证红利，不扩展到其他资产。'], steps: ['对照长期收益和最大回撤。', '结合用款时间，给出配置取舍。'] },
      updatedAt: '11-28',
      thinkingDuration: '1m 42s',
      summary: '更稳的是红利，教育金这笔以红利为主。',
      detail: '更稳的是红利。回撤小一截，长期少赚一截。教育金这笔我建议以红利为主。',
      resultParagraphs: [
        '在这份十五年期教育金的示例测算里，中证红利的回撤小于沪深300，但长期收益也略低。两者的取舍，取决于用钱时能否承受净值下跌。',
        '如果届时必须支付学费，重点是保住到期要用的钱，而不只是比较平均收益。下方研究报告展开比较过程，演示版则按「目标、比较、结论」概括要点。'
      ],
      reportFiles: [
        { name: '教育金十五年：沪深300与中证红利比较.html', kind: '报告' },
        { name: '教育金十五年：配置要点（演示版）.html', kind: '演示文稿' }
      ],
      sections: [
        { label: '结论', text: '更稳的是中证红利。教育金要的是十五年里少挨大回撤，不是每年多赚一个点。' },
        { label: '回撤', text: '用过去十五年的年度数据比，红利的最大回撤大约少 6 个点。沪深300在差的年份跌得更深。教育金如果正好用在那些年，补上缺口会更难。' },
        { label: '收益', text: '十五年算下来，沪深300一年大约多 1 个点。多出来的这一点，换不回那 6 个点的回撤。红利少赚的部分，主要少在暴涨的年份。' },
        { label: '和你的目标', text: '教育金目标是 60 万。这笔钱期限长，用途是定死的。稳比多赚这一点更要紧，所以建议以红利为主，沪深300只留一小部分，用来接着参加上涨。' }
      ],
      plans: [
        '红利的最大回撤大约少 6 个点。',
        '十五年算下来，沪深300一年大约多 1 个点。',
        '你的教育金目标是 60 万，稳比多赚这一点更要紧。'
      ]
    }
  ],

  memories: [
    {
      id: 'mem-1',
      category: 'risk',
      title: '风险等级与回撤红线',
      content: '风险偏好为 R3 稳健成长型；单季度组合最大可接受回撤为 -10%，坚决拒绝高杠杆、期权衍生品与题材小盘股。',
      source: '初始画像 · 已验证',
      refs: 12,
      updatedAt: '2026-11-28',
      enabled: true
    },
    {
      id: 'mem-2',
      category: 'risk',
      title: '核心投资风格偏好',
      content: '采用「核心宽基 + 红利收息 + 卫星科技」结构，偏好低费率 ETF 与透明公募基金，单只个股仓位不超过总资产 20%。',
      source: '对话自动提炼',
      refs: 9,
      updatedAt: '2026-11-24',
      enabled: true
    },
    {
      id: 'mem-3',
      category: 'capital',
      title: '资金用途与 3 年流动性约束',
      content: '约 60% 家庭可投资资金需在 2028 年上半年用于置换购房首付，该部分资金对本金安全与到期流动性要求极高。',
      source: '对话自动提炼',
      refs: 15,
      updatedAt: '2026-11-29',
      enabled: true
    },
    {
      id: 'mem-4',
      category: 'capital',
      title: '月度现金流与定投预算',
      content: '家庭月均结余约 ¥18,000，其中 ¥10,000 用于双周定投，¥5,000 沉淀至买房专户短债，其余作为应急流动备用金。',
      source: '手动添加',
      refs: 6,
      updatedAt: '2026-11-12',
      enabled: true
    },
    {
      id: 'mem-5',
      category: 'goal',
      title: '长期财务目标（买房 / 教育金 / 养老）',
      content: '① 2028 年买房首付 ¥120万（当前完成 68.5%）；② 子女教育金 15 年定投目标 ¥60万；③ 个人养老金账户每年顶格缴存 ¥12,000 享税优。',
      source: '手动添加',
      refs: 11,
      updatedAt: '2026-11-30',
      enabled: true
    },
    {
      id: 'mem-6',
      category: 'holding',
      title: '持仓逻辑 · 英伟达 & 中证红利',
      content: '英伟达：看好 3-5 年 AI 算力基础设施周期，跌破 $120 分批加仓；中证红利：作为家庭底仓稳定收息，用于对冲科技波动。',
      source: '对话自动提炼',
      refs: 8,
      updatedAt: '2026-11-20',
      enabled: true
    },
    {
      id: 'mem-7',
      category: 'holding',
      title: '盈亏复盘笔记 · 戒除情绪追高',
      content: '2026 年 8 月在新能源单周暴涨 16% 后情绪追买，导致后续回撤 -14%。约定以后单周涨幅超 12% 绝不追仓，只按计划分批执行。',
      source: '盈亏笔记',
      refs: 5,
      updatedAt: '2026-09-04',
      enabled: true
    },
    {
      id: 'mem-8',
      category: 'decision',
      title: '过往决策 · 拒绝高费率私募并提升债基比例',
      content: '2026-11-18 经对比后放弃管理费 2% 的封闭期私募产品，改为低费率宽基 ETF；2026-10-12 决定将稳健债基比例从 25% 提至 35%。',
      source: '决策同步',
      refs: 4,
      updatedAt: '2026-11-18',
      enabled: true
    }
  ],

  connectors: [
    {
      id: 'conn-calendar',
      name: 'Google 日历',
      icon: '<span class="connector-logo-mark" style="background:#1a73e8;color:#fff">G</span>',
      connected: true,
      desc: '读取财务沟通日程、还款与存款到期日，支持将任务提醒双向同步至日历。',
      summary: '已同步本周 6 条日程 · 识别到「今天 15:00 家庭资产配置沟通会」与「12/05 房贷扣款日」',
      lastSync: '2 分钟前同步',
      perms: [
        { key: 'readEvents', label: '读取日程事件用于主动预判', enabled: true },
        { key: 'writeReminders', label: '允许将关键任务写入日历提醒', enabled: true }
      ]
    },
    {
      id: 'conn-zoom',
      name: 'Zoom',
      icon: '<span class="connector-logo-mark" style="background:#2d8cff;color:#fff">Z</span>',
      connected: true,
      desc: '关联家庭财务会、投顾沟通与线上路演，会前自动准备资料，会后提炼关键决策。',
      summary: '已关联 2 场近期会议 · 即将开始：15:00《家庭资产配置沟通会》',
      lastSync: '5 分钟前同步',
      perms: [
        { key: 'readMeetings', label: '读取即将开始的会议议程', enabled: true },
        { key: 'extractMemo', label: '会后自动提炼决策草案至记忆', enabled: false }
      ]
    },
    {
      id: 'conn-broker',
      name: 'Interactive Brokers',
      icon: '<span class="connector-logo-mark" style="background:#d92128;color:#fff">IB</span>',
      connected: true,
      desc: '只读同步持仓比例与账户余额，支撑异动盯守与还款余额预警，不能交易。',
      summary: '已连接 2 个证券账户 + 1 张还款储蓄卡 · 实时只读保护',
      lastSync: '刚刚同步',
      perms: [
        { key: 'readHoldings', label: '读取持仓集中度与涨跌异动', enabled: true },
        { key: 'readBalance', label: '还款日前校验活期余额是否充足', enabled: true }
      ]
    },
    {
      id: 'conn-mail',
      name: 'Gmail',
      icon: '<span class="connector-logo-mark" style="background:#ea4335;color:#fff">M</span>',
      connected: false,
      desc: '授权后可自动识别信用卡电子账单、券商交割单与订阅研报，减少手动录入。',
      summary: '未开启授权 · 开启后仅扫描发件人为银行/券商的账单邮件',
      lastSync: '尚未同步',
      perms: [
        { key: 'readBills', label: '自动解析信用卡与还款账单', enabled: true },
        { key: 'readResearch', label: '汇总订阅研报用于主动推荐', enabled: true }
      ]
    },
    {
      id: 'conn-plaid',
      name: 'Plaid',
      icon: '<img src="assets/plaid-logo.svg" alt="" />',
      connected: false,
      desc: '只读连接证券与银行账户，用于持仓异动和还款提醒。不能交易。',
      summary: '未开启授权 · 开启后只读同步账户与持仓',
      lastSync: '尚未同步',
      perms: [
        { key: 'readHoldings', label: '读取持仓集中度与涨跌异动', enabled: true },
        { key: 'readBalance', label: '还款日前校验活期余额是否充足', enabled: true }
      ]
    },
    {
      id: 'conn-notion',
      name: 'Notion',
      icon: '<img src="assets/notion-logo.svg" alt="" />',
      connected: false,
      desc: '双向同步你的周度复盘简报与盈亏复盘笔记，打造长期可检索的个人投资档案。',
      summary: '未开启授权 · 支持单向备份或双向记忆同步',
      lastSync: '尚未同步',
      perms: [
        { key: 'syncNotes', label: '同步盈亏笔记与资产复盘周报', enabled: true }
      ]
    }
  ]
};

const CATEGORY_LABELS = {
  risk: '风险与风格',
  capital: '资金与周期',
  goal: '长期目标',
  schedule: '日程与习惯',
  holding: '持仓与笔记',
  decision: '过往决策',
  choice: '选择'
};

const STATUS_LABELS = {
  needs_confirm: '待确认 · 已暂停',
  running: '后台运行中',
  paused: '已暂停',
  closed: '已关闭'
};

// =========================================================================
// 工具函数
// =========================================================================
function nowTimeStr() {
  const d = new Date();
  return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
}

// 仅供内置界面图标调用；图形定义在同文档的 SVG symbol 中。
function uiIcon(name, extraClass = '') {
  return `<svg class="ui-icon ${extraClass}" aria-hidden="true" focusable="false"><use href="#li-${name}"/></svg>`;
}

function dayGreeting() {
  const hour = new Date().getHours();
  if (hour < 11) return '早上好';
  if (hour < 14) return '中午好';
  if (hour < 18) return '下午好';
  return '晚上好';
}

function savedGreetingName() {
  if (greetingNameMemory) return greetingNameMemory;
  try {
    return (localStorage.getItem(GREETING_NAME_KEY) || '').trim();
  } catch (_) {
    return '';
  }
}

function greetingSkipped() {
  if (greetingSkippedMemory) return true;
  try {
    return localStorage.getItem(GREETING_SKIPPED_KEY) === '1';
  } catch (_) {
    return false;
  }
}

function needsGreetingName() {
  return !savedGreetingName() && !greetingSkipped();
}

function setGreetingSkipped(on) {
  greetingSkippedMemory = !!on;
  try {
    if (on) localStorage.setItem(GREETING_SKIPPED_KEY, '1');
    else localStorage.removeItem(GREETING_SKIPPED_KEY);
  } catch (_) {
    // 本地文件写不进去时，这次会话仍记住跳过。
  }
}

function applySavedGreetingName() {
  const name = savedGreetingName();
  if (!name) return;
  const self = state.clients.find(c => c.id === 'self');
  if (self) self.greetingName = name;
  const session = state.sessions.find(item => item.id === 'sess-main');
  if (session && !session.clientId) writeConversationMemory(session, 'preferred_name', `希望被称呼为${name}`);
}

function conversationMemoryList(session) {
  if (!session) return [];
  if (!Array.isArray(session.conversationMemory)) session.conversationMemory = [];
  return session.conversationMemory;
}

function writeConversationMemory(session, key, text) {
  if (!session || !key || !text) return;
  const list = conversationMemoryList(session);
  const item = { key, text: String(text).trim(), updatedAt: nowTimeStr() };
  const index = list.findIndex(entry => entry.key === key);
  if (index >= 0) list[index] = item;
  else list.push(item);
}

function acceptGreetingName(raw) {
  const name = String(raw || '').trim().replace(/\s+/g, '');
  if (!name) {
    showToast('先填一下称呼');
    return;
  }
  if (name.length > 12) {
    showToast('称呼短一点就好');
    return;
  }
  greetingNameMemory = name;
  setGreetingSkipped(false);
  try {
    localStorage.setItem(GREETING_NAME_KEY, name);
  } catch (_) {
    // 本地文件环境写不进去时，这次仍先用这个称呼。
  }
  const self = state.clients.find(c => c.id === 'self');
  if (self) self.greetingName = name;
  const input = document.getElementById('chatInput');
  if (input) input.placeholder = COMPOSER_PLACEHOLDER;
  const session = getActiveSession();
  if (isPersonalSession()) {
    sealOnboardingMessages(session, name);
    writeConversationMemory(session, 'preferred_name', `希望被称呼为${name}`);
  }
  showToast(`好，以后我就叫你${name}`);
  renderAll();
  requestAnimationFrame(() => {
    const scroller = document.getElementById('chatScroll');
    if (scroller) scroller.scrollTop = 0;
  });
}

function skipGreetingName() {
  setGreetingSkipped(true);
  const input = document.getElementById('chatInput');
  if (input) input.placeholder = COMPOSER_PLACEHOLDER;
  showToast('好，之后你想怎么叫再说');
  renderAll();
  requestAnimationFrame(() => {
    const scroller = document.getElementById('chatScroll');
    if (scroller) scroller.scrollTop = 0;
  });
}

function greetingLooksLikeChat(text) {
  return text.length > 12 || /[？?]|帮我|创建|分析|如果|怎么|多少/.test(text);
}

function clearGreetingName() {
  greetingNameMemory = '';
  setGreetingSkipped(false);
  try {
    localStorage.removeItem(GREETING_NAME_KEY);
  } catch (_) {
    // 清不掉时，这次重新打开欢迎页仍会再问一次。
  }
  const self = state.clients.find(c => c.id === 'self');
  if (self) self.greetingName = '';
  const main = state.sessions.find(s => s.id === 'sess-main');
  if (main) {
    main.messages = (main.messages || []).filter(
      m => !m.onboardingPrompt && !String(m.id || '').startsWith('onboard-')
    );
    delete main.onboardingSealed;
  }
}

function isMainPersonalSession(session) {
  return session && !session.clientId && session.id === 'sess-main';
}

function sealOnboardingMessages(session, name) {
  if (!isMainPersonalSession(session) || session.onboardingSealed) return;
  session.messages = (session.messages || []).filter(m => !m.onboardingPrompt);
  const time = nowTimeStr();
  session.messages.unshift(
    { id: 'onboard-a1', role: 'assistant', time, text: '你好，我是 Lumi。' },
    { id: 'onboard-u1', role: 'user', time, text: name },
    { id: 'onboard-a2', role: 'assistant', time, text: `好，以后我就叫你${name}。` }
  );
  session.onboardingSealed = true;
}

function ensureOnboardingHistory(session) {
  if (!isMainPersonalSession(session) || !savedGreetingName()) return;
  if (session.onboardingSealed || session.messages.some(m => m.id === 'onboard-a1')) {
    session.onboardingSealed = true;
    return;
  }
  sealOnboardingMessages(session, savedGreetingName());
}

function connectorPromptDone() {
  if (connectorPromptMemory === 'done') return true;
  if (CONNECT_OFFER.every(item => state.connectors.find(c => c.id === item.id)?.connected)) return true;
  try {
    return localStorage.getItem(CONNECTOR_PROMPT_KEY) === 'done';
  } catch (_) {
    return false;
  }
}

function finishConnectorPrompt() {
  connectorPromptMemory = 'done';
  try {
    localStorage.setItem(CONNECTOR_PROMPT_KEY, 'done');
  } catch (_) {
    // 写不进去时，这次先进入今天的内容。
  }
  renderAll();
}

function clearConnectorPrompt() {
  connectorPromptMemory = '';
  try {
    localStorage.removeItem(CONNECTOR_PROMPT_KEY);
  } catch (_) {
    // 清不掉时，重新开始仍会再提示一次。
  }
}

function savedLoginEmail() {
  if (loginMemory) return loginMemory;
  try {
    return (localStorage.getItem(LOGIN_KEY) || '').trim();
  } catch (_) {
    return '';
  }
}

function completeLogin(email) {
  loginMemory = email;
  try {
    localStorage.setItem(LOGIN_KEY, email);
  } catch (_) {
    // 写不进去时，这次仍先进入。
  }
  document.getElementById('loginGate')?.classList.add('hidden');
  const welcomeHidden = document.getElementById('welcomeGate')?.classList.contains('hidden');
  if (welcomeHidden && needsGreetingName()) {
    document.getElementById('greetingNameInput')?.focus();
  }
}

function clearLogin() {
  loginMemory = '';
  try {
    localStorage.removeItem(LOGIN_KEY);
  } catch (_) {
    // 清不掉时，重新开始仍会再显示登录页。
  }
  const email = document.getElementById('loginEmail');
  const password = document.getElementById('loginPassword');
  const code = document.getElementById('loginCode');
  const error = document.getElementById('loginError');
  if (email) email.value = '';
  if (password) password.value = '';
  if (code) code.value = '';
  if (error) {
    error.textContent = '';
    error.classList.add('hidden');
  }
  stopLoginCodeTimer();
  setLoginMode('code');
  document.getElementById('loginGate')?.classList.remove('hidden');
  showLoginMethods();
}

// =========================================================================
// 机构 / 投顾 / 合规场景：多档案切换、记忆变更历史、合规留痕
// =========================================================================
const AUDIT_GROUPS = {
  memory: ['新增', '修改', '删除', '暂停对齐', '恢复对齐', '复评'],
  decision: ['决策', '任务确认'],
  comm: ['沟通'],
  auth: ['授权']
};

const AUDIT_GROUP_LABELS = { memory: '档案变更', decision: '决策与确认', comm: '沟通纪要', auth: '数据授权' };

function auditGroupOf(type) {
  return Object.keys(AUDIT_GROUPS).find(g => AUDIT_GROUPS[g].includes(type)) || 'memory';
}

function mkMemory(id, category, title, content, source, refs, updatedAt, history) {
  return { id, category, title, content, source, refs, updatedAt, enabled: true, history: history || [] };
}

function initClients() {
  // 个人档案：沿用原有记忆，补充示例变更历史
  const selfMems = state.memories;
  selfMems[0].history = [
    {
      time: '2026-11-28 10:20',
      action: '修改',
      operator: '我本人',
      before: '单季度组合最大可接受回撤为 -12%',
      after: '单季度组合最大可接受回撤为 -10%'
    }
  ];
  selfMems[2].history = [
    {
      time: '2026-11-29 21:05',
      action: '修改',
      operator: '我本人',
      before: '约 50% 家庭可投资资金需在 2028 年上半年用于购房首付',
      after: '约 60% 家庭可投资资金需在 2028 年上半年用于购房首付'
    }
  ];

  const selfClient = {
    id: 'self',
    name: '我本人',
    greetingName: '林先生',
    avatar: '我',
    mode: 'personal',
    desc: '个人助理模式 · 记忆仅用于你自己的分析与推荐',
    operator: '我本人',
    assessmentWarn: false,
    memories: selfMems,
    audit: [
      { id: 'au-s1', time: '11-29 21:05', type: '修改', title: '更新资金用途与期限', detail: '购房首付资金占比由 50% 上调至 60%', operator: '我本人', basis: '依据：购房计划提前至 2028 年上半年' },
      { id: 'au-s2', time: '11-28 10:20', type: '修改', title: '收紧风险红线', detail: '单季度最大可接受回撤由 -12% 调整为 -10%', operator: '我本人', basis: '依据：Q3 回撤复盘' },
      { id: 'au-s3', time: '11-18 20:30', type: '决策', title: '放弃高费率私募，改配低费率宽基 ETF', detail: '管理费 2% 的封闭期私募产品被否决', operator: '我本人', basis: '依据：费率对比与流动性约束' }
    ]
  };

  const chenClient = {
    id: 'c-chen',
    name: '陈女士',
    avatar: '陈',
    mode: 'advisor',
    desc: '客户 · 58 岁 · 退休规划 · 稳健保守型 R2',
    operator: '顾问 林先生',
    assessmentWarn: true,
    memories: [
      mkMemory('cm-1', 'risk', '风险等级 R2 保守型', '风险测评结果为 R2；可接受最大回撤 -5%；权益类资产占比不超过 20%；拒绝杠杆、结构性产品与单一个股。', '风险测评录入', 7, '2026-09-18', [
        { time: '2026-09-18 14:10', action: '新增', operator: '顾问 林先生', before: '', after: '风险测评结果为 R2，最大回撤 -5%' }
      ]),
      mkMemory('cm-2', 'capital', '资金用途与期限', '约 ¥180万 作为 2029 年退休后的生活保障金；要求 3 年内可随时变现；本金安全优先于收益。', '面谈纪要同步', 6, '2026-11-20', [
        { time: '2026-11-20 16:30', action: '修改', operator: '顾问 林先生', before: '约 ¥150万 作为退休保障金', after: '约 ¥180万 作为退休保障金，要求 3 年内可随时变现' }
      ]),
      mkMemory('cm-3', 'goal', '长期目标：退休现金流与医疗储备', '退休后每月稳定现金流 ¥1.0万（待确认上调至 ¥1.2万）；另需预留 ¥30万 医疗储备金。', '沟通纪要同步', 5, '2026-12-01', [
        { time: '2026-12-01 15:20', action: '修改', operator: '顾问 林先生', before: '每月稳定现金流 ¥0.8万', after: '每月稳定现金流 ¥1.0万（待确认上调至 ¥1.2万）' }
      ]),
      mkMemory('cm-4', 'decision', '决策记录 · 到期大额存单转入国债 + 短债基金', '2026-10-12 将 ¥40万 到期大额存单转入 1-3 年国债与短债基金，依据：期限匹配退休前流动性、风险测评 R2。', '决策同步', 3, '2026-10-12', [
        { time: '2026-10-12 11:00', action: '新增', operator: '顾问 林先生', before: '', after: '到期大额存单转入国债与短债基金' }
      ])
    ],
    audit: [
      { id: 'au-c1', time: '12-01 15:20', type: '沟通', title: '电话沟通：确认退休现金流需求上调', detail: '客户希望退休后月度现金流由 ¥1.0万 提高至 ¥1.2万，需在下次面谈前提供测算。', operator: '顾问 林先生', basis: '渠道：电话 · 时长 18 分钟', communicationId: 'comm-chen-1' },
      { id: 'au-c2', time: '12-01 15:20', type: '修改', title: '更新长期目标：退休现金流', detail: '月度现金流由 ¥0.8万 调整为 ¥1.0万（待确认 ¥1.2万）', operator: '顾问 林先生', basis: '来自 12-01 电话沟通纪要' },
      { id: 'au-c3', time: '11-20 16:30', type: '修改', title: '更新资金用途与期限', detail: '退休保障金由 ¥150万 调整为 ¥180万，并新增 3 年内可变现要求', operator: '顾问 林先生', basis: '来自 11-20 面谈纪要' },
      { id: 'au-c4', time: '10-12 11:00', type: '决策', title: '到期大额存单转入国债与短债基金', detail: '¥40万 转入 1-3 年国债与短债基金', operator: '顾问 林先生', basis: '依据：期限匹配、风险测评 R2' }
    ],
    communications: [
      {
        id: 'comm-chen-1',
        type: '电话',
        clientId: 'c-chen',
        time: '12-01 15:20',
        duration: '18 分钟',
        consent: true,
        transcript: '客户表示退休后的月度现金流需求希望由 ¥1.0 万提高至 ¥1.2 万，并希望在下次面谈前收到包含现金流测算与风险提示的方案。',
        summary: '确认退休现金流需求上调至每月 ¥1.2 万。',
        actions: '1. 准备退休现金流测算方案\n2. 在下次面谈前确认风险提示内容'
      }
    ]
  };

  const zhouClient = {
    id: 'c-zhou',
    name: '周先生',
    avatar: '周',
    mode: 'advisor',
    desc: '客户 · 38 岁 · 子女教育金 · 成长型 R4',
    operator: '顾问 林先生',
    assessmentWarn: false,
    memories: [
      mkMemory('zm-1', 'risk', '风险等级 R4 成长型', '风险测评结果为 R4；可接受最大回撤 -18%；可配置权益类资产至 70%；不接受场外衍生品。', '风险测评录入', 5, '2026-08-05', [
        { time: '2026-08-05 10:00', action: '新增', operator: '顾问 林先生', before: '', after: '风险测评结果为 R4，最大回撤 -18%' }
      ]),
      mkMemory('zm-2', 'capital', '资金用途与期限', '每月结余约 ¥2.5万 用于教育金与成长型资产定投；教育金需在 15 年内逐步积累。', '面谈纪要同步', 4, '2026-10-30', []),
      mkMemory('zm-3', 'goal', '长期目标：子女教育金', '15 年累计教育金目标 ¥150万，含海外留学备选方案；第 10 年起逐步降低权益比例。', '手动添加', 4, '2026-10-30', []),
      mkMemory('zm-4', 'holding', '持仓逻辑 · 宽基 + 行业成长', '核心仓位为沪深300 与纳指100 宽基指数；卫星仓位配置半导体与新能源，单一行业不超过总资产 15%。', '对话自动提炼', 3, '2026-11-12', [])
    ],
    audit: [
      { id: 'au-z1', time: '10-30 17:40', type: '沟通', title: '视频会议：确认教育金目标与留学备选', detail: '客户希望增加海外留学备选方案，需要补充汇率风险提示。', operator: '顾问 林先生', basis: '渠道：Zoom · 时长 42 分钟', communicationId: 'comm-zhou-1' },
      { id: 'au-z2', time: '10-30 17:40', type: '新增', title: '新增长期目标：子女教育金', detail: '15 年累计教育金目标 ¥150万', operator: '顾问 林先生', basis: '来自 10-30 视频会议纪要' },
      { id: 'au-z3', time: '08-05 10:00', type: '新增', title: '录入风险测评结果 R4', detail: '成长型，最大回撤 -18%', operator: '顾问 林先生', basis: '依据：风险测评问卷' }
    ],
    communications: [
      {
        id: 'comm-zhou-1',
        type: 'Zoom 会议',
        clientId: 'c-zhou',
        time: '10-30 17:40',
        duration: '42 分钟',
        consent: true,
        transcript: '客户确认以 15 年累计教育金目标 ¥150 万为基础规划，并希望增加海外留学的备选方案；后续方案需要补充汇率风险提示。',
        summary: '确认教育金目标，并加入海外留学备选方案。',
        actions: '1. 补充海外留学费用测算\n2. 增加汇率风险提示'
      }
    ]
  };

  state.clients = [selfClient, chenClient, zhouClient];
  state.activeClientId = 'self';
  state.audit = selfClient.audit;
  state.auditFilter = 'all';
  captureDemoSnapshot();
}

let DEMO_SNAPSHOT = null;
const WELCOME_STORAGE_KEY = 'lumi-welcome-consent-v2';
const GREETING_NAME_KEY = 'lumi-greeting-name-v1';
const GREETING_SKIPPED_KEY = 'lumi-greeting-skipped-v1';
const COMPOSER_PLACEHOLDER = '发消息...';
const NAME_PLACEHOLDER = '告诉我怎么称呼你';
const CONNECTOR_PROMPT_KEY = 'lumi-connector-prompt-v1';
const LOGIN_KEY = 'lumi-login-v1';
const SHARE_ACCESS_KEY = 'lumi-share-access-v1';
const SHARE_ACCESS_CODE = '0000';
let greetingNameMemory = '';
let greetingSkippedMemory = false;
let connectorPromptMemory = '';
let loginMemory = '';

function getDefaultSettings() {
  return {
    tone: 'warm',
    thinkingSpeed: 'standard',
    notifyTaskConfirm: true,
    notifyEvents: true,
    advisorAuditAlwaysOn: true,
    advisorFeaturesEnabled: false,
    defaultClientId: 'c-chen',
    knowledgeAutoSave: true
  };
}

function captureDemoSnapshot() {
  saveActiveClient();
  const snap = JSON.parse(
    JSON.stringify({
      sessions: state.sessions,
      tasks: state.tasks,
      recommendations: state.recommendations,
      researchSessions: state.researchSessions,
      connectors: state.connectors,
      clients: state.clients,
      personalCommunications: state.personalCommunications,
      knowledgeLibrary: state.knowledgeLibrary,
      knowledgePending: state.knowledgePending,
      knowledgeCustomSpaces: state.knowledgeCustomSpaces || [],
      activeClientId: 'self',
      activeSessionId: 'sess-main',
      memorySubTab: 'knowledge',
      taskFilter: 'all',
      recFilter: 'all',
      memoryCategory: 'all',
      memorySearch: '',
      globalMemoryEnabled: true,
      auditFilter: 'all'
    })
  );
  const self = snap.clients.find(c => c.id === 'self');
  if (self) {
    snap.memories = self.memories;
    snap.audit = self.audit;
  }
  DEMO_SNAPSHOT = snap;
}

function restoreDemoSnapshot() {
  if (!DEMO_SNAPSHOT) {
    initClients();
    state.settings = getDefaultSettings();
    return;
  }
  const snap = JSON.parse(JSON.stringify(DEMO_SNAPSHOT));
  state.sessions = snap.sessions;
  state.tasks = snap.tasks;
  state.recommendations = snap.recommendations;
  state.researchSessions = snap.researchSessions || [];
  migrateResearchRuns(state.researchSessions);
  state.connectors = snap.connectors;
  state.clients = snap.clients;
  state.personalCommunications = snap.personalCommunications || [];
  state.knowledgeLibrary = snap.knowledgeLibrary || [];
  state.knowledgePending = snap.knowledgePending || [];
  state.knowledgeCustomSpaces = snap.knowledgeCustomSpaces || [];
  state.knowledgeSearch = '';
  state.knowledgeSearchOpen = false;
  state.knowledgeFolder = 'invest';
  state.knowledgeScreen = 'home';
  state.knowledgePreviewId = null;
  state.reportPreview = null;
  state.researchReadingId = null;
  state.researchPlanMsgId = null;
  state.researchThreadKey = null;
  state.researchParentThread = null;
  state.researchListNav = null;
  state.knowledgeConnectExpanded = false;
  state.knowledgeSourceConnected = { notion: true, drive: false, plaud: true };
  state.knowledgeTopicId = '';
  state.knowledgeTopicDismissed = [];
  state.knowledgeLinks = { notion: 'notion-invest', drive: '', plaud: 'plaud-work' };
  state.knowledgeSkipped = { notion: [], drive: [], plaud: [] };
  state.activeClientId = 'self';
  state.memories = snap.memories;
  state.audit = snap.audit;
  state.activeSessionId = snap.activeSessionId;
  state.memorySubTab = 'knowledge';
  state.taskFilter = 'all';
  state.recFilter = 'all';
  state.memoryCategory = 'all';
  state.memorySearch = '';
  state.globalMemoryEnabled = true;
  state.auditFilter = 'all';
  state.settings = getDefaultSettings();
  const searchInput = document.getElementById('memorySearchInput');
  if (searchInput) searchInput.value = '';
}

function restartDemo() {
  restoreDemoSnapshot();
  state.activeTab = 'chat';
  state.clientProfileOpen = false;
  state.highlightedMemoryId = null;
  state.recordReturnTab = 'chat';
  state.settingsReturnTab = 'chat';
  try {
    localStorage.removeItem(WELCOME_STORAGE_KEY);
  } catch (_) {
    // 本地文件环境无法写存储时，本次仍直接打开欢迎页。
  }
  clearGreetingName();
  clearConnectorPrompt();
  state.demoPushesOpen = false;
  state.researchClarifyOpen = {};
  clearLogin();
  document.getElementById('welcomeGate')?.classList.remove('hidden');
  document.getElementById('phoneFrame')?.classList.remove('record-detail-open');
  closeSheet();
  switchTab('chat');
}

function getThinkingDelayMs() {
  const map = { fast: 420, standard: 900, careful: 1500 };
  return map[state.settings.thinkingSpeed] || 900;
}

function shouldAutoAudit(type) {
  if (type === '沟通') return true;
  const client = getActiveClient();
  if (client.mode === 'advisor' && state.settings.advisorAuditAlwaysOn === false) return false;
  return true;
}

function getActiveClient() {
  return state.clients.find(c => c.id === state.activeClientId) || state.clients[0];
}

function saveActiveClient() {
  const c = getActiveClient();
  c.memories = state.memories;
  c.audit = state.audit;
}

function switchClient(clientId) {
  const target = state.clients.find(c => c.id === clientId);
  if (!target) return;
  state.recentClientIds = [clientId, ...(state.recentClientIds || []).filter(id => id !== clientId)].slice(0, 10);
  saveActiveClient();
  state.activeClientId = clientId;
  state.memories = target.memories;
  state.audit = target.audit;
  state.memoryCategory = 'all';
  state.memorySearch = '';
  state.auditFilter = 'all';
  const searchInput = document.getElementById('memorySearchInput');
  if (searchInput) searchInput.value = '';
  document.querySelectorAll('#memoryFilterTabs .filter-chip').forEach(b => {
    b.classList.toggle('active', b.dataset.memCat === 'all');
  });
  document.querySelectorAll('#auditFilterTabs .filter-chip').forEach(b => {
    b.classList.toggle('active', b.dataset.auditFilter === 'all');
  });
}

function logAudit(type, title, detail, basis) {
  if (!shouldAutoAudit(type)) return;
  state.audit.unshift({
    id: `au-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    time: `今天 ${nowTimeStr()}`,
    type,
    title,
    detail: detail || '',
    operator: getActiveClient().operator,
    basis: basis || ''
  });
}

// 任务默认归属我本人；仅在主动关联后才归入客户档案
function getTaskOwner(task) {
  return state.clients.find(c => c.id === task.clientId) || state.clients.find(c => c.id === 'self') || state.clients[0];
}

function logTaskAudit(task, type, title, detail, basis) {
  const owner = getTaskOwner(task);
  owner.audit.unshift({
    id: `au-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    time: `今天 ${nowTimeStr()}`,
    type,
    title,
    detail: detail || '',
    operator: owner.operator,
    basis: basis || ''
  });
}

function taskTargetHint(task) {
  const owner = getTaskOwner(task);
  const linked = owner.mode === 'advisor';
  const advisors = state.clients.filter(c => c.mode === 'advisor');
  return `
    <button type="button" class="task-owner-row ${linked ? 'linked' : ''}" id="btnTaskOwner">
      <span>${linked ? `归属 · ${escapeHtml(owner.name)}` : '关联客户'}</span>
      <span aria-hidden="true">›</span>
    </button>
    <div class="task-owner-picker hidden" id="taskOwnerPicker">
      ${advisors
        .map(
          c => `<button type="button" class="task-owner-option ${task.clientId === c.id ? 'active' : ''}" data-task-owner="${c.id}">${escapeHtml(c.name)}</button>`
        )
        .join('')}
      ${linked ? '<button type="button" class="task-owner-option task-owner-clear" data-task-owner="self">取消关联</button>' : ''}
    </div>`;
}

function assignTaskOwner(task, clientId) {
  const nextId = clientId === 'self' ? null : clientId;
  if ((task.clientId || null) === nextId) return;
  const previous = getTaskOwner(task);
  task.clientId = nextId;
  const next = getTaskOwner(task);
  if (next.mode === 'advisor') {
    task.logs.unshift({ time: `今天 ${nowTimeStr()}`, level: 'normal', text: `已关联客户「${next.name}」，后续确认与日志将归入该客户档案。` });
    logTaskAudit(task, '关联', `任务关联客户：${task.title}`, `已关联至客户「${next.name}」`, '依据：用户手动关联客户');
    showToast(`已关联「${next.name}」`);
  } else {
    task.logs.unshift({ time: `今天 ${nowTimeStr()}`, level: 'normal', text: `已取消与「${previous.name}」的关联，后续记录恢复归入个人档案。` });
    previous.audit.unshift({
      id: `au-${Date.now()}`,
      time: `今天 ${nowTimeStr()}`,
      type: '修改',
      title: `任务取消关联：${task.title}`,
      detail: '后续确认与跟踪日志恢复归入个人档案',
      operator: previous.operator,
      basis: '依据：用户手动取消客户关联'
    });
    showToast('已取消客户关联');
  }
}

function recordMemoryChange(mem, action, before, after) {
  mem.history = mem.history || [];
  mem.history.unshift({
    time: `今天 ${nowTimeStr()}`,
    action,
    operator: getActiveClient().operator,
    before: before || '',
    after: after || ''
  });
}

function getComplianceItems(client = getActiveClient()) {
  const isAdvisor = client.mode === 'advisor';
  const has = cat => client.memories.some(m => m.category === cat && m.enabled);
  const hasComm = client.audit.some(a => a.type === '沟通');
  return [
    {
      key: 'risk',
      label: '风险等级与适当性测评',
      ok: has('risk') && !client.assessmentWarn,
      detail: !has('risk')
        ? '尚未记录风险等级与回撤红线'
        : client.assessmentWarn
        ? '风险测评将于 2026-12-20 到期，建议提前复评并留存客户确认记录'
        : '已记录，且在有效期内',
      action: !has('risk') ? 'add-risk' : client.assessmentWarn ? 'reassess' : '',
      actionLabel: !has('risk') ? '去补全' : '标记已复评'
    },
    {
      key: 'capital',
      label: '资金用途与投资期限',
      ok: has('capital'),
      detail: has('capital') ? '已记录资金用途与时间周期' : '缺少资金用途与时间周期',
      action: has('capital') ? '' : 'add-capital',
      actionLabel: '去补全'
    },
    {
      key: 'goal',
      label: isAdvisor ? '客户目标与限制条件' : '长期目标与限制条件',
      ok: has('goal'),
      detail: has('goal') ? '已记录目标与限制条件' : '缺少长期目标或限制条件',
      action: has('goal') ? '' : 'add-goal',
      actionLabel: '去补全'
    },
    {
      key: 'decision',
      label: '决策依据与建议记录',
      ok: has('decision'),
      detail: has('decision') ? '已留存决策记录及依据' : '尚无决策依据记录，建议在每次方案确认后补充',
      action: has('decision') ? '' : 'add-decision',
      actionLabel: '去补全'
    },
    {
      key: 'comm',
      label: '沟通纪要留存',
      ok: hasComm,
      detail: hasComm ? '已有沟通纪要与需求调整记录' : '暂无沟通纪要，建议记录每次需求变化',
      action: hasComm ? '' : 'add-comm',
      actionLabel: '记录纪要'
    }
  ];
}

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function showToast(msg) {
  const el = document.getElementById('appToast');
  el.textContent = msg;
  el.classList.remove('hidden');
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => {
    el.classList.add('hidden');
  }, 2600);
}

function getActiveSession() {
  return state.sessions.find(s => s.id === state.activeSessionId) || state.sessions[0];
}

// 当前会话所属客户（个人会话返回 null）
function getSessionClientId() {
  return getActiveSession().clientId || null;
}

function getSessionClient() {
  const id = getSessionClientId();
  return id ? state.clients.find(c => c.id === id) || null : null;
}

function openSheet(title, htmlContent) {
  document.getElementById('sheetTitle').textContent = title;
  document.getElementById('bottomSheet').classList.toggle('sheet-untitled', !title);
  document.getElementById('sheetBody').innerHTML = htmlContent;
  document.getElementById('sheetBackdrop').classList.remove('hidden');
}

function closeSheet() {
  document.getElementById('sheetBackdrop').classList.add('hidden');
}

function switchTab(tabName) {
  document.getElementById('researchCardMore').open = false;
  state.researchThreadKey = null;
  state.researchParentThread = null;
  state.researchListNav = null;
  // 记忆中心只显示个人记忆：从客户档案切回记忆中心时自动回到「我本人」
  // 不再从投顾档案切回记忆中心时静默切换；记忆页顶部分段显示并可切换当前归属
  // 「客户」已并入「记忆」页的「客户」分段
  if (tabName === 'clients') {
    state.knowledgeFolder = 'clients';
    state.memorySubTab = 'knowledge';
    tabName = 'memory';
  }
  if (tabName === 'discover' || tabName === 'today') tabName = 'chat';
  if (tabName !== 'memory') state.reportPreview = null;
  state.activeTab = tabName;
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  const target = document.getElementById(`page-${tabName}`);
  if (target) target.classList.add('active');

  document.querySelectorAll('.nav-item').forEach(btn => {
    btn.classList.toggle('active', tabName !== 'settings' && btn.dataset.tab === tabName);
  });

  renderAll();
}

function openSettings(fromTab, scope) {
  const tab = fromTab || state.activeTab;
  state.settingsReturnTab = tab === 'settings' ? state.settingsReturnTab || 'chat' : tab;
  state.settingsScope = scope || (tab === 'about' ? 'account' : 'assistant');
  state.settingsSection = '';
  switchTab('settings');
  document.getElementById('settingsBody').scrollTop = 0;
}

function lumiStatusForCard(card) {
  if (!card) return '';
  if (card.type === 'research_question') {
    if (card.status === 'editing') return '在改这一项';
    if (card.status === 'confirmed') return '研究范围已经对齐';
    return '在跟你确认研究范围';
  }
  if (card.type === 'research_plan') {
    if (card.status === 'pending') return '研究计划等你看';
    if (card.status === 'skipped') return '这次研究先不开始';
    return '这项研究已经开始';
  }
  if (card.type === 'task_clarify') {
    if (card.status === 'pending') return '在跟你确认任务条件';
    if (card.status === 'skipped') return '这次任务先不创建';
    return '任务条件已经对齐';
  }
  if (card.type === 'task_draft') return card.createdTaskId ? '这项任务已经在盯' : '任务拆好了，等你开启';
  if (card.type === 'confirm_node') {
    const task = state.tasks.find(item => item.id === card.taskId);
    return task && task.status === 'needs_confirm' ? '这件事等你决定' : '已按你的决定继续';
  }
  if (card.type === 'memory_compare') return '在按你的情况对比';
  if (card.type === 'communication_record') return '纪要已经整理好';
  if (card.type === 'create_client') return card.created ? '客户资料已经建好' : '在确认客户资料';
  if (card.type === 'client_attr') return card.status === 'pending' ? '这条要记到哪位客户' : '已记进客户档案';
  if (card.type === 'connector_meeting') return '在看这场会';
  return '';
}

/** 头像下方状态：跟着当前对话场景走，而不是固定成盯守任务。 */
function lumiStatusText() {
  if (needsGreetingName()) return '想先认识你';
  if (state.lumiThinking) return '正在想';
  if (document.getElementById('page-capture')?.classList.contains('active')) return '正在听你说';

  const session = getActiveSession();
  const messages = session?.messages || [];
  let threadStatus = '';
  for (let i = messages.length - 1; i >= 0; i -= 1) {
    threadStatus = lumiStatusForCard(messages[i].card);
    if (threadStatus) break;
  }

  const pending = state.tasks.filter(item => item.status === 'needs_confirm').length;
  const decisionStatus = pending > 1 ? `有 ${pending} 件事等你决定` : pending === 1 ? '这件事等你决定' : '';
  if (state.lumiAttention === 'decision' && decisionStatus) return decisionStatus;
  if (threadStatus) return threadStatus;

  if (isPersonalSession()) {
    if (!connectorPromptDone()) return '可以连接常用应用';
    const research = state.researchSessions || [];
    if (research.some(item => item.status === 'failed')) return '研究没查成';
    if (research.some(item => item.status === 'running')) return '研究还在进行';
    const clarifying = research.find(item => item.status === 'needs_clarification');
    if (clarifying) {
      return clarifying.clarification?.status === 'editing' ? '在改这一项' : '在跟你确认研究范围';
    }
    if (research.some(item => item.status === 'needs_confirm')) return '研究计划等你看';
    if (decisionStatus) return decisionStatus;
    const briefs = state.recommendations.filter(item => !item.dismissed && !item.useful && !item.converted);
    if (briefs.length && state.settings.notifyEvents !== false) return '有几件事想先跟你说';
    if (research.some(item => item.status === 'done' && !item.dismissed && !item.useful && !item.choice)) return '研究已经写好';
  }

  const runningCount = state.tasks.filter(item => item.status === 'running' || item.status === 'needs_confirm').length;
  return runningCount ? `正在盯守 ${runningCount} 项任务` : '有事我会先告诉你';
}

function paintLumiStatus() {
  const el = document.getElementById('assistantStatusText');
  if (el) el.textContent = lumiStatusText();
}

// =========================================================================
// 全局头部状态 & 角标渲染
// =========================================================================
function renderGlobalBadges() {
  const pendingCount = state.tasks.filter(t => t.status === 'needs_confirm').length;
  const unreadMessageCount = state.sessions.reduce((sum, session) => sum + (session.unreadCount || 0), 0);
  paintLumiStatus();

  const badge = document.getElementById('navTaskBadge');
  if (pendingCount > 0) {
    badge.textContent = pendingCount;
    badge.classList.remove('hidden');
  } else {
    badge.classList.add('hidden');
  }

  const todayBadge = document.getElementById('navTodayBadge');
  if (todayBadge) {
    if (pendingCount > 0) {
      todayBadge.textContent = pendingCount;
      todayBadge.classList.remove('hidden');
    } else {
      todayBadge.classList.add('hidden');
    }
  }

  const chatBadge = document.getElementById('navChatBadge');
  if (unreadMessageCount > 0) {
    chatBadge.textContent = unreadMessageCount > 99 ? '99+' : unreadMessageCount;
    chatBadge.classList.remove('hidden');
  } else {
    chatBadge.classList.add('hidden');
  }

  // 记忆中心计数始终统计「我本人」的个人记忆
  const memoryCount = document.getElementById('segMemoryCount');
  if (memoryCount) memoryCount.textContent = state.memories.filter(m => m.enabled).length;


}

// =========================================================================
// 页面 1：主对话页渲染与交互
// =========================================================================
function isPersonalSession() {
  return !getSessionClient();
}

function settleWatch(taskId, action) {
  state.lumiAttention = '';
  const task = state.tasks.find(item => item.id === taskId);
  if (!task || task.status === 'closed') return;
  task.pauseReason = '';
  if (action === 'accept') {
    task.status = 'running';
    task.nextCheck = '已按这次建议处理，继续盯着';
    task.logs.unshift({
      time: `今天 ${nowTimeStr()}`,
      level: 'sage',
      text: '你选择按这次建议办。这一轮先照建议处理，后台继续按原规则盯。'
    });
    showToast('已按这次建议处理，我继续盯着');
    logTaskAudit(task, '任务确认', `确认关键节点：${task.title}`, '选择按这次建议处理，后台继续盯', '依据：推送到达后由你确认');
  } else if (action === 'skip') {
    task.status = 'running';
    task.nextCheck = '这次不处理，继续按原规则盯着';
    task.logs.unshift({
      time: `今天 ${nowTimeStr()}`,
      level: 'sage',
      text: '你选择这次不用。建议动作不执行，后台按原规则继续盯。'
    });
    showToast('这次先不处理，我按原规则继续盯着');
    logTaskAudit(task, '任务确认', `确认关键节点：${task.title}`, '选择这次不处理，按原规则继续盯', '依据：推送到达后由你确认');
  } else if (action === 'close') {
    task.status = 'closed';
    task.nextCheck = '已结束';
    task.logs.unshift({
      time: `今天 ${nowTimeStr()}`,
      level: 'normal',
      text: '你结束了这条跟踪，日志留在任务里。'
    });
    showToast('这条跟踪已结束');
  }
  renderAll();
}

function recordPushChoice(rec, useful) {
  const label = useful ? '有用' : '没用';
  const name = rec.title || rec.subject || '这条准备';
  const short = name.length > 22 ? `${name.slice(0, 22)}…` : name;
  const content = useful
    ? `你把这条准备标成有用：「${name}」。以后同类会多告诉你。`
    : `你把这条准备标成没用：「${name}」。跟踪规则不动，以后同类会少出现。`;
  const self = state.clients.find(c => c.id === 'self') || state.clients[0];
  self.memories.unshift({
    id: `mem-${Date.now()}`,
    category: 'choice',
    title: `选择 · ${label} · ${short}`,
    content,
    source: '主动推送',
    refs: 1,
    updatedAt: '今天',
    enabled: true,
    history: [{
      time: `今天 ${nowTimeStr()}`,
      action: '新增',
      operator: '我本人',
      before: '',
      after: `${label}：${name}`
    }]
  });
  self.audit.unshift({
    id: `au-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    time: `今天 ${nowTimeStr()}`,
    type: '决策',
    title: `推送反馈 · ${label}`,
    detail: name,
    operator: '我本人',
    basis: '依据：你在主动推送上点了有用或没用'
  });
  rec.choice = useful ? 'useful' : 'useless';
}

function pushMark(kind) {
  const icons = {
    calendar: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>',
    mail: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 7 9-7"/></svg>',
    meeting: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 10l5-3v10l-5-3"/><rect x="3" y="7" width="12" height="10" rx="2"/></svg>'
  };
  const labels = { calendar: '日历', mail: '邮件', meeting: '会议' };
  if (!labels[kind]) return '';
  return `<div class="push-kicker">${icons[kind]}<span>${labels[kind]}</span></div>`;
}

function migrateResearchRuns(list) {
  if (!list?.length) return;
  list.forEach(run => {
    if (!run.researchId) run.researchId = `rch-${String(run.id).replace(/^rs-/, '')}`;
    if (!run.runIndex) run.runIndex = 1;
  });
}

function getResearchRuns(researchId) {
  migrateResearchRuns(state.researchSessions);
  return (state.researchSessions || [])
    .filter(item => item.researchId === researchId && item.status !== 'dismissed')
    .sort((a, b) => (b.runIndex || 0) - (a.runIndex || 0));
}

function researchTopicTitle(researchId) {
  const runs = getResearchRuns(researchId);
  const oldest = runs[runs.length - 1];
  return oldest?.subject || runs[0]?.subject || '这项研究';
}

function researchRunCaption(run) {
  const total = getResearchRuns(run.researchId).length;
  if (total <= 1) return '第 1 次';
  return `第 ${run.runIndex || 1} 次`;
}

function normalizeResearchPlanList(plans) {
  return (plans || []).map(item => String(item).replace(/\s+/g, ' ').trim()).filter(Boolean).sort().join('\n');
}

function researchPlansEqual(a, b) {
  return normalizeResearchPlanList(a) === normalizeResearchPlanList(b);
}

function plansFromResearchCard(card) {
  const assumptions = planAssumptionItems(card).map(item => `${item.label}：${item.value}`);
  if (card.plans?.length) return [...card.plans, ...assumptions].filter(Boolean);
  const preview = researchPlanPreview(card);
  return [...(card.scope || []), ...(preview.plans || []), ...assumptions].filter(Boolean);
}

function ensureResearchIdOnCard(card) {
  if (!card.researchId) card.researchId = `rch-${Date.now()}`;
  return card.researchId;
}

function findReusableResearchRun(researchId, plans) {
  migrateResearchRuns(state.researchSessions);
  const latest = getResearchRuns(researchId)[0];
  if (!latest || !researchPlansEqual(latest.plans, plans)) return null;
  return latest;
}

function appendResearchRun({ researchId, subject, plans, status, line, runningLine, detail, extras }) {
  migrateResearchRuns(state.researchSessions);
  const latest = getResearchRuns(researchId)[0];
  const runIndex = latest ? (latest.runIndex || 1) + 1 : 1;
  const run = {
    id: `rs-${Date.now()}`,
    researchId,
    runIndex,
    subject,
    plans,
    status,
    line: line || '我按你确认的范围开始查了，写好了告诉你。',
    runningLine: runningLine || line,
    detail,
    updatedAt: `今天 ${nowTimeStr()}`,
    ...(extras || {})
  };
  state.researchSessions.unshift(run);
  return run;
}

function messagesForResearchRun(runId) {
  const session = getActiveSession();
  return (session?.messages || []).filter(
    msg =>
      msg.researchRunId === runId ||
      msg.card?.runId === runId ||
      (msg.card?.type === 'research_plan' && msg.card.runId === runId) ||
      (msg.sourceRef?.type === 'research' && msg.sourceRef.researchId === runId)
  );
}

function researchBuildThread(run) {
  const items = [];
  items.push({ kind: 'user', text: run.subject || '这项研究' });
  if (run.plans?.length) items.push({ kind: 'plan', plans: run.plans });
  items.push({
    kind: 'assistant',
    text:
      '范围我收好了。我按这个开始查，写好了会在这条会话里给你。'
  });
  if (run.status === 'running') {
    items.push({
      kind: 'thinking',
      active: true,
      duration: '',
      detail: run.line || '还在对照资料、回撤和收益数据…'
    });
  }
  if (run.status === 'done') {
    items.push({
      kind: 'thinking',
      active: false,
      duration: run.thinkingDuration || '1m 40s',
      detail: (run.plans || []).join(' ')
    });
    items.push({ kind: 'assistant', text: run.summary || run.detail || '' });
    if (run.sections?.length) items.push({ kind: 'report', sections: run.sections });
  }
  messagesForResearchRun(run.id).forEach(msg => items.push({ kind: 'chat', msg }));
  return items;
}

function renderResearchChatMessage(msg) {
  if (msg.card?.type === 'research_plan') {
    const preview = researchPlanPreview(msg.card);
    const points = preview.plans.length
      ? `<ul class="push-points">${preview.plans.map(item => `<li>${escapeHtml(item)}</li>`).join('')}</ul>`
      : '';
    return `<article class="research-thread-msg assistant">
      <div class="research-thread-card">
        <span class="push-research-mark">Research 计划</span>
        <p>${escapeHtml(msg.card.subject)}</p>
        ${points}
      </div>
    </article>`;
  }
  if (msg.role === 'user') {
    const source = msg.sourceRef ? renderChatSourceRef(msg.sourceRef) : '';
    return `<article class="research-thread-msg user">
      <div class="research-thread-bubble">${source}<p>${escapeHtml(msg.text)}</p></div>
      <time class="research-thread-time">${escapeHtml(msg.time || '')}</time>
    </article>`;
  }
  return `<article class="research-thread-msg assistant">
    <div class="research-thread-bubble"><p>${escapeHtml(msg.text)}</p></div>
    <time class="research-thread-time">${escapeHtml(msg.time || '')}</time>
  </article>`;
}

function renderResearchThreadItem(item, run) {
  if (item.kind === 'user') {
    return `<article class="research-thread-msg user">
      <div class="research-thread-bubble"><p>${escapeHtml(item.text)}</p></div>
    </article>`;
  }
  if (item.kind === 'plan') {
    return `<article class="research-thread-msg assistant">
      <div class="research-thread-card">
        <span class="push-research-mark">范围</span>
        <ul class="push-points">${item.plans.map(plan => `<li>${escapeHtml(plan)}</li>`).join('')}</ul>
      </div>
    </article>`;
  }
  if (item.kind === 'thinking') {
    const open = item.active ? ' open' : '';
    const label = item.active ? '深度思考中' : '已完成深度思考';
    const tail = item.active ? '…' : item.duration;
    return `<article class="research-thread-msg assistant research-thread-thinking">
      <details class="research-thinking"${open}>
        <summary><span>${label}</span><span class="research-thinking-meta">${escapeHtml(tail)}</span></summary>
        <p>${escapeHtml(item.detail)}</p>
      </details>
    </article>`;
  }
  if (item.kind === 'assistant') {
    return `<article class="research-thread-msg assistant">
      <div class="research-thread-bubble"><p>${escapeHtml(item.text)}</p></div>
    </article>`;
  }
  if (item.kind === 'report') {
    const body = item.sections
      .map(
        section => `<section class="research-thread-report-section">
        <div class="record-detail-label">${escapeHtml(section.label)}</div>
        <p>${escapeHtml(section.text)}</p>
      </section>`
      )
      .join('');
    return `<article class="research-thread-msg assistant">
      <details class="research-thread-report" open>
        <summary>研究报告 · 分节正文</summary>
        <div>${body}</div>
      </details>
    </article>`;
  }
  if (item.kind === 'chat') return renderResearchChatMessage(item.msg);
  return '';
}

function renderResearchThreadStream(run) {
  return researchBuildThread(run).map(item => renderResearchThreadItem(item, run)).join('');
}

function researchOwnerId(run) {
  return run.chatSessionId || state.sessions.find(s => s.messages.some(m => m.card?.runId === run.id))?.id || 'sess-main';
}

function researchCardThreadKey(msg) {
  const c = msg.card;
  return c.runId || (c.reviseOfRunId ? `plan:${msg.id}` : `draft:${c.researchId}`);
}

function researchThreadMessages(key) {
  return getActiveSession().messages.filter(m => !m.card && (m.researchRunId === key || m.reportContextRunId === key || m.researchDraftKey === key));
}

// 一次研究会话对应一个 Run；首次启动前使用草稿键串起提问、澄清和计划。
function researchThreadEntries(chat = getActiveSession()) {
  migrateResearchRuns(state.researchSessions);
  const entries = new Map(), topics = new Map();
  for (const [pos, msg] of chat.messages.entries()) {
    const c = msg.card;
    if (!c?.researchId || !['research_plan', 'research_question'].includes(c.type)) continue;
    const topic = topics.get(c.researchId) || {};
    if (!topic.first) topic.first = msg;
    if (c.type === 'research_question') topic.questions = msg;
    topics.set(c.researchId, topic);
    const key = researchCardThreadKey(msg);
    const entry = entries.get(key) || { key, researchId: c.researchId };
    Object.assign(entry, { pos, subject: c.subject, status: c.status });
    if (c.type === 'research_plan') entry.plan = msg;
    entries.set(key, entry);
    if (c.runId && !c.reviseOfRunId) entries.delete(`draft:${c.researchId}`);
  }
  for (const run of state.researchSessions) {
    if (researchOwnerId(run) !== chat.id) continue;
    const entry = entries.get(run.id) || { key: run.id, pos: -1 };
    Object.assign(entry, { run, researchId: run.researchId, subject: run.subject, status: run.status });
    entries.set(run.id, entry);
  }
  chat.messages.forEach((msg, index) => {
    const entry = entries.get(msg.researchDraftKey || msg.researchRunId || msg.reportContextRunId);
    if (entry && !msg.card?.reviseOfRunId) entry.pos = Math.max(entry.pos, index);
  });
  for (const entry of entries.values()) {
    const topic = topics.get(entry.researchId);
    const rootId = topic?.first?.card.questionMessageId;
    const firstIndex = topic?.first ? chat.messages.indexOf(topic.first) : -1;
    const root = rootId ? chat.messages.find(m => m.id === rootId) :
      (!topic?.first?.card.reviseOfRunId && firstIndex >= 0 ? chat.messages.slice(0, firstIndex).reverse().find(m => m.role === 'user') : null);
    const parent = entry.plan?.card.reviseOfRunId && state.researchSessions.find(r => r.id === entry.plan.card.reviseOfRunId);
    entry.question = entry.run?.questionText || root?.text || parent?.questionText || entry.subject;
    entry.clarify = topic?.questions;
  }
  return [...entries.values()].filter(e => !chat.researchCardEdits?.[e.key]?.deleted &&
    (e.run || !chat.researchCardEdits?.[e.plan?.card.reviseOfRunId]?.deleted)).sort((a, b) => b.pos - a.pos);
}

// 会话显示名独立于研究问题、范围和附件路径；设置只属于当前主对话中的这一张卡。
function researchCardTitle(key, fallback) {
  return getActiveSession().researchCardEdits?.[key]?.title || fallback || '这项研究';
}

function currentResearchCard() {
  if (state.researchListNav?.atList || state.researchPlanMsgId) return null;
  const key = state.researchThreadKey || state.researchReadingId;
  return key && researchThreadEntries().find(e => e.key === key && (e.run || !e.plan?.card.reviseOfRunId));
}

function openResearchCardAction(action) {
  const entry = currentResearchCard();
  if (!entry) return;
  const chat = getActiveSession(), key = entry.key;
  const title = researchCardTitle(key, entry.subject || entry.question);
  const more = document.getElementById('researchCardMore');
  more.open = false;
  const cancel = () => { closeSheet(); more.querySelector('summary').focus({ preventScroll: true }); };
  const rename = action === 'rename';
  openSheet(rename ? '重命名研究会话' : '删除这张卡片？', `<form id="researchCardActionForm">
    ${rename ? `<label for="researchCardName">会话名称</label><input id="researchCardName" class="field-input" type="text" required autocomplete="off" value="${escapeHtml(title)}">`
      : `<p class="rich-card-desc">「${escapeHtml(title)}」将从研究会话列表和主动推送移除，原对话和报告文件保留。</p>`}
    <div class="card-btn-row"><button type="button" class="btn-outline-sm" id="cancelResearchCardAction">取消</button>
    <button type="submit" class="btn-solid-sm${rename ? '' : ' danger'}">${rename ? '保存' : '删除卡片'}</button></div></form>`);
  const input = document.getElementById('researchCardName');
  document.getElementById('cancelResearchCardAction').onclick = cancel;
  document.getElementById('researchCardActionForm').onsubmit = event => {
    event.preventDefault();
    if (getActiveSession() !== chat || currentResearchCard()?.key !== key) return closeSheet();
    const name = input?.value.trim();
    if (rename && !name) { input.setCustomValidity('请输入会话名称'); input.reportValidity(); return; }
    const edits = chat.researchCardEdits ||= {};
    edits[key] = rename ? { title: name } : { deleted: true };
    closeSheet();
    if (rename) {
      // 只刷新标题，不重建输入框，保留尚未发出的追问。
      const heading = document.getElementById('researchPageTitle');
      heading.title = heading.textContent = name;
      const resultTitle = document.querySelector('#researchPageBody > .record-page-title');
      if (resultTitle) resultTitle.textContent = name;
      more.querySelector('summary').focus({ preventScroll: true });
    } else {
      openResearchList(true);
    }
    renderChatPage();
    showToast(rename ? '已重命名' : '已删除卡片');
  };
  if (input) { input.oninput = () => input.setCustomValidity(''); input.focus(); input.select(); }
  else document.getElementById('cancelResearchCardAction').focus();
}

function threadStatus(entry) {
  return researchStatusLabel(entry) || ({ pending: entry.plan ? '计划待确认' : '待澄清', editing: '待补充', confirmed: '已澄清', skipped: '未开始' })[entry.status] || '';
}

function renderResearchList() {
  const body = document.getElementById('researchPageBody');
  const heading = document.getElementById('researchPageTitle');
  heading.title = heading.textContent = '研究';
  document.getElementById('researchPageActions').innerHTML = '';
  // 改范围的草稿挂在原 Run 上，确认后仍是同一张卡。
  const entries = researchThreadEntries().filter(e => e.run || !e.plan?.card.reviseOfRunId);
  const previousFocus = document.activeElement?.dataset.threadDetail;
  const scrollTop = body.scrollTop;
  body.innerHTML = entries.length ? `<div class="research-history-list">${entries.map(e => {
    const title = researchCardTitle(e.key, e.subject || e.question);
    const time = getActiveSession().messages[e.pos]?.time || e.run?.updatedAt;
    const meta = [threadStatus(e), time].filter(Boolean).join(' · ');
    return `<button type="button" class="research-history-session-card" data-thread-detail="${escapeHtml(e.key)}">
      <span class="research-history-head"><span class="push-research-mark">Research</span><span class="research-history-meta">${escapeHtml(meta)}</span><span class="research-history-arrow">${uiIcon('next')}</span></span>
      <strong class="research-history-session-title" title="${escapeHtml(title)}">${escapeHtml(title)}</strong>
    </button>`;
  }).join('')}</div>` : '<p class="kb-inline-note">这段对话还没有研究。在对话里提一个研究问题后，就能在这里查看。</p>';
  body.querySelectorAll('[data-thread-detail]').forEach(btn => {
    if (btn.dataset.threadDetail === previousFocus) btn.focus({ preventScroll: true });
    btn.addEventListener('click', () => {
      state.researchListNav.scrollTop = body.scrollTop;
      state.researchListNav.selected = btn.dataset.threadDetail;
      openResearchConversation(btn.dataset.threadDetail);
    });
  });
  body.scrollTop = scrollTop;
}

function openResearchList(restore = false) {
  const nav = restore && state.researchListNav || { scrollTop: 0, selected: null };
  state.researchListNav = nav;
  nav.atList = true;
  state.researchReadingId = state.researchPlanMsgId = state.researchParentThread = state.researchThreadKey = null;
  state.researchThreadStickBottom = false;
  state.recordReturnTab = 'chat';
  renderResearchList();
  showResearchScreen();
  const body = document.getElementById('researchPageBody');
  body.scrollTop = nav.scrollTop;
  const selected = [...body.querySelectorAll('[data-thread-detail]')].find(btn => btn.dataset.threadDetail === nav.selected);
  (selected || document.getElementById('btnResearchBack')).focus({ preventScroll: true });
}

function renderThreadClarifications(card) {
  const rows = (card?.questions || []).filter(q => card.answers?.[q.id]).map(q =>
    `<dt>${escapeHtml(q.title || q.planLabel)}</dt><dd>${escapeHtml(card.answers[q.id].label)}</dd>`).join('');
  return rows ? `<section class="research-thread-card"><h2 class="thread-card-title">问题澄清</h2><dl class="thread-answers">${rows}</dl></section>` : '';
}

function renderThreadPlan(entry) {
  const { run, plan } = entry;
  const c = plan?.card || run?.confirmedPlan || (run?.plans?.length ? { plans: run.plans } : null);
  if (!c) return '';
  const assumptions = planAssumptionItems(c);
  const content = renderPlanSections({ ...c, editing: false, subject: c.subject || entry.subject });
  const pending = plan?.card.status === 'pending';
  return `<section class="research-thread-card"><div class="thread-plan">
    <h2 class="thread-card-title">研究计划 <small>${escapeHtml(run?.status === 'done' || run?.status === 'running' ? '已确认' : threadStatus(entry))}</small></h2>${content}
    ${assumptions.map(a => `<p>${escapeHtml(a.label)}：${escapeHtml(a.value)}</p>`).join('')}</div>
    ${pending ? `<div class="card-btn-row"><button type="button" class="btn-outline-sm" data-thread-edit-plan>修改计划</button><button type="button" class="btn-solid-sm" data-research-plan="${escapeHtml(plan.id)}">按这个开始</button></div>` : ''}
    ${run?.status === 'needs_confirm' ? '<button type="button" class="btn-solid-sm" data-thread-start>按这个开始</button>' : ''}</section>`;
}

function renderResearchConversation() {
  const entry = researchThreadEntries().find(e => e.key === state.researchThreadKey);
  if (!entry) return openResearchList(true);
  const body = document.getElementById('researchPageBody');
  const heading = document.getElementById('researchPageTitle');
  heading.title = heading.textContent = researchCardTitle(entry.key, entry.subject || entry.question);
  state.researchReadingId = entry.run?.id || null;
  const { run, plan } = entry;
  const clarify = entry.clarify || (run?.status === 'needs_clarification' && run.clarification
    ? { id: run.id, card: run.clarification, ownerRun: run } : null);
  const live = clarify && !plan && (!run || run.status === 'needs_clarification') && clarify.card.status !== 'confirmed';
  const revised = plan?.card.reviseOfRunId;
  const chat = getActiveSession();
  const clarification = clarify?.card || run?.clarification || (revised && state.researchSessions.find(r => r.id === revised)?.clarification);
  const note = stage => chat.messages.filter(m => m.researchTopicId === entry.researchId && m.researchStage === stage).map(renderResearchChatMessage).join('');
  const related = researchThreadMessages(entry.key);
  const beforeResult = m => m.researchExecutionNotice || m.researchBeforeStart || m.researchAtStatus === 'running';
  body.innerHTML = `<div class="research-thread-stream">
      ${renderResearchChatMessage({ role: 'user', text: entry.question || '这项研究' })}
      ${!revised ? note('question') : ''}
      ${live && clarify.card.kind === 'bond' ? '' : renderThreadClarifications(clarification)}
      ${live ? renderRichCard(clarify) : ''}
      ${!revised ? note('plan') : '<p class="kb-inline-note">本次研究调整了范围，以下是新的计划。</p>'}
      ${renderThreadPlan(entry)}
      ${related.filter(beforeResult).map(renderResearchChatMessage).join('')}
      ${run?.status === 'running' && !related.some(m => m.researchExecutionNotice) ? `<p class="kb-inline-note" role="status">${escapeHtml(run.line || '研究进行中，答案会出现在这里。')}</p>` : ''}
      ${run?.status === 'failed' ? `<section class="research-thread-card"><h2 class="thread-card-title">没查成</h2><p class="rich-card-desc">${escapeHtml(run.line || '这次没查成。可以再试一次。')}</p><div class="card-btn-row"><button type="button" class="btn-solid-sm" data-research-retry="${escapeHtml(run.id)}">再试一次</button></div></section>` : ''}
      ${run?.status === 'done' ? `<section class="research-thread-card thread-result"><h2 class="thread-card-title">研究答案</h2>${researchOriginal(run).html}${researchReportList(run)}</section>` : ''}
      ${related.filter(m => !beforeResult(m)).map(renderResearchChatMessage).join('')}
    </div>`;
  bindChatCardEvents(body, live ? clarify : null);
  bindPushActions(body);
  bindResearchReportPreviews(body);
  body.querySelector('[data-thread-edit-plan]')?.addEventListener('click', () => {
    plan.card.editing = true;
    openResearchPlanPage(plan.id);
  });
  body.querySelector('[data-thread-start]')?.addEventListener('click', () => startResearchSession(run));
  bindResearchAskDock(entry, { clarify: live ? clarify : null });
  if (run && ['running', 'done'].includes(run.status)) {
    const revise = document.createElement('button');
    revise.type = 'button'; revise.className = 'btn-outline-sm'; revise.textContent = '调整范围再查';
    revise.addEventListener('click', () => queueReviseResearchPlan(run));
    body.querySelector('.thread-plan')?.after(revise);
  }
  if (state.researchThreadStickBottom) { state.researchThreadStickBottom = false; scrollResearchThreadToBottom(); }
}

function openResearchConversation(key) {
  if (state.researchListNav) {
    state.researchListNav.atList = false;
    const revision = key?.startsWith('plan:') ? findResearchPlanMessage(key.slice(5)) : null;
    state.researchListNav.selected = revision?.card.reviseOfRunId || key;
  }
  state.researchThreadKey = key;
  state.researchParentThread = null;
  state.researchPlanMsgId = null;
  state.recordReturnTab = 'chat';
  renderResearchConversation();
  showResearchScreen();
  document.getElementById('researchPageBody').scrollTop = 0;
  document.getElementById('btnResearchBack').focus({ preventScroll: true });
}

function renderResearchFollowupPanel(run) {
  const msgs = messagesForResearchRun(run.id).filter(msg => msg.card?.type !== 'research_plan');
  if (!msgs.length) return '';
  const rows = [];
  for (let i = 0; i < msgs.length; i += 1) {
    const msg = msgs[i];
    if (msg.role !== 'user') continue;
    const answer = msgs[i + 1]?.role === 'assistant' ? msgs[i + 1] : null;
    const source = msg.sourceRef ? renderChatSourceRef(msg.sourceRef) : '';
    rows.push(`
      <article class="research-followup-item">
        <div class="research-followup-q">${source}<p>${escapeHtml(msg.text)}</p></div>
        ${answer ? `<div class="research-followup-a"><p>${escapeHtml(answer.text)}</p></div>` : ''}
      </article>`);
    if (answer) i += 1;
  }
  if (!rows.length) return '';
  return `
    <section class="research-panel research-panel-followups">
      <div class="record-detail-label">补充问答</div>
      <div class="research-followup-list">${rows.join('')}</div>
    </section>`;
}

/** 按 Run 固定分区展示，不用对话时间线顺序。 */
function renderResearchRunPanels(run) {
  const scopeBlock = run.plans?.length
    ? `<section class="research-panel">
        <div class="record-detail-label">范围</div>
        <ul class="push-points">${run.plans.map(item => `<li>${escapeHtml(item)}</li>`).join('')}</ul>
      </section>`
    : '';
  let statusBlock = '';
  if (run.status === 'running') {
    statusBlock = `
      <section class="research-panel">
        <div class="record-detail-label">进度</div>
        <p class="research-page-lead">${escapeHtml(run.line || '还在查，写好了会更新本节。')}</p>
        <details class="research-thinking" open>
          <summary><span>深度思考中</span><span class="research-thinking-meta">…</span></summary>
          <p>${escapeHtml(run.line || '还在对照资料、回撤和收益数据…')}</p>
        </details>
      </section>`;
  }
  if (run.status === 'done') {
    const sections = (run.sections || [])
      .map(
        section => `<section class="research-thread-report-section">
          <div class="record-detail-label">${escapeHtml(section.label)}</div>
          <p>${escapeHtml(section.text)}</p>
        </section>`
      )
      .join('');
    statusBlock = `
      <section class="research-panel">
        <div class="record-detail-label">深度思考</div>
        <details class="research-thinking">
          <summary><span>已完成</span><span class="research-thinking-meta">${escapeHtml(run.thinkingDuration || '1m 40s')}</span></summary>
          <p>${escapeHtml((run.plans || []).join(' '))}</p>
        </details>
      </section>
      <section class="research-panel">
        <div class="record-detail-label">结论</div>
        <p class="research-page-lead">${escapeHtml(run.summary || run.detail || '')}</p>
      </section>
      ${
        sections
          ? `<section class="research-panel">
              <div class="record-detail-label">报告</div>
              <div class="research-report-body">${sections}</div>
            </section>`
          : ''
      }`;
  }
  return `
    <h2 class="record-page-title">${escapeHtml(run.subject || '这项研究')}</h2>
    ${scopeBlock}
    ${statusBlock}
    ${renderResearchFollowupPanel(run)}`;
}

function scrollResearchThreadToBottom() {
  const body = document.getElementById('researchPageBody');
  if (body) requestAnimationFrame(() => {
    body.scrollTop = body.scrollHeight;
  });
}

function researchFollowUpReply(run, question) {
  const q = String(question || '').trim();
  if (run.status === 'running') return '这项研究还在进行，你的追问已记在本次研究里。结论出来后可以在这里接着看。';
  if ((run.subject || '').includes('教育金')) {
    if (/红利|股息|分红/.test(q)) {
      return '更稳的是红利。教育金要的是十五年里少挨大回撤，不是每年多赚一个点。沪深300可以留一小部分参与上涨，主轴仍建议红利。';
    }
    if (/300|沪深/.test(q)) {
      return '沪深300长期收益高一点，但差的年份跌得更深。教育金用途是定的，我建议红利为主、300做卫星。';
    }
  }
  const scope = run.summary || run.detail || run.line || '这次研究的结论';
  return `仍按这次 Run 的范围回答：${scope}。你刚问的「${q.length > 22 ? `${q.slice(0, 22)}…` : q}」，和上述结论一致。若要改假设，请用「调整范围再查」。`;
}

function researchPreparationReply(entry, clarify) {
  const c = clarify?.card;
  const current = c?.questions?.[c.index];
  if (current) return `这一步要确认的是「${current.title}」。${current.suggest || ''}你可以在卡片中选一项，或补充自己的答案。`;
  const plan = entry.plan?.card || entry.run?.confirmedPlan || entry.run;
  const scope = plan && (plan.objective || plan.plans?.join('；') || plan.scope?.join('；'));
  if (entry.status === 'skipped' || entry.run?.status === 'dismissed') return `这次研究没有启动。${scope ? `当时的范围是：${scope}。` : ''}没有研究结论可供引用。`;
  return `目前还在确认计划。${scope ? `这次准备研究的是：${scope}。` : ''}你的补充已留在本次会话，点「按这个开始」后才会启动研究。`;
}

function askLumiInResearchEntry(entry, question, clarify) {
  const text = String(question || '').trim();
  if (!text) {
    showToast('先写一句要问的问题');
    return;
  }
  const chatSession = getActiveSession();
  const { run } = entry;
  const started = run && ['running', 'done'].includes(run.status);
  const link = run ? { researchRunId: run.id } : { researchDraftKey: entry.key };
  const context = { ...link, researchAtStatus: run?.status || entry.status, researchBeforeStart: !started };
  chatSession.messages.push(
    {
      id: `u-${Date.now()}`,
      role: 'user',
      time: nowTimeStr(),
      text,
      sourceRef: started ? researchSessionSourceRef(run) : null,
      ...context
    },
    {
      id: `a-${Date.now() + 1}`,
      role: 'assistant',
      time: nowTimeStr(),
      text: started ? researchFollowUpReply(run, text) : researchPreparationReply(entry, clarify),
      ...context
    }
  );
  chatSession.updatedAt = '刚刚';
  state.researchThreadStickBottom = true;
  renderResearchPage();
  if (!document.getElementById('page-research')?.classList.contains('active')) renderChatPage();
}

function researchStatusLabel(session) {
  if (session.status === 'needs_clarification') return '待澄清';
  if (session.status === 'running') return '还在查';
  if (session.status === 'needs_confirm') return '待你确认';
  if (session.status === 'done') return '已写好';
  if (session.status === 'failed') return '没查成';
  if (session.status === 'dismissed') return '未开始';
  return '';
}

function researchScopeBrief(session) {
  const plans = (session?.plans || []).filter(Boolean);
  if (!plans.length) return '';
  const text = plans.slice(0, 2).join('；');
  return text.length > 64 ? `${text.slice(0, 64)}…` : text;
}

function researchPushTeaser(session) {
  if (!session) return '';
  const scope = researchScopeBrief(session);
  if (session.status === 'done') return session.summary || session.detail || '写好了，进研究会话看结论。';
  if (session.status === 'running') {
    if (scope) return `范围：${scope}`;
    return researchStatusLabel(session) === '还在查' ? '还在查，进研究会话看进度。' : '';
  }
  if (session.status === 'needs_confirm') {
    if (scope) return `范围：${scope}`;
    return session.detail || '研究计划等你看。';
  }
  return session.detail || scope || '';
}

function researchRunningForPush(sessions) {
  const running = (sessions || []).filter(item => item.status === 'running');
  const latestByTopic = new Map();
  running.forEach(run => {
    const key = run.researchId || run.id;
    const prev = latestByTopic.get(key);
    if (!prev || (run.runIndex || 1) > (prev.runIndex || 1)) latestByTopic.set(key, run);
  });
  return [...latestByTopic.values()];
}

function isResearchThreadOnlyMessage(msg) {
  return !!(msg?.researchRunId || msg?.researchDraftKey) && !msg.researchExecutionNotice;
}

function openResearchScopeSheet(sessionId) {
  const session = (state.researchSessions || []).find(item => item.id === sessionId);
  if (!session) return;
  if (session.status === 'done' || session.status === 'running') {
    openResearchPage(session.id);
    return;
  }
  if (session.status !== 'needs_confirm') return;
  const points = session.plans?.length
    ? `<ul class="push-points">${session.plans.map(item => `<li>${escapeHtml(item)}</li>`).join('')}</ul>`
    : '';
  const lead = session.detail || '研究计划等你看。';
  const title = (session.subject || '这项研究').length > 20
    ? `${(session.subject || '这项研究').slice(0, 20)}…`
    : (session.subject || '这项研究');
  openSheet(title, `
    <p class="rich-card-desc">${escapeHtml(researchStatusLabel(session))}${session.updatedAt ? ` · ${escapeHtml(session.updatedAt)}` : ''}</p>
    <p class="research-page-lead">${escapeHtml(lead)}</p>
    ${points}
    <div class="card-btn-row" style="margin-top:12px">
      <button type="button" class="btn-solid-sm" id="btnResearchScopeStart">按这个开始</button>
      <button type="button" class="btn-outline-sm" id="btnResearchScopeClose">关闭</button>
    </div>
  `);
  document.getElementById('btnResearchScopeClose')?.addEventListener('click', closeSheet);
  document.getElementById('btnResearchScopeStart')?.addEventListener('click', () => {
    startResearchSession(session);
    closeSheet();
    switchTab('chat');
  });
}

function startResearchSession(session) {
  if (!session || session.status !== 'needs_confirm') return;
  session.status = 'running';
  session.line = session.runningLine || '我按你确认的范围开始查了，写好了再告诉你。';
  showToast('我按这个范围开始查，写好了告诉你');
  renderAll();
}

function skipResearchSession(session) {
  if (!session || session.status !== 'needs_confirm') return;
  session.status = 'dismissed';
  showToast('这次先不开始');
  renderAll();
}

function failResearchSession(session) {
  if (!session) return;
  session.status = 'failed';
  session.line = '这次没查成。可以再试一次，还是这一次研究。';
  session.updatedAt = `今天 ${nowTimeStr()}`;
  const owner = state.sessions.find(chat => chat.id === researchOwnerId(session)) || getActiveSession();
  deliverChatPush(owner, `research:${session.id}`, { replace: true });
  renderAll();
}

function retryResearchSession(session) {
  if (!session || session.status !== 'failed') return;
  session.status = 'running';
  session.line = session.runningLine || '我按原来的范围再查一次，写好了告诉你。';
  session.updatedAt = `今天 ${nowTimeStr()}`;
  showToast('我按这次研究再查一次');
  const owner = state.sessions.find(chat => chat.id === researchOwnerId(session)) || getActiveSession();
  deliverChatPush(owner, `research:${session.id}`, { replace: true });
  renderAll();
}

function chooseResearchSession(session, useful) {
  if (!session || session.choice) return;
  if (useful) session.useful = true;
  else session.dismissed = true;
  recordPushChoice(session, useful);
  showToast('已记入你的选择');
  renderAll();
  if (document.getElementById('page-research')?.classList.contains('active')) renderResearchPage();
}

function findResearchPlanMessage(id) {
  const session = getActiveSession();
  return session?.messages.find(item => item.id === id && item.card?.type === 'research_plan') || null;
}

function researchPlanPreview(card) {
  const assumptions = planAssumptionItems(card);
  const rise = assumptions.find(item => item.id === 'rise');
  const pass = assumptions.find(item => item.id === 'pass');
  if (rise && pass) {
    const riseLine = rise.value.startsWith('按')
      ? `电价涨幅${rise.value}。`
      : `电价涨幅按${rise.value}。`;
    const passLine = `上涨的电费${pass.value}。`;
    return {
      detail: card.objective || card.subject,
      plans: [
        '期限是 2027 到 2028 年，只看美国数据中心的直接电费。',
        riseLine,
        passLine
      ]
    };
  }
  return {
    detail: card.detail || card.objective || '',
    plans: [...(card.scope || []), ...(card.plans || [])].filter(Boolean).slice(0, 3)
  };
}

function planAssumptionItems(card) {
  let items = [];
  if (card.assumptions?.length) items = card.assumptions;
  else if (card.assumption) {
    if (!card.assumption.id) card.assumption.id = 'assumption';
    items = [card.assumption];
  }
  return items.filter(item => item.id !== 'lang' && item.label !== '输出语言');
}

function setPlanPath(card, path, value) {
  const parts = path.split('.');
  if (parts[0] === 'subject') {
    card.subject = value;
    return;
  }
  if (parts[0] === 'objective') {
    card.objective = value;
    return;
  }
  if (parts[0] === 'scope') {
    card.scope[Number(parts[1])] = value;
    return;
  }
  if (parts[0] === 'steps' && parts.length === 2) {
    card.steps[Number(parts[1])] = value;
    return;
  }
  if (parts[0] === 'plans') {
    card.plans[Number(parts[1])] = value;
    return;
  }
  const section = card.sections?.[Number(parts[1])];
  if (!section) return;
  if (parts[2] === 'paragraphs') section.paragraphs[Number(parts[3])] = value;
  if (parts[2] === 'steps') section.steps[Number(parts[3])] = value;
  if (parts[2] === 'note') section.note = value;
}

function planEditable(path, value, extraClass) {
  const text = value || '';
  const rows = Math.min(8, Math.max(2, Math.ceil(text.length / 18)));
  return `<textarea class="field-textarea research-edit ${extraClass || ''}" data-plan-path="${escapeHtml(path)}" rows="${rows}">${escapeHtml(text)}</textarea>`;
}

function renderPlanAssumption(item, card) {
  if (card.status !== 'pending') return `<p>${escapeHtml(item.label)}：${escapeHtml(item.value)}</p>`;
  if (card.editingId === item.id) {
    return `<div class="research-options">${item.options.map(option => `
      <button type="button" class="research-option ${option === item.value ? 'selected' : ''}" data-plan-field="${escapeHtml(item.id)}" data-plan-option="${escapeHtml(option)}">
        <span>${escapeHtml(option)}</span>
      </button>`).join('')}</div>`;
  }
  return `<button type="button" class="research-assumption" data-plan-edit="${escapeHtml(item.id)}">
    <span>${escapeHtml(item.label)}</span><strong>${escapeHtml(item.value)}</strong>
  </button>`;
}

function renderPlanSections(card) {
  if (card.sections?.length) {
    return card.sections.map((section, index) => {
      const paragraphs = (section.paragraphs || []).map((line, lineIndex) => (
        card.editing
          ? planEditable(`sections.${index}.paragraphs.${lineIndex}`, line)
          : `<p>${escapeHtml(line)}</p>`
      )).join('');
      const steps = section.steps?.length
        ? (card.editing
          ? section.steps.map((line, lineIndex) => planEditable(`sections.${index}.steps.${lineIndex}`, line)).join('')
          : `<ul class="push-points">${section.steps.map(line => `<li>${escapeHtml(line)}</li>`).join('')}</ul>`)
        : '';
      const note = section.note
        ? (card.editing ? planEditable(`sections.${index}.note`, section.note) : `<p>${escapeHtml(section.note)}</p>`)
        : '';
      return `<section class="research-page-section"><div class="record-detail-label">${escapeHtml(section.label)}</div>${paragraphs}${steps}${note}</section>`;
    }).join('');
  }
  if (card.plans?.length && !card.scope?.length && !card.steps?.length) {
    return `<section class="research-page-section"><div class="record-detail-label">研究范围</div>${card.plans.map((line, i) => card.editing
      ? planEditable(`plans.${i}`, line) : `<p>${escapeHtml(line)}</p>`).join('')}</section>`;
  }
  const scope = (card.scope || []).map((line, index) => (
    card.editing ? planEditable(`scope.${index}`, line) : `<p>${escapeHtml(line)}</p>`
  )).join('');
  const steps = card.editing
    ? (card.steps || []).map((line, index) => planEditable(`steps.${index}`, line)).join('')
    : `<ul class="push-points">${(card.steps || []).map(line => `<li>${escapeHtml(line)}</li>`).join('')}</ul>`;
  const objective = card.editing
    ? planEditable('objective', card.objective || card.subject)
    : `<p>${escapeHtml(card.objective || card.subject)}</p>`;
  return `
    <section class="research-page-section">
      <div class="record-detail-label">要回答的问题</div>
      ${objective}
    </section>
    <section class="research-page-section">
      <div class="record-detail-label">范围</div>
      ${scope}
    </section>
    <section class="research-page-section">
      <div class="record-detail-label">怎么做</div>
      ${steps}
    </section>`;
}

function renderResearchPlanPage() {
  const msg = findResearchPlanMessage(state.researchPlanMsgId);
  const body = document.getElementById('researchPageBody');
  const title = document.getElementById('researchPageTitle');
  if (!msg || !body) return;
  const card = msg.card;
  ensureResearchIdOnCard(card);
  const key = researchCardThreadKey(msg);
  const entry = researchThreadEntries().find(e => e.key === key) || {
    key, status: card.status, plan: msg, run: state.researchSessions.find(r => r.id === card.runId)
  };
  const turns = researchThreadMessages(key);
  if (title) {
    const planTitle = card.subject || '研究计划';
    title.textContent = planTitle;
    title.title = planTitle;
  }
  const scrollTop = body.scrollTop;
  const assumptions = planAssumptionItems(card).map(item => renderPlanAssumption(item, card)).join('');
  const assumptionBlock = assumptions
    ? `<section class="research-page-section"><div class="record-detail-label">${card.sections ? '可以改的几项' : '先按这些假设'}</div>${assumptions}</section>`
    : '';
  const actions = card.status !== 'pending'
    ? `<p class="kb-inline-note">${card.status === 'started' ? '已经按这个计划开始查了。' : '这次未开始研究。'}</p>`
    : `<div class="card-btn-row">
         <button type="button" class="btn-outline-sm" id="btnPlanModify">${card.editing ? '改好了' : '改一下'}</button>
         <button type="button" class="btn-solid-sm" id="btnPlanStart">按这个开始</button>
       </div>`;
  const heading = card.editing
    ? planEditable('subject', card.subject, 'research-edit-title')
    : `<h2 class="record-page-title">${escapeHtml(card.subject)}</h2>`;
  body.innerHTML = `
    ${heading}
    ${renderPlanSections(card)}
    ${assumptionBlock}
    ${turns.length ? `<div class="research-thread-stream" data-plan-dialogue>${turns.map(renderResearchChatMessage).join('')}</div>` : ''}
  `;
  body.scrollTop = scrollTop;
  const dialogue = body.querySelector('[data-plan-dialogue]');
  if (dialogue) bindChatCardEvents(dialogue);
  bindResearchAskDock(entry, { actions });
  if (state.researchThreadStickBottom) { state.researchThreadStickBottom = false; scrollResearchThreadToBottom(); }
  body.querySelectorAll('[data-plan-path]').forEach(field => {
    field.addEventListener('input', () => setPlanPath(card, field.dataset.planPath, field.value));
  });
  document.getElementById('btnPlanModify')?.addEventListener('click', () => {
    card.editing = !card.editing;
    if (!card.editing) card.editingId = '';
    renderResearchPlanPage();
  });
  document.getElementById('btnPlanStart')?.addEventListener('click', () => startResearchPlan(msg));
  body.querySelectorAll('[data-plan-edit]').forEach(btn => {
    btn.addEventListener('click', () => {
      card.editingId = btn.dataset.planEdit;
      renderResearchPlanPage();
    });
  });
  body.querySelectorAll('[data-plan-option]').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = planAssumptionItems(card).find(entry => entry.id === btn.dataset.planField) || card.assumption;
      if (item) item.value = btn.dataset.planOption;
      card.editingId = '';
      renderResearchPlanPage();
    });
  });
}

function openResearchPlanPage(messageId) {
  if (!findResearchPlanMessage(messageId)) return;
  if (state.researchListNav) state.researchListNav.atList = false;
  state.researchParentThread = state.researchThreadKey;
  state.researchThreadKey = null;
  state.researchPlanMsgId = messageId;
  state.researchReadingId = null;
  state.recordReturnTab = 'chat';
  renderResearchPlanPage();
  const researchBody = document.getElementById('researchPageBody');
  if (researchBody) researchBody.scrollTop = 0;
  showResearchScreen();
}

function showResearchScreen() {
  const more = document.getElementById('researchCardMore');
  more.classList.toggle('hidden', !currentResearchCard());
  more.open = false;
  document.querySelectorAll('.page').forEach(page => page.classList.remove('active'));
  document.getElementById('page-research').classList.add('active');
  document.getElementById('phoneFrame').classList.add('record-detail-open');
  document.querySelectorAll('.nav-item').forEach(btn => btn.classList.remove('active'));
}

function planScopeSignature(card) {
  return JSON.stringify([card.subject, card.objective, card.sections, card.scope, card.steps, card.plans, planAssumptionItems(card).map(item => [item.label, item.value])]);
}

function attachDraftQuestions(key, run) {
  for (const msg of getActiveSession().messages) {
    if (msg.researchDraftKey !== key) continue;
    msg.researchRunId = run.id;
    delete msg.researchDraftKey;
  }
}

function currentRunForResearch(researchId, reviseOfRunId) {
  migrateResearchRuns(state.researchSessions);
  if (reviseOfRunId) return state.researchSessions.find(item => item.id === reviseOfRunId) || null;
  return getResearchRuns(researchId)[0] || null;
}

function applyPlanToExistingRun(run, msg, plans, spec) {
  run.subject = msg.card.subject || run.subject;
  run.plans = plans;
  run.status = 'running';
  run.line = '我按你确认的范围开始查了，写好了告诉你。';
  run.runningLine = run.line;
  run.planSignature = spec;
  run.updatedAt = `今天 ${nowTimeStr()}`;
  run.summary = '';
  run.detail = '';
  delete run.resultParagraphs;
  delete run.reportFiles;
  delete run.choice;
  delete run.useful;
  delete run.dismissed;
}

function startResearchPlan(msg) {
  if (!msg?.card || msg.card.status !== 'pending') return;
  const stayOnChat = document.getElementById('page-chat')?.classList.contains('active') || !!state.researchPlanMsgId;
  const plans = plansFromResearchCard(msg.card);
  const researchId = ensureResearchIdOnCard(msg.card);
  const draftKey = researchCardThreadKey(msg);
  const spec = planScopeSignature(msg.card);
  const existing = currentRunForResearch(researchId, msg.card.reviseOfRunId);
  const sameScope = existing && (researchPlansEqual(existing.plans, plans) || (msg.card.revisionSignature === spec && existing.id === msg.card.reviseOfRunId));
  if (existing && sameScope) {
    attachDraftQuestions(draftKey, existing);
    if (existing.status === 'running' || existing.status === 'needs_confirm') showToast('这项研究还在进行，范围没变');
    else showToast('范围与上次相同，直接在底部追问即可');
    if (msg.card.reviseOfRunId) getActiveSession().messages = getActiveSession().messages.filter(m => m !== msg);
    finishResearchStart(stayOnChat, existing);
    return;
  }
  const revised = existing && !sameScope;
  const run = revised
    ? existing
    : appendResearchRun({
        researchId,
        subject: msg.card.subject,
        plans,
        status: 'running',
        line: '我按你确认的范围开始查了，写好了告诉你。',
        extras: { chatSessionId: getActiveSession().id, planSignature: spec,
          questionText: researchThreadEntries().find(e => e.plan === msg)?.question || msg.card.subject }
      });
  if (!run) return;
  if (revised) applyPlanToExistingRun(run, msg, plans, spec);
  msg.card.status = 'started';
  msg.card.editing = false;
  msg.card.editingId = '';
  msg.card.runId = run.id;
  msg.researchRunId = run.id;
  const chatSession = getActiveSession();
  attachDraftQuestions(draftKey, run);
  if (chatSession.researchCardEdits?.[draftKey]) chatSession.researchCardEdits[run.id] = { ...chatSession.researchCardEdits[draftKey] };
  const notice = revised ? '范围变了，我按新范围在这次研究里重查，写好了告诉你。' : '我按这个范围开始查，写好了告诉你。';
  chatSession.messages.push({
    id: `a-${Date.now()}`,
    role: 'assistant',
    time: nowTimeStr(),
    text: notice,
    researchExecutionNotice: true,
    researchRunId: run.id
  });
  showToast(revised ? '已按新范围在这次研究里重查' : '我按这个范围开始查，写好了告诉你');
  state.recordReturnTab = 'chat';
  finishResearchStart(stayOnChat, run);
  if (msg.card.demoCase === 'datacenter' && isDatacenterResearch(run.subject)) schedulePowerDemoResult(run, msg.card);
}

function finishResearchStart(stayOnChat, run) {
  if (stayOnChat) {
    state.researchThreadKey = null;
    state.researchPlanMsgId = null;
    state.researchReadingId = null;
    state.researchParentThread = null;
    switchTab('chat');
    return;
  }
  renderAll();
  openResearchConversation(run.id);
  scrollResearchThreadToBottom();
}

// 原型中只有这个可执行示例模拟研究回写；不把其他进行中的 Run 自动标为完成。
function schedulePowerDemoResult(run, card) {
  const assumptions = planAssumptionItems(card).map(a => `${a.label}：${a.value}`).join('；');
  const depth = getActiveSession().messages.find(m => m.card?.researchId === run.researchId && m.card.type === 'research_question')?.card.answers?.depth?.label;
  setTimeout(() => {
    if (!state.researchSessions.includes(run) || run.status !== 'running') return;
    run.status = 'done';
    run.updatedAt = `今天 ${nowTimeStr()}`;
    run.summary = '同样的电价涨幅下，未锁价、又不能转嫁的用电成本占比越高，利润和自由现金流就越敏感。';
    run.resultParagraphs = [
      `演示答案｜${run.summary}`,
      `本次采用的假设：${assumptions}。${depth ? `作答范围：${depth}。` : ''}`,
      '比较微软、亚马逊和谷歌，应先估算各自在美国未锁价的用电成本，再乘以电价涨幅与未转嫁比例，最后与各自的云业务利润、自由现金流比较。只看数据中心规模，不能判断谁受影响最大。',
      '这份演示没有接入三家公司同口径的购电和转嫁数据，因此不给出公司排名或估值点位。'
    ];
    const active = document.getElementById('page-research').classList.contains('active') && state.researchReadingId === run.id;
    const input = active && document.getElementById('researchAskInput');
    const draft = input?.value, focused = input && document.activeElement === input;
    deliverChatPush(state.sessions.find(chat => chat.id === researchOwnerId(run)), `research:${run.id}`, { replace: true });
    renderChatPage();
    paintLumiStatus();
    if (state.researchListNav?.atList && researchOwnerId(run) === getActiveSession().id) renderResearchList();
    if (active) {
      renderResearchPage();
      const current = document.getElementById('researchAskInput');
      if (current && draft) current.value = draft;
      if (focused) current?.focus({ preventScroll: true });
    }
  }, 2400);
}

function queueReviseResearchPlan(run) {
  if (!run) return;
  const chatSession = getActiveSession();
  const pending = chatSession.messages.find(m => m.card?.reviseOfRunId === run.id && m.card.status === 'pending');
  if (pending) {
    state.researchThreadKey = `plan:${pending.id}`;
    return openResearchPlanPage(pending.id);
  }
  const planId = `ac-${Date.now()}`;
  const basePlan = chatSession.messages.find(m => m.card?.runId === run.id)?.card || run.confirmedPlan;
  chatSession.messages.push({
    id: planId,
    role: 'assistant',
    time: nowTimeStr(),
    researchRunId: run.id,
    card: {
      ...(basePlan ? JSON.parse(JSON.stringify(basePlan)) : { plans: [...(run.plans || [])] }),
      type: 'research_plan',
      subject: run.subject,
      researchId: run.researchId,
      runId: null,
      status: 'pending',
      reviseOfRunId: run.id
    }
  });
  const revision = chatSession.messages[chatSession.messages.length - 1].card;
  revision.revisionSignature = planScopeSignature(revision);
  renderAll();
  state.researchThreadKey = `plan:${planId}`;
  openResearchPlanPage(planId);
}

// 预览和下载使用同一份交付文件，不用研究摘要冒充文件内容。
function researchReportUrl(file) {
  return `assets/reports/${encodeURIComponent(file.name)}`;
}

function researchReportCard(file, index) {
  const slides = file.kind === '演示文稿';
  const format = file.name.match(/\.([a-z0-9]+)$/i)?.[1].toUpperCase();
  return `<div class="report-file-card">
    <button type="button" class="report-file-open" data-report-preview="${index}" aria-label="预览 ${escapeHtml(file.name)}">
      <span class="report-file-icon${slides ? ' slides' : ''}" aria-hidden="true">${uiIcon(slides ? 'slides' : 'file')}</span>
      <span class="report-file-copy">
        <strong>${escapeHtml(file.name)}</strong>
        <small>${escapeHtml(file.kind || '报告')}${format ? ` · ${escapeHtml(format)}` : ''}</small>
      </span>
    </button>
    <a class="report-file-download" href="${escapeHtml(researchReportUrl(file))}" download="${escapeHtml(file.name)}" aria-label="下载 ${escapeHtml(file.name)}" title="下载文件">
      ${uiIcon('download')}
    </a>
  </div>`;
}

function researchReportFiles(session) {
  return Array.isArray(session?.reportFiles)
    ? session.reportFiles.filter(file => typeof file?.name === 'string' && file.name.trim())
    : [];
}

function researchReportList(session) {
  const files = researchReportFiles(session);
  if (!files.length) return '';
  return `<div class="report-file-list" role="group" aria-label="报告文件" data-report-run="${escapeHtml(session.id)}">${files.map(researchReportCard).join('')}</div>`;
}

function bindResearchReportPreviews(root) {
  root.querySelectorAll('[data-report-run]').forEach(list => {
    const run = state.researchSessions.find(session => session.id === list.dataset.reportRun);
    const files = researchReportFiles(run);
    list.querySelectorAll('[data-report-preview]').forEach(button => {
      button.addEventListener('click', () => openResearchReportPreview(run, files[Number(button.dataset.reportPreview)]));
    });
  });
}

async function reportReadingText(file) {
  const bundled = typeof REPORT_PREVIEW_SOURCES !== 'undefined' && REPORT_PREVIEW_SOURCES[file.name];
  let html = bundled;
  if (typeof html !== 'string') {
    const response = await fetch(researchReportUrl(file));
    if (!response.ok) throw new Error('Report unavailable');
    html = await response.text();
  }
  // Read the document as text, never insert the file's scripts or styles into the app.
  const doc = new DOMParser().parseFromString(html, 'text/html');
  doc.body.querySelectorAll('script,style,noscript,template').forEach(el => el.remove());
  doc.body.querySelectorAll('br,h1,h2,h3,h4,p,li,section,header,footer,tr').forEach(el => {
    el.before('\n');
    el.after('\n');
  });
  doc.body.querySelectorAll('td,th').forEach(el => el.after('  '));
  return doc.body.textContent.split(/\n+/).map(line => line.trim()).filter(Boolean).join('\n\n');
}

async function openResearchReportPreview(run, file) {
  if (!run || !file) return showToast('这份研究资料已不可用');
  const fromResearch = document.getElementById('page-research').classList.contains('active');
  const originScrollId = fromResearch ? 'researchPageBody' : 'chatScroll';
  const preview = {
    name: file.name, folder: file.kind || '报告', source: '研究交付文件', updatedAt: run.updatedAt,
    status: 'processing', preview: '正在读取文件…',
    sourceRef: { type: 'report', runId: run.id, name: file.name, path: `研究资料/${run.subject}/${file.name}` },
    returnRunId: fromResearch ? state.researchReadingId : null,
    returnThread: fromResearch ? state.researchThreadKey : null,
    parentThread: fromResearch ? state.researchParentThread : null,
    listNav: fromResearch ? state.researchListNav : null,
    originScrollId, scrollTop: document.getElementById(originScrollId).scrollTop
  };
  state.reportPreview = preview;
  switchTab('memory');
  document.querySelector('#page-memory > .scroll-body').scrollTop = 0;
  document.getElementById('btnKnowledgeBack').focus({ preventScroll: true });
  try {
    preview.preview = await reportReadingText(file);
    preview.status = 'ready';
  } catch {
    preview.preview = '未能读取这份文件。请返回文件卡重试或下载原文件。';
    preview.status = 'unavailable';
  }
  if (state.reportPreview === preview) renderKnowledgePage();
}

// 推送展开的原文与结果页共用一份正文，不把附件内容当作另一篇原文。
function researchOriginal(session) {
  const text = value => typeof value === 'string' ? value.trim() : '';
  const paragraphs = Array.isArray(session.resultParagraphs) ? session.resultParagraphs.map(text).filter(Boolean) : [];
  const sections = Array.isArray(session.sections) ? session.sections.filter(section => text(section?.text)) : [];
  const hasBody = paragraphs.length > 0 || sections.length > 0 || !!text(session.detail);
  if (!paragraphs.length) {
    const lead = text(session.detail) || text(session.summary) || text(session.line);
    if (lead) paragraphs.push(lead);
  }
  const first = paragraphs[0] || text(sections[0]?.text);
  const html = paragraphs.map(p => `<p class="research-page-lead">${escapeHtml(p)}</p>`).join('') +
    sections.map(s => `<section class="research-page-section">
      ${s.label ? `<div class="record-detail-label">${escapeHtml(s.label)}</div>` : ''}
      <p>${escapeHtml(s.text)}</p></section>`).join('');
  // 分节、多段即为正文；旧记录只有一个长字符串时也提供阅读入口。
  const long = hasBody && (sections.length > 0 || paragraphs.length > 1 || first.length > 80 || /\n\s*\n/.test(first));
  return { first, html, long, distinct: hasBody && (long || first !== text(session.summary)) };
}

function renderResearchPage() {
  if (state.researchListNav?.atList) return renderResearchList();
  if (state.researchThreadKey) return renderResearchConversation();
  if (state.researchPlanMsgId) {
    renderResearchPlanPage();
    return;
  }
  const session = (state.researchSessions || []).find(item => item.id === state.researchReadingId);
  const body = document.getElementById('researchPageBody');
  if (!session || !body) return;
  const pageTitle = researchCardTitle(session.id, session.subject || researchTopicTitle(session.researchId));
  const titleEl = document.getElementById('researchPageTitle');
  if (titleEl) {
    titleEl.textContent = pageTitle;
    titleEl.title = pageTitle;
  }
  const reportList = researchReportList(session);
  const resultBody = researchOriginal(session).html;
  const points =
    session.status !== 'done' && session.plans?.length
      ? `<ul class="push-points">${session.plans.map(item => `<li>${escapeHtml(item)}</li>`).join('')}</ul>`
      : '';
  const feedback =
    session.status === 'done'
      ? session.choice
        ? `<p class="kb-inline-note">${session.choice === 'useful' ? '已记下，你觉得有用。' : '已记下，以后同类会少出现。'}</p>`
        : `<div class="card-btn-row">
         <button type="button" class="btn-solid-sm" id="btnResearchUseful">有用</button>
         <button type="button" class="btn-outline-sm" id="btnResearchUseless">没用</button>
       </div>`
      : '';
  const reviseBtn =
    session.status === 'done' || session.status === 'running'
      ? `<button type="button" class="btn-outline-sm" id="btnResearchReviseScope">调整范围再查</button>`
      : '';
  body.innerHTML = `
    <h2 class="record-page-title">${escapeHtml(pageTitle)}</h2>
    ${resultBody}
    ${reportList}
    ${points}
    ${renderResearchFollowupPanel(session)}
    <div class="research-page-feedback">${feedback}${reviseBtn ? `<div class="card-btn-row research-page-revise">${reviseBtn}</div>` : ''}</div>
  `;
  bindResearchAskDock({ key: session.id, run: session });
  bindResearchReportPreviews(body);
  body.querySelectorAll('[data-chat-open-research]').forEach(btn => {
    btn.addEventListener('click', () => openResearchPage(btn.dataset.chatOpenResearch));
  });
  body.querySelectorAll('[data-chat-open-kb]').forEach(btn => {
    btn.addEventListener('click', () => {
      state.knowledgeScreen = 'home';
      state.knowledgePreviewId = btn.dataset.chatOpenKb;
      switchTab('memory');
      renderKnowledgePage();
    });
  });
  document.getElementById('btnResearchReviseScope')?.addEventListener('click', () => queueReviseResearchPlan(session));
  document.getElementById('btnResearchUseful')?.addEventListener('click', () => chooseResearchSession(session, true));
  document.getElementById('btnResearchUseless')?.addEventListener('click', () => chooseResearchSession(session, false));
  if (state.researchThreadStickBottom) {
    scrollResearchThreadToBottom();
    state.researchThreadStickBottom = false;
  }
}

function openResearchPage(id, opts = {}) {
  migrateResearchRuns(state.researchSessions);
  const session = (state.researchSessions || []).find(item => item.id === id);
  if (!session) return;
  if (session.status === 'needs_clarification' && researchOwnerId(session) === getActiveSession().id) return openResearchConversation(id);
  if (session.status !== 'done' && session.status !== 'running') return;
  if (state.researchListNav) state.researchListNav.atList = false;
  state.researchReadingId = id;
  state.researchParentThread = document.getElementById('page-research').classList.contains('active') ? state.researchThreadKey : null;
  state.researchThreadKey = null;
  state.researchPlanMsgId = null;
  state.recordReturnTab = 'chat';
  if (opts.scroll === 'bottom') state.researchThreadStickBottom = true;
  renderResearchPage();
  const researchBody = document.getElementById('researchPageBody');
  if (researchBody && opts.scroll !== 'bottom') researchBody.scrollTop = 0;
  showResearchScreen();
}

function closeResearchPage() {
  if (state.researchParentThread) return openResearchConversation(state.researchParentThread);
  if (state.researchListNav && !state.researchListNav.atList) return openResearchList(true);
  const returnToClock = !!state.researchListNav;
  state.researchThreadKey = null;
  state.researchReadingId = null;
  state.researchPlanMsgId = null;
  const dock = document.getElementById('researchPageActions');
  if (dock) dock.innerHTML = '';
  document.getElementById('phoneFrame')?.classList.remove('record-detail-open');
  switchTab(state.recordReturnTab || 'chat');
  if (returnToClock) document.getElementById('btnResearchClock').focus({ preventScroll: true });
}

const CONNECT_OFFER = [
  { id: 'conn-calendar', title: '谷歌日历', desc: '日程、还款日和到期提醒', icon: 'calendar' },
  { id: 'conn-zoom', title: 'Zoom', desc: '会议议程。录音转写会先告诉你', icon: 'meeting' },
  { id: 'conn-mail', title: '谷歌邮箱', desc: '会前邮件和需要跟进的来信', icon: 'mail' },
  { id: 'conn-plaid', title: 'Plaid', desc: '证券与银行账户只读。不能交易', icon: 'plaid' }
];

function runClarifyMessage(run) {
  if (!run?.clarification) return null;
  return { id: run.id, card: run.clarification, ownerRun: run };
}

function isResearchClarifyOpen(run) {
  const card = run?.clarification;
  if (!run?.id || !card) return false;
  if (state.researchClarifyOpen?.[run.id]) return true;
  if (card.status === 'editing') return true;
  if ((card.index || 0) > 0) return true;
  return !!(card.answers && Object.keys(card.answers).length);
}

function renderResearchQuestionChoices(msg) {
  const c = msg.card;
  const question = c.questions[c.index] || c.questions[0];
  if (!question) return '';
  if (c.status === 'editing') {
    return `
      <div class="rich-card-title">${escapeHtml(question.title)}</div>
      <p class="rich-card-desc">你直接说这一题要改成什么。</p>
      <div class="card-btn-row">
        <button type="button" class="btn-outline-sm" data-research-skip="${msg.id}">跳过</button>
      </div>`;
  }
  const picked = c.picked || question.suggestedId;
  const last = c.index >= c.questions.length - 1;
  const options = (question.options || []).map((option, index) => `
    <button type="button" class="research-option ${option.id === picked ? 'selected' : ''}" data-research-pick="${msg.id}" data-option="${option.id}">
      <span class="research-option-key">${String.fromCharCode(65 + index)}</span>
      <span>${escapeHtml(option.label)}</span>
    </button>
  `).join('');
  return `
    <div class="rich-card-title">${escapeHtml(question.title)}</div>
    ${question.suggest ? `<p class="rich-card-desc">建议：${escapeHtml(question.suggest)}</p>` : ''}
    <div class="research-options">${options}</div>
    <div class="card-btn-row">
      <button type="button" class="btn-solid-sm" data-research-next="${msg.id}">${last ? '就按这些' : '下一题'}</button>
      <button type="button" class="btn-outline-sm" data-research-skip="${msg.id}">跳过</button>
    </div>`;
}

// 只在流中保存来源引用。卡片内容、附件和按钮始终读取最新业务状态。
function deliverChatPush(chat, key, { replace = false } = {}) {
  if (!chat) return;
  const index = chat.messages.findIndex(msg => msg.pushKey === key);
  if (index >= 0) {
    if (!replace) return;
    chat.messages.splice(index, 1);
  }
  chat.messages.push({ id: `push-${key}`, pushKey: key, role: 'assistant', time: nowTimeStr() });
}

function renderChatPushes() {
  const box = document.getElementById('chatPushOpening');
  const liveCards = new Map();
  if (!box) return liveCards;
  if (!isPersonalSession()) {
    box.innerHTML = `<p class="push-intro">这位客户的对话只使用他的档案。你自己的提醒在个人对话里。</p>`;
    return liveCards;
  }
  const connectIcons = {
    calendar: '<svg viewBox="0 0 48 48" aria-hidden="true"><path fill="#4285F4" d="M38 8H10a4 4 0 0 0-4 4v28a4 4 0 0 0 4 4h28a4 4 0 0 0 4-4V12a4 4 0 0 0-4-4z"/><path fill="#fff" d="M10 18h28v18H10z"/><path fill="#1967D2" d="M16 6h4v6h-4zm12 0h4v6h-4z"/><text x="24" y="32" text-anchor="middle" font-size="13" font-weight="700" fill="#4285F4" font-family="Arial,sans-serif">31</text></svg>',
    mail: '<svg viewBox="0 0 48 48" aria-hidden="true"><path fill="#4285F4" d="M6 14v20a4 4 0 0 0 4 4h28a4 4 0 0 0 4-4V14L24 28z"/><path fill="#34A853" d="M42 14 24 28 6 14l6-6h24z"/><path fill="#FBBC04" d="M6 34V14l8 8z"/><path fill="#EA4335" d="M42 34V14l-8 8z"/></svg>',
    meeting: '<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22" fill="#2D8CFF"/><path fill="#fff" d="M13 18.2A2.2 2.2 0 0 1 15.2 16h11.1a2.2 2.2 0 0 1 2.2 2.2v11.6a2.2 2.2 0 0 1-2.2 2.2H15.2A2.2 2.2 0 0 1 13 29.8V18.2z"/><path fill="#fff" d="M30.2 21.2 36 17.6v12.8l-5.8-3.6v-5.6z"/></svg>',
    plaid: '<img src="assets/plaid-logo.svg" alt="" />'
  };
  const invitation = text => `<div class="msg-row assistant connect-invite"><p class="msg-bubble">${escapeHtml(text)}</p></div>`;
  const connectHtml = connectorPromptDone() ? '' : `
    <article class="push-card">
      <div class="connect-offer">
        <div class="connect-offer-head">
          <span>连接你的工作数据</span>
          <span>可选，可随时断开</span>
        </div>
        ${CONNECT_OFFER.map(item => {
          const conn = state.connectors.find(c => c.id === item.id);
          const on = !!conn?.connected;
          return `
            <div class="connect-row">
              <span class="connect-icon-brand">${connectIcons[item.icon]}</span>
              <span class="connect-copy">
                <span class="connect-name">${item.title}</span>
                <span class="connect-desc">${item.desc}</span>
              </span>
              <label class="switch">
                <input type="checkbox" aria-label="连接${item.title}" data-onboard-conn="${item.id}" ${on ? 'checked' : ''} />
                <span class="slider"></span>
              </label>
            </div>
          `;
        }).join('')}
        <div class="connect-offer-footer"><small>以后可在「关于我」管理</small><button type="button" class="btn-outline-sm" data-finish-connect>完成</button></div>
      </div>
    </article>
  `;
  const bindConnectOffers = () => {
    box.querySelector('[data-finish-connect]')?.addEventListener('click', finishConnectorPrompt);
    box.querySelectorAll('[data-onboard-conn]').forEach(input => {
      input.addEventListener('change', () => {
        const conn = state.connectors.find(item => item.id === input.dataset.onboardConn);
        if (!conn) return;
        conn.connected = input.checked;
        conn.lastSync = conn.connected ? '刚刚授权同步' : '已断开';
        if (conn.connected && conn.id === 'conn-mail') {
          conn.summary = '已连接邮箱 · 会前邮件和需要跟进的来信';
        }
        if (conn.connected && conn.id === 'conn-plaid') {
          conn.summary = '已连接 Plaid · 证券与银行账户只读';
        }
        const label = CONNECT_OFFER.find(item => item.id === conn.id)?.title || conn.name;
        logAudit('授权', `${conn.connected ? '开启' : '断开'}「${conn.name}」数据授权`, conn.connected ? '已允许读取，可随时断开' : '已停止同步，后续建议将排除该来源', '依据：首次进入时的连接开关');
        showToast(conn.connected ? `已连上${label}` : `已断开${label}`);
        if (connectorPromptDone()) finishConnectorPrompt();
      });
    });
  };
  liveCards.connectBlock = '';
  liveCards.bindConnect = bindConnectOffers;

  if (needsGreetingName()) {
    const input = document.getElementById('chatInput');
    if (input) input.placeholder = NAME_PLACEHOLDER;
    box.innerHTML = `
      ${invitation('你好，我是 Lumi。')}
      <article class="push-card push-card-greeting">
        <p class="push-lead">先认识一下。我以后怎么称呼你？</p>
        <form class="push-name-form" id="greetingNameForm">
          <input id="greetingNameInput" type="text" maxlength="12" placeholder="输入你的称呼" autocomplete="off" />
          <button type="submit" class="btn-solid-sm">就这样叫</button>
        </form>
        <button type="button" class="greeting-skip" id="btnSkipGreeting">以后再说</button>
      </article>
    `;
    box.querySelector('#greetingNameForm').addEventListener('submit', e => {
      e.preventDefault();
      acceptGreetingName(box.querySelector('#greetingNameInput').value);
    });
    box.querySelector('#btnSkipGreeting').addEventListener('click', skipGreetingName);
    return liveCards;
  }
  const namedInput = document.getElementById('chatInput');
  if (namedInput && namedInput.placeholder === NAME_PLACEHOLDER) namedInput.placeholder = COMPOSER_PLACEHOLDER;
  const chat = getActiveSession();
  const decisions = state.tasks.filter(t => t.status === 'needs_confirm' && (!t.pushSessionId || t.pushSessionId === chat.id));
  const briefs = state.recommendations.filter(r => {
    if (r.dismissed || r.useful || r.converted) return false;
    if (!r.relatedTaskId) return true;
    const related = state.tasks.find(t => t.id === r.relatedTaskId);
    return !related || related.status !== 'needs_confirm';
  });
  const research = (state.researchSessions || []).filter(run => researchOwnerId(run) === chat.id && !chat.researchCardEdits?.[run.id]?.deleted);
  const researchRunning = researchRunningForPush(research);
  const researchCards = research.filter(s => {
    if (s.status === 'needs_confirm' || s.status === 'needs_clarification' || s.status === 'failed') return true;
    return s.status === 'done' && !s.dismissed && !s.useful && !s.choice;
  });
  const researchBadge = '<span class="push-research-mark">Research</span>';
  const expandedOriginals = new Set(Array.from(document.querySelectorAll('#chatScroll details[data-original-run][open]'), el => el.dataset.originalRun));
  const researchSummary = session => {
    const cardTitle = escapeHtml(researchCardTitle(session.id, session.subject));
    const body =
      session.status === 'running'
        ? session.line || ''
        : session.detail || session.line || '';
    const points = session.plans?.length
      ? `<ul class="push-points">${session.plans.map(item => `<li>${escapeHtml(item)}</li>`).join('')}</ul>`
      : '';
    if (session.status === 'done') {
      const files = researchReportList(session);
      const original = researchOriginal(session);
      const title = `<p class="push-lead"><button type="button" class="research-plan-open" data-research-read="${escapeHtml(session.id)}"
        aria-label="打开研究：${cardTitle}">${cardTitle}</button></p>`;
      let reading;
      if (files && original.distinct) {
        reading = `<details class="push-original" data-original-run="${escapeHtml(session.id)}"${expandedOriginals.has(session.id) ? ' open' : ''}>
          <summary><span class="push-research-body push-original-excerpt">${escapeHtml(original.first)}</span>
            <span class="push-research-meta push-original-expand">展开原文 ▾</span>
            <span class="push-research-meta push-original-collapse">收起原文 ▴</span></summary>
          <div class="push-original-text">${original.html}</div>
        </details>`;
      } else {
        const preview = original.long ? (session.summary || original.first) : original.first;
        reading = `${preview ? `<p class="push-research-body${original.long ? ' push-original-excerpt' : ''}">${escapeHtml(preview)}</p>` : ''}
          ${!files && original.long ? `<button type="button" class="push-research-meta push-original-link" data-research-read="${escapeHtml(session.id)}">查看原文 ›</button>` : ''}`;
      }
      return `
        <article class="push-card push-card-research">
          ${researchBadge}
          ${title}
          ${reading}
          ${files}
        </article>
      `;
    }
    if (session.status === 'failed') {
      return `
        <article class="push-card push-card-research">
          ${researchBadge}
          <p class="push-lead"><button type="button" class="research-plan-open" data-research-read="${escapeHtml(session.id)}" aria-label="打开研究：${cardTitle}">${cardTitle}</button></p>
          <p class="push-research-body">${escapeHtml(session.line || '这次没查成。可以再试一次，还是这一次研究。')}</p>
          <div class="push-actions">
            <button type="button" class="btn-solid-sm" data-research-retry="${session.id}">再试一次</button>
          </div>
        </article>
      `;
    }
    if (session.status === 'needs_confirm') {
      return `
        <article class="push-card push-card-research">
          ${researchBadge}
          <p class="push-lead">${cardTitle}</p>
          ${body ? `<p class="push-research-body">${escapeHtml(body)}</p>` : ''}
          ${points}
          <div class="push-actions">
            <button type="button" class="btn-solid-sm" data-research-start="${session.id}">按这个开始</button>
            <button type="button" class="btn-outline-sm" data-research-push-skip="${session.id}">这次先不开始</button>
          </div>
        </article>
      `;
    }
    if (session.status === 'needs_clarification') {
      const clarifyMsg = runClarifyMessage(session);
      const question = clarifyMsg?.card?.questions?.[clarifyMsg.card.index || 0];
      const clarifyLead = '这项研究还有问题需要你确认，答完再开始查。';
      const hasOptions = !!(clarifyMsg && question?.options?.length && clarifyMsg.card.status !== 'confirmed');
      const open = hasOptions && isResearchClarifyOpen(session);
      const head = `
            ${researchBadge}
            <p class="push-lead"><button type="button" class="research-plan-open" data-research-read="${escapeHtml(session.id)}" aria-label="打开研究：${cardTitle}">${cardTitle}</button></p>
            <p class="push-research-body">${clarifyLead}</p>`;
      if (hasOptions && open) {
        const total = clarifyMsg.card.questions.length;
        const step = (clarifyMsg.card.index || 0) + 1;
        return `
          <article class="push-card push-card-research">
            ${head}
            <p class="push-clarify-step">第 ${step} 题 / 共 ${total} 题</p>
            ${renderResearchQuestionChoices(clarifyMsg)}
          </article>
        `;
      }
      return `
        <article class="push-card push-card-research">
          ${head}
          <div class="push-actions">
            <button type="button" class="btn-solid-sm" ${hasOptions ? `data-research-clarify-open="${escapeHtml(session.id)}"` : `data-research-read="${escapeHtml(session.id)}"`}>继续澄清</button>
          </div>
        </article>
      `;
    }
    return `
      <article class="push-card push-card-research">
        <button type="button" class="research-plan-open" data-research-read="${session.id}">
          ${researchBadge}
          <p class="push-lead">${cardTitle}</p>
          ${body ? `<p class="push-research-body">${escapeHtml(body)}</p>` : ''}
          ${points}
          <span class="push-research-meta">${escapeHtml(researchStatusLabel(session))}</span>
        </button>
      </article>
    `;
  };
  const decisionCard = t => `
    <article class="push-card">
      ${pushMark(t.pushKind || 'user')}
      <p class="push-lead">${escapeHtml(t.pauseReason || t.title)}</p>
      <div class="push-actions">
        <button type="button" class="btn-solid-sm" data-push-continue="${t.id}">继续</button>
        <button type="button" class="btn-outline-sm" data-push-adjust="${t.id}">调整</button>
        <button type="button" class="btn-outline-sm" data-push-skip="${t.id}">这次不用</button>
      </div>
    </article>
  `;

  const briefCard = r => `
    <article class="push-card">
      ${pushMark(r.pushKind || 'event')}
      <p class="push-lead">${escapeHtml(r.title)}</p>
      ${r.plans?.length ? `<ul class="push-points">${r.plans.map(p => `<li>${escapeHtml(p)}</li>`).join('')}</ul>` : ''}
      <div class="push-actions">
        <button type="button" class="push-vote" data-push-useful="${r.id}" aria-label="有用">
          <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M2 21h4V9H2v12zm20-11a2 2 0 0 0-2-2h-6.31l.95-4.57.03-.32a1.5 1.5 0 0 0-.44-1.06L13.17 1 7.59 6.59A2 2 0 0 0 7 8v11a2 2 0 0 0 2 2h9a2 2 0 0 0 1.84-1.22l3.02-7.05c.09-.23.14-.47.14-.73v-2z"/></svg>
          <span>有用</span>
        </button>
        <button type="button" class="push-vote" data-push-useless="${r.id}" aria-label="没用">
          <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M22 3h-4v12h4V3zM2 13a2 2 0 0 0 2 2h6.31l-.95 4.57-.03.32c-.05.36.08.73.35 1l1.06 1.06 5.58-5.59A2 2 0 0 0 17 16V5a2 2 0 0 0-2-2H6a2 2 0 0 0-1.84 1.22L1.14 11.27A2 2 0 0 0 1 12v2z"/></svg>
          <span>没用</span>
        </button>
      </div>
    </article>
  `;

  const cards = new Map([
    ...[...researchRunning, ...researchCards].map(r => [`research:${r.id}`, researchSummary(r)]),
    ...decisions.map(t => [`decision:${t.id}`, decisionCard(t)]),
    ...briefs.map(r => [`brief:${r.id}`, briefCard(r)])
  ]);
  const inStream = new Set(chat.messages.filter(m => m.pushKey).map(m => m.pushKey));
  const opening = [];
  // 第一次展示时固定这批更新。后到的不同类型卡片都在抵达位置出现。
  if (state.demoPushesOpen && !chat.openingPushKeys) chat.openingPushKeys = [...cards.keys()];
  for (const [key, html] of cards) {
    if (inStream.has(key)) liveCards.set(key, html);
    else if (state.demoPushesOpen) {
      if (chat.openingPushKeys.includes(key)) opening.push(html);
      else {
        deliverChatPush(chat, key);
        liveCards.set(key, html);
      }
    }
  }
  box.innerHTML = (opening.length > 1 ? '<h2 class="push-group-title">给你的更新</h2>' : '') + opening.join('');
  liveCards.connectBlock = connectHtml
    ? invitation(savedGreetingName() ? `${dayGreeting()}，${savedGreetingName()}。要不要先连上你常用的应用？` : `${dayGreeting()}。要不要先连上你常用的应用？`) + connectHtml
    : '';

  bindPushActions(box);
  bindChatCardEvents(box);
  return liveCards;
}

function bindPushActions(box) {
  box.querySelectorAll('[data-research-start]').forEach(btn => {
    btn.addEventListener('click', () => {
      startResearchSession((state.researchSessions || []).find(item => item.id === btn.dataset.researchStart));
    });
  });
  box.querySelectorAll('[data-research-push-skip]').forEach(btn => {
    btn.addEventListener('click', () => {
      skipResearchSession((state.researchSessions || []).find(item => item.id === btn.dataset.researchPushSkip));
    });
  });
  box.querySelectorAll('[data-research-retry]').forEach(btn => {
    btn.addEventListener('click', () => {
      retryResearchSession((state.researchSessions || []).find(item => item.id === btn.dataset.researchRetry));
    });
  });
  box.querySelectorAll('[data-research-clarify-open]').forEach(btn => {
    btn.addEventListener('click', () => {
      (state.researchClarifyOpen ||= {})[btn.dataset.researchClarifyOpen] = true;
      renderAll();
    });
  });
  box.querySelectorAll('[data-research-read]').forEach(btn => {
    btn.addEventListener('click', () => openResearchPage(btn.dataset.researchRead));
  });
  bindResearchReportPreviews(box);
  box.querySelectorAll('[data-research-push-detail]').forEach(btn => {
    btn.addEventListener('click', () => openResearchScopeSheet(btn.dataset.researchPushDetail));
  });

  box.querySelectorAll('[data-push-continue]').forEach(btn => {
    btn.addEventListener('click', () => settleWatch(btn.dataset.pushContinue, 'accept'));
  });
  box.querySelectorAll('[data-push-skip]').forEach(btn => {
    btn.addEventListener('click', () => settleWatch(btn.dataset.pushSkip, 'skip'));
  });
  box.querySelectorAll('[data-push-adjust]').forEach(btn => {
    btn.addEventListener('click', () => openTaskDetailSheet(btn.dataset.pushAdjust));
  });
  box.querySelectorAll('[data-push-useful]').forEach(btn => {
    btn.addEventListener('click', () => {
      const rec = state.recommendations.find(item => item.id === btn.dataset.pushUseful);
      if (!rec || rec.useful || rec.choice) return;
      rec.useful = true;
      recordPushChoice(rec, true);
      if (rec.relatedTaskId) {
        const related = state.tasks.find(item => item.id === rec.relatedTaskId);
        if (related) {
          related.logs.unshift({
            time: `今天 ${nowTimeStr()}`,
            level: 'sage',
            text: `你觉得这条推送有用，已记在你的选择里。`
          });
        }
      }
      if (rec.noteContent) {
        const self = state.clients.find(c => c.id === 'self') || state.clients[0];
        if (state.settings.knowledgeAutoSave) {
          addKnowledgeFile({
            id: `kb-${rec.id}`,
            folder: '研究',
            name: `${rec.title.slice(0, 22)}.md`,
            kind: 'research',
            status: 'ready',
            source: '研究报告 · 你标了有用',
            updatedAt: `今天 ${nowTimeStr()}`,
            preview: rec.noteContent
          });
        }
        self.memories.unshift({
          id: `mem-${Date.now()}-note`,
          category: 'holding',
          title: '投资笔记 · 英伟达 Q4 逻辑复核',
          content: rec.noteContent,
          source: '主动推送记下',
          refs: 1,
          updatedAt: '今天',
          enabled: true,
          history: [{ time: `今天 ${nowTimeStr()}`, action: '新增', operator: '我本人', before: '', after: rec.noteContent }]
        });
      }
      showToast(state.settings.knowledgeAutoSave && rec.noteContent ? '已记入你的选择，并收入知识库' : '已记入你的选择');
      renderAll();
    });
  });
  box.querySelectorAll('[data-push-useless]').forEach(btn => {
    btn.addEventListener('click', () => {
      const rec = state.recommendations.find(item => item.id === btn.dataset.pushUseless);
      if (!rec || rec.choice) return;
      rec.dismissed = true;
      recordPushChoice(rec, false);
      showToast('已记入你的选择');
      renderAll();
    });
  });
}

function renderChatPage() {
  const liveCards = renderChatPushes();

  const memoryBar = document.getElementById('memoryContextBar');
  const pillsEl = document.getElementById('memoryContextPills');
  const titleEl = document.getElementById('memoryContextTitle');
  const profileBtn = document.getElementById('btnSessionClientProfile');
  profileBtn.classList.add('hidden');
  profileBtn.onclick = null;
  pillsEl.innerHTML = '';

  if (state.globalMemoryEnabled) {
    memoryBar.classList.add('hidden');
  } else {
    memoryBar.classList.remove('hidden');
    titleEl.textContent = '已关闭自动对齐';
    pillsEl.innerHTML = `<button class="memory-mini-pill muted" data-goto-settings="1">去设置开启</button>`;
    pillsEl.querySelector('[data-goto-settings]').addEventListener('click', () => openSettings('chat', 'assistant'));
  }

  // 3. 对话流消息渲染
  const session = getActiveSession();
  ensureOnboardingHistory(session);
  const stream = document.getElementById('chatStream');
  const visibleMessages = session.messages.filter(
    msg => !isResearchThreadOnlyMessage(msg) && msg.card?.type !== 'research_done_notice' && (!msg.pushKey || liveCards.has(msg.pushKey))
  );
  let streamHtml = '';
  let connectPlaced = false;
  const connectBlock = liveCards.connectBlock || '';
  visibleMessages.forEach(msg => {
    streamHtml += msg.pushKey ? liveCards.get(msg.pushKey) : renderChatMessage(msg);
    if (connectBlock && msg.id === 'onboard-a2') {
      streamHtml += connectBlock;
      connectPlaced = true;
    }
  });
  if (connectBlock && !connectPlaced) streamHtml += connectBlock;
  stream.innerHTML = streamHtml;
  bindChatCardEvents(stream);
  bindPushActions(stream);
  liveCards.bindConnect?.(stream);
  const composer = document.getElementById('chatInput');
  if (composer && !needsGreetingName()) {
    const askingTask = session.messages.some(item => item.card?.type === 'task_clarify' && item.card.status === 'pending');
    composer.placeholder = askingTask ? '自定义描述...' : COMPOSER_PLACEHOLDER;
  }
  // 仅在有新消息时滚到底部；首次进入/切换会话停留在顶部，让 Lumi 形象可见
  const scroller = document.getElementById('chatScroll');
  const prev = renderChatPage._counts || (renderChatPage._counts = {});
  const prevCount = prev[session.id];
  if (prevCount !== undefined && visibleMessages.length > prevCount) {
    requestAnimationFrame(() => {
      scroller.scrollTop = scroller.scrollHeight;
    });
  } else if (prevCount === undefined) {
    scroller.scrollTop = 0;
  }
  prev[session.id] = visibleMessages.length;
}

// Lumi 3D 动态形象：指针/触摸倾斜、点击互动、思考状态
function initLumiAvatar() {
  const stage = document.getElementById('lumiStage');
  const avatar = document.getElementById('lumiAvatar3d');
  if (!stage || !avatar) return;

  const MAX_TILT = 16;

  function tiltFrom(clientX, clientY) {
    const rect = stage.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    // 以屏幕距离归一化，距离越远倾斜越明显但有上限
    const dx = Math.max(-1, Math.min(1, (clientX - cx) / 260));
    const dy = Math.max(-1, Math.min(1, (clientY - cy) / 260));
    stage.style.setProperty('--ry', `${(dx * MAX_TILT).toFixed(2)}deg`);
    stage.style.setProperty('--rx', `${(-dy * MAX_TILT).toFixed(2)}deg`);
    stage.style.setProperty('--hx', `${(50 + dx * 28).toFixed(1)}%`);
    stage.style.setProperty('--hy', `${(40 + dy * 28).toFixed(1)}%`);
  }

  function resetTilt() {
    stage.style.setProperty('--rx', '0deg');
    stage.style.setProperty('--ry', '0deg');
    stage.style.setProperty('--hx', '35%');
    stage.style.setProperty('--hy', '25%');
  }

  document.addEventListener('mousemove', e => {
    if (state.activeTab !== 'chat') return;
    tiltFrom(e.clientX, e.clientY);
  });
  document.addEventListener('mouseleave', resetTilt);

  const phone = document.getElementById('phoneFrame');
  phone.addEventListener(
    'touchmove',
    e => {
      if (state.activeTab !== 'chat' || !e.touches[0]) return;
      tiltFrom(e.touches[0].clientX, e.touches[0].clientY);
    },
    { passive: true }
  );
  phone.addEventListener('touchend', resetTilt);

  const greetings = [
    '有事我会先告诉你，不用你来问',
    '今天也在认真守护你的待办和持仓哦',
    '想交代什么事？一句话告诉我就好',
    '你的偏好我都记着，不用重复说明啦'
  ];
  let greetIdx = 0;
  stage.addEventListener('click', () => {
    stage.classList.remove('is-bounce');
    void stage.offsetWidth; // 重启动画
    stage.classList.add('is-bounce');
    showToast(greetings[greetIdx % greetings.length]);
    greetIdx += 1;
  });
  stage.addEventListener('animationend', e => {
    if (e.animationName === 'lumiBounce') stage.classList.remove('is-bounce');
  });
}

function setLumiThinking(on) {
  state.lumiThinking = on;
  const stage = document.getElementById('lumiStage');
  if (stage) stage.classList.toggle('is-thinking', on);
  paintLumiStatus();
}

function chatSourceFileMark(name) {
  const lower = String(name || '').toLowerCase();
  if (lower.endsWith('.docx') || lower.endsWith('.doc')) return 'W';
  if (lower.endsWith('.pdf')) return 'PDF';
  if (lower.endsWith('.md')) return 'MD';
  return '·';
}

function renderChatSourceRef(sourceRef) {
  if (!sourceRef) return '';
  const mark = chatSourceFileMark(sourceRef.name);
  const attrs =
    sourceRef.type === 'report'
      ? `data-chat-open-report="${escapeHtml(sourceRef.runId)}" data-report-name="${escapeHtml(sourceRef.name)}"`
      : sourceRef.type === 'knowledge'
      ? `data-chat-open-kb="${escapeHtml(sourceRef.fileId)}"`
      : sourceRef.type === 'research'
      ? `data-chat-open-research="${escapeHtml(sourceRef.researchId)}"`
      : `data-chat-open-topic="${escapeHtml(sourceRef.topicId)}"`;
  return `
    <button type="button" class="chat-source-ref" ${attrs}>
      <span class="chat-source-file-mark" aria-hidden="true">${escapeHtml(mark)}</span>
      <span class="chat-source-path">${escapeHtml(sourceRef.path || sourceRef.name)}</span>
    </button>`;
}

function renderChatMessage(msg) {
  if (msg.card) {
    return `<div class="msg-row assistant">${renderRichCard(msg)}<span class="msg-time">${escapeHtml(msg.time)}</span></div>`;
  }
  const bubble = msg.sourceRef
    ? `<div class="msg-bubble msg-bubble-sourced">
         ${renderChatSourceRef(msg.sourceRef)}
         <p class="chat-source-question">${escapeHtml(msg.text)}</p>
       </div>`
    : `<div class="msg-bubble">${escapeHtml(msg.text)}</div>`;
  return `
    <div class="msg-row ${msg.role}">
      ${bubble}
      <span class="msg-time">${escapeHtml(msg.time)}</span>
    </div>
  `;
}

function renderRichCard(msg) {
  const c = msg.card;

  // 卡片 A：关键节点暂停确认卡
  if (c.type === 'confirm_node') {
    const task = state.tasks.find(t => t.id === c.taskId);
    if (!task) return '';
    const isResolved = task.status !== 'needs_confirm';
    return `
      <div class="chat-rich-card alert-card">
        <div class="rich-card-top">
          <span class="rich-tag alert">${uiIcon('alert')} 关键节点暂停 · 待确认</span>
          <span style="font-size:11px;color:var(--text-muted)">${task.type}</span>
        </div>
        <div class="rich-card-title">${task.title}</div>
        <div class="rich-card-desc">${task.pauseReason || '已触发关键监控条件，等待确认后继续。'}</div>
        <div class="card-btn-row">
          ${
            isResolved
              ? `<button class="btn-solid-sm done" disabled>✓ 已处理（当前：${STATUS_LABELS[task.status]}）</button>
                 <button class="btn-outline-sm" data-open-task="${task.id}">查看跟踪日志</button>`
              : `<button class="btn-solid-sm sage" data-resolve-task="${task.id}" data-action="continue">继续</button>
                 <button class="btn-outline-sm" data-resolve-task="${task.id}" data-action="adjust">调整</button>
                 <button class="btn-outline-sm" data-resolve-task="${task.id}" data-action="skip">这次不用</button>`
          }
        </div>
      </div>
    `;
  }

  // 卡片 B：创建任务前先确认信号、价位和盯守时长
  if (c.type === 'task_clarify') {
    if (c.status !== 'pending') {
      const rows = ['signal', 'level', 'duration']
        .map(key => c.answers?.[key])
        .filter(Boolean)
        .map(item => `<div class="rich-card-desc"><strong>${escapeHtml(item.label)}</strong>　${escapeHtml(item.desc || '')}</div>`)
        .join('');
      return `
        <div class="chat-rich-card">
          <div class="rich-card-top"><span class="rich-tag brand">任务确认</span></div>
          <div class="rich-card-title">${c.status === 'skipped' ? '这次先不创建' : '任务条件已经对齐'}</div>
          ${rows}
        </div>`;
    }
    const question = c.question;
    const options = question.options.map((option, index) => `
      <button type="button" class="task-ask-option" data-task-ask="${msg.id}" data-option="${option.id}">
        <span class="task-ask-index">${index + 1}</span>
        <span class="task-ask-copy">
          <span class="task-ask-label">${escapeHtml(option.label)}</span>
          <span class="task-ask-desc">${escapeHtml(option.desc)}</span>
        </span>
      </button>
    `).join('');
    return `
      <article class="chat-rich-card task-ask-card">
        <div class="task-ask-head">
          <div class="task-ask-title">${escapeHtml(question.title)}</div>
          <button type="button" class="task-ask-close" data-task-ask-close="${msg.id}" aria-label="关闭">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>
          </button>
        </div>
        <div class="task-ask-options">${options}</div>
      </article>`;
  }

  // 卡片 B：一句话下达任务自动拆解卡
  if (c.type === 'task_draft') {
    return `
      <div class="chat-rich-card warm-card">
        <div class="rich-card-top">
          <span class="rich-tag brand">${uiIcon('tasks')} 已自动拆解为长周期监控任务</span>
          <span style="font-size:11px;color:var(--text-muted)">后台持续运行</span>
        </div>
        <div class="rich-card-title">${c.title}</div>
        <div class="rich-meta-grid">
          <div>
            <div class="meta-cell-label">任务类型</div>
            <div class="meta-cell-val">${c.taskType}</div>
          </div>
          <div>
            <div class="meta-cell-label">监控周期</div>
            <div class="meta-cell-val">${c.frequency}</div>
          </div>
          <div style="grid-column:span 2">
            <div class="meta-cell-label">触发条件与预警</div>
            <div class="meta-cell-val">${c.condition}</div>
          </div>
          <div style="grid-column:span 2">
            <div class="meta-cell-label">关键节点暂停保护</div>
            <div class="meta-cell-val">${c.pausePolicy}</div>
          </div>
        </div>
        <div class="card-btn-row">
          ${
            c.createdTaskId
              ? `<button class="btn-solid-sm done" disabled>✓ 已开启后台守护</button>
                 <button class="btn-outline-sm" data-open-task="${c.createdTaskId}">查看任务与日志</button>`
              : `<button class="btn-solid-sm" data-confirm-draft="${msg.id}">一键开启监控</button>
                 <button class="btn-outline-sm" data-goto-tab="tasks">前往任务页</button>`
          }
        </div>
      </div>
    `;
  }

  if (c.type === 'research_question') {
    const total = c.questions.length;
    if (c.status === 'confirmed') {
      const rows = c.questions.map(question => {
        const answer = c.answers?.[question.id];
        return `<div class="rich-card-desc"><strong>${escapeHtml(question.planLabel)}</strong>　${escapeHtml(answer?.label || '你来判断')}</div>`;
      }).join('');
      return `
        <div class="chat-rich-card">
          <div class="rich-card-top">
            <span class="rich-tag brand">问题澄清</span>
            <span style="font-size:11px;color:var(--text-muted)">${total}/${total}</span>
          </div>
          <div class="rich-card-title">${escapeHtml(c.subject)}</div>
          ${rows}
        </div>`;
    }
    return `
      <div class="chat-rich-card">
        <div class="rich-card-top">
          <span class="rich-tag brand">问题澄清</span>
          <span style="font-size:11px;color:var(--text-muted)">${c.index + 1}/${total}</span>
        </div>
        ${renderResearchQuestionChoices(msg)}
      </div>`;
  }

  if (c.type === 'research_plan') {
    const preview = researchPlanPreview(c);
    const points = preview.plans.length
      ? `<ul class="push-points">${preview.plans.map(item => `<li>${escapeHtml(item)}</li>`).join('')}</ul>`
      : '';
    const actions =
      c.status === 'started'
        ? '<div class="push-actions"><button class="btn-solid-sm done" disabled>已开始查</button></div>'
        : c.status === 'skipped'
        ? '<div class="push-actions"><button class="btn-outline-sm done" disabled>这次先不开始</button></div>'
        : `<div class="push-actions">
           <button type="button" class="btn-solid-sm" data-research-plan="${msg.id}">按这个开始</button>
           <button type="button" class="btn-outline-sm" data-research-plan-skip="${msg.id}">这次先不开始</button>
         </div>`;
    return `
      <article class="push-card push-card-research">
        <button type="button" class="research-plan-open" data-open-research-plan="${msg.id}">
          <span class="push-research-mark">Research</span>
          <p class="push-lead">${escapeHtml(c.subject)}</p>
          ${preview.detail ? `<p class="push-research-body">${escapeHtml(preview.detail)}</p>` : ''}
          ${points}
          <span class="push-research-meta">查看计划 ›</span>
        </button>
        ${actions}
      </article>`;
  }

  if (c.type === 'create_client') {
    const rows = [
      ['称呼', c.name],
      ['情况', c.desc || '还没写'],
      ['先记下', c.note || '还没写']
    ];
    return `
      <div class="chat-rich-card">
        <div class="rich-card-top"><span class="rich-tag slate">客户资料</span></div>
        <div class="rich-card-title">给${escapeHtml(c.name)}建档</div>
        ${rows.map(([label, value]) => `<div class="rich-card-desc"><strong>${label}</strong>　${escapeHtml(value)}</div>`).join('')}
        <div class="card-btn-row">
          ${c.created === true
            ? `<button class="btn-solid-sm done" disabled>✓ 已建档</button>`
            : c.created === 'skipped'
            ? `<button class="btn-outline-sm done" disabled>先不建了</button>`
            : `<button class="btn-solid-sm" data-create-client="${msg.id}">就这样建</button>
               <button class="btn-outline-sm" data-skip-client="${msg.id}">先不建</button>`}
        </div>
      </div>`;
  }

  // 卡片 E：对话内容识别到客户，需用户确认后才记入档案
  if (c.type === 'client_attr') {
    const client = state.clients.find(x => x.id === c.clientId);
    const cname = client ? client.name : '该客户';
    if (c.status !== 'pending') {
      return `
      <div class="chat-rich-card">
        <div class="rich-card-top"><span class="rich-tag slate">${uiIcon('people')} 客户信息识别</span></div>
        <div class="rich-card-desc">${escapeHtml(c.resultText)}</div>
      </div>`;
    }
    return `
      <div class="chat-rich-card">
        <div class="rich-card-top">
          <span class="rich-tag slate">${uiIcon('people')} 识别到客户信息</span>
          <span style="font-size:11px;color:var(--text-muted);font-weight:600">需你确认后才记入</span>
        </div>
        <div class="rich-card-desc">这条内容看起来与「${escapeHtml(cname)}」相关，是否记入其档案的沟通纪要？</div>
        <div class="rec-plan-box"><div style="font-size:12.5px;line-height:1.6">${escapeHtml(c.sourceText)}</div></div>
        <div class="card-btn-row">
          <button class="btn-solid-sm" data-attr-confirm="${msg.id}">记入「${escapeHtml(cname)}」</button>
          <button class="btn-outline-sm" data-attr-other="${msg.id}">改为其他客户</button>
          <button class="btn-outline-sm" data-attr-self="${msg.id}">仅个人，不记入</button>
        </div>
      </div>`;
  }

  // 卡片 F：沟通 / 会议记录已保存
  if (c.type === 'communication_record') {
    const record = c.record;
    return `
      <div class="chat-rich-card communication-entry" data-comm-record="${msg.id}" tabindex="0" role="button">
        <div class="rich-card-top">
          <span class="rich-tag slate">${uiIcon('wave')} ${escapeHtml(record.type)}已保存</span>
          <span style="font-size:11px;color:var(--text-muted)">${escapeHtml(record.duration)} · ${c.clientName ? `「${escapeHtml(c.clientName)}」客户档案` : '个人记录'}</span>
        </div>
        <div class="rich-card-title">${escapeHtml(getRecordTitle(record))}</div>
        ${record.actions ? `<div class="rich-card-desc" style="white-space:pre-line">待办：${escapeHtml(record.actions)}</div>` : ''}
        ${record.notes ? `<div class="rich-card-desc">笔记：${escapeHtml(record.notes)}</div>` : ''}
      </div>`;
  }

  // 卡片 C：基于个人记忆的产品对比方案卡
  if (c.type === 'memory_compare') {
    return `
      <div class="chat-rich-card">
        <div class="rich-card-top">
          <span class="rich-tag brand">${uiIcon('book')} 已自动对齐个人记忆</span>
          <span style="font-size:11px;color:var(--sage);font-weight:600">无需重复说明约束</span>
        </div>
        <div class="rich-card-title">${c.title}</div>
        <div class="ref-memory-strip">
          ${c.refs.map(r => `<span class="ref-chip">${r}</span>`).join('')}
        </div>
        <div class="compare-table">
          <div class="compare-option recommended">
            <div class="compare-opt-head">
              <span>推荐配比：65% 纯债/短债 + 35% 红利低波</span>
              <span style="color:var(--brand)">最契合买房周期</span>
            </div>
            <div class="compare-opt-body">把 ¥13万放短债守护 2028 首付流动性，¥7万配置低估值高股息收息，整体预估最大回撤控制在 -4.5% 以内。</div>
          </div>
          <div class="compare-option">
            <div class="compare-opt-head">
              <span>对比项：全仓高股息红利基金</span>
              <span style="color:var(--text-muted)">波动略超首付要求</span>
            </div>
            <div class="compare-opt-body">股息率有吸引力，但极端行情仍有 12%~15% 回撤风险，且你当前科技仓位已偏高，不建议把刚性买房资金全仓权益。</div>
          </div>
        </div>
        <div class="card-btn-row">
          ${
            c.savedDecision
              ? `<button class="btn-solid-sm done" disabled>✓ 已存入过往决策记录</button>`
              : `<button class="btn-solid-sm" data-save-decision="${msg.id}">存入当前记忆 · 过往决策</button>`
          }
          <button class="btn-outline-sm" data-create-rebalance="${msg.id}">转为分批建仓任务</button>
        </div>
      </div>
    `;
  }

  // 卡片 D：连接器（日历 + Zoom）会议联动卡
  if (c.type === 'connector_meeting') {
    return `
      <div class="chat-rich-card">
        <div class="rich-card-top">
          <span class="rich-tag slate">${uiIcon('calendar')} 日历 + Zoom 联动</span>
          <span style="font-size:11px;color:var(--slate);font-weight:600">15:00 开始</span>
        </div>
        <div class="rich-card-title">《家庭资产配置沟通会》会前准备清单</div>
        <div class="rich-card-desc">已自动读取 Zoom 会议日程并结合你的实时持仓、待确认还款与买房首付目标，整理出 3 项核心讨论议题：</div>
        <div class="rec-plan-box">
          <ul class="rec-plan-list">
            <li>确认 12/05 还款卡 ¥4,200 差额是否从货币基金赎回补足</li>
            <li>讨论腾讯控股财报前是否暂停加仓、科技仓位是否由 38% 调回 30%</li>
            <li>敲定 12 月到期 ¥15万定期存款的 2 年期稳健衔接方案</li>
          </ul>
        </div>
        <div class="card-btn-row">
          <button class="btn-solid-sm" data-goto-tab="tasks">核对 2 项待确认任务</button>
          <button class="btn-outline-sm" data-goto-connectors="1">管理连接器权限</button>
        </div>
      </div>
    `;
  }

  return '';
}

// 识别对话中提到的投顾客户（按全名或「姓+先生/女士」匹配）
function findMentionedAdvisorClient(text) {
  return state.clients.find(c => {
    if (c.mode !== 'advisor') return false;
    const surname = c.name.replace(/(先生|女士)$/, '');
    return text.includes(c.name) || new RegExp(`${surname}(先生|女士)`).test(text);
  }) || null;
}

// 用户确认后才写入客户档案；clientId 为 'self' 时仅保留在个人对话中
function resolveClientAttr(msg, clientId) {
  const card = msg.card;
  if (clientId === 'self') {
    card.status = 'self';
    card.resultText = '已保留在个人对话中，未记入任何客户档案。';
  } else {
    const client = state.clients.find(c => c.id === clientId);
    if (!client) return;
    client.audit.unshift({
      id: `au-${Date.now()}`,
      time: `今天 ${nowTimeStr()}`,
      type: '沟通',
      title: '对话记录（用户确认记入）',
      detail: card.sourceText,
      operator: client.operator,
      basis: '依据：对话内容经用户确认后记入'
    });
    card.status = 'recorded';
    card.clientId = clientId;
    card.resultText = `已记入「${client.name}」档案的沟通纪要，留痕归该档案。`;
  }
  showToast(card.resultText);
  renderAll();
}

function openAttrPickSheet(msgId) {
  const msg = getActiveSession().messages.find(m => m.id === msgId);
  if (!msg) return;
  const advisors = state.clients.filter(c => c.mode === 'advisor');
  const html = `
    <p class="rich-card-desc">选择这条对话应记入的客户档案。</p>
    <div class="card-stack">
      ${advisors
        .map(
          c => `
        <button type="button" class="client-option" data-attr-pick="${c.id}">
          <span class="client-avatar">${escapeHtml(c.avatar)}</span>
          <span>
            <div class="co-title">${escapeHtml(c.name)}</div>
            <div class="co-desc">${escapeHtml(c.desc)}</div>
          </span>
        </button>`
        )
        .join('')}
    </div>
  `;
  openSheet('选择记入的客户', html);
  document.querySelectorAll('[data-attr-pick]').forEach(btn => {
    btn.addEventListener('click', () => {
      closeSheet();
      resolveClientAttr(msg, btn.dataset.attrPick);
    });
  });
}

function bindChatCardEvents(container, threadQuestion = null) {
  const questionById = id => {
    if (threadQuestion?.id === id) return threadQuestion;
    const fromMessages = getActiveSession().messages.find(item => item.id === id);
    if (fromMessages) return fromMessages;
    return runClarifyMessage((state.researchSessions || []).find(item => item.id === id));
  };
  container.querySelectorAll('[data-attr-confirm]').forEach(btn => {
    btn.addEventListener('click', () => {
      const msg = getActiveSession().messages.find(m => m.id === btn.dataset.attrConfirm);
      if (msg && msg.card && msg.card.status === 'pending') resolveClientAttr(msg, msg.card.clientId);
    });
  });
  container.querySelectorAll('[data-attr-self]').forEach(btn => {
    btn.addEventListener('click', () => {
      const msg = getActiveSession().messages.find(m => m.id === btn.dataset.attrSelf);
      if (msg && msg.card && msg.card.status === 'pending') resolveClientAttr(msg, 'self');
    });
  });
  container.querySelectorAll('[data-attr-other]').forEach(btn => {
    btn.addEventListener('click', () => openAttrPickSheet(btn.dataset.attrOther));
  });
  container.querySelectorAll('[data-open-task]').forEach(btn => {
    btn.addEventListener('click', () => openTaskDetailSheet(btn.dataset.openTask));
  });
  container.querySelectorAll('[data-comm-record]').forEach(card => {
    const openRecord = () => {
      const msg = getActiveSession().messages.find(m => m.id === card.dataset.commRecord);
      if (msg && msg.card && msg.card.record) {
        const scope = msg.card.clientName ? `客户 · ${msg.card.clientName}` : '个人记录';
        openCommunicationRecordPage(msg.card.record, scope);
      }
    };
    card.addEventListener('click', openRecord);
    card.addEventListener('keydown', event => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        openRecord();
      }
    });
  });

  container.querySelectorAll('[data-resolve-task]').forEach(btn => {
    btn.addEventListener('click', () => {
      const taskId = btn.dataset.resolveTask;
      const action = btn.dataset.action;
      resolvePendingTask(taskId, action);
    });
  });

  container.querySelectorAll('[data-research-pick]').forEach(btn => {
    btn.addEventListener('click', () => {
      const msg = questionById(btn.dataset.researchPick);
      if (!msg?.card || msg.card.status !== 'pending') return;
      msg.card.picked = btn.dataset.option;
      renderAll();
    });
  });
  container.querySelectorAll('[data-research-next]').forEach(btn => {
    btn.addEventListener('click', () => {
      const session = getActiveSession();
      const msg = questionById(btn.dataset.researchNext);
      if (!msg?.card || msg.card.status !== 'pending') return;
      const question = msg.card.questions[msg.card.index];
      const picked = msg.card.picked || question.suggestedId;
      if (picked === 'e') {
        msg.card.status = 'editing';
        renderAll();
        return;
      }
      advanceResearchQuestion(session, msg, false);
    });
  });
  container.querySelectorAll('[data-research-skip]').forEach(btn => {
    btn.addEventListener('click', () => {
      const session = getActiveSession();
      const msg = questionById(btn.dataset.researchSkip);
      if (!msg?.card || (msg.card.status !== 'pending' && msg.card.status !== 'editing')) return;
      advanceResearchQuestion(session, msg, true);
    });
  });
  container.querySelectorAll('[data-open-research-plan]').forEach(btn => {
    btn.addEventListener('click', () => openResearchPlanPage(btn.dataset.openResearchPlan));
  });
  container.querySelectorAll('[data-research-plan]').forEach(btn => {
    btn.addEventListener('click', () => {
      const msg = getActiveSession().messages.find(item => item.id === btn.dataset.researchPlan);
      startResearchPlan(msg);
    });
  });
  container.querySelectorAll('[data-research-plan-skip]').forEach(btn => {
    btn.addEventListener('click', () => {
      const session = getActiveSession();
      const msg = session.messages.find(item => item.id === btn.dataset.researchPlanSkip);
      if (!msg?.card || msg.card.status !== 'pending') return;
      msg.card.status = 'skipped';
      session.messages.push({
        id: `a-${Date.now()}`,
        role: 'assistant',
        time: nowTimeStr(),
        text: '那这次先不开始。'
      });
      renderAll();
    });
  });

  container.querySelectorAll('[data-create-client]').forEach(btn => {
    btn.addEventListener('click', () => {
      const session = getActiveSession();
      const msg = session.messages.find(item => item.id === btn.dataset.createClient);
      if (!msg?.card || msg.card.created) return;
      if (state.clients.some(item => item.name === msg.card.name)) {
        showToast(`已经有「${msg.card.name}」的资料了`);
        return;
      }
      msg.card.created = true;
      createClient({
        name: msg.card.name,
        desc: msg.card.desc,
        operator: '我本人',
        assessed: false,
        note: msg.card.note
      });
      session.messages.push({
        id: `a-${Date.now()}`,
        role: 'assistant',
        time: nowTimeStr(),
        text: `「${msg.card.name}」的资料建好了。之后说记给他的话，都会归到这份档案。`
      });
      renderAll();
    });
  });
  container.querySelectorAll('[data-skip-client]').forEach(btn => {
    btn.addEventListener('click', () => {
      const msg = getActiveSession().messages.find(item => item.id === btn.dataset.skipClient);
      if (!msg?.card || msg.card.created) return;
      msg.card.created = 'skipped';
      showToast('先不建这份资料');
      renderAll();
    });
  });

  container.querySelectorAll('[data-confirm-draft]').forEach(btn => {
    btn.addEventListener('click', () => {
      const msgId = btn.dataset.confirmDraft;
      const session = getActiveSession();
      const msg = session.messages.find(m => m.id === msgId);
      if (!msg || !msg.card || msg.card.createdTaskId) return;
      startDraftTask(msg.card);
      showToast('已开启后台守护，任务同步至「任务管理」');
      renderAll();
    });
  });
  container.querySelectorAll('[data-task-ask]').forEach(btn => {
    btn.addEventListener('click', () => {
      const session = getActiveSession();
      const msg = session.messages.find(item => item.id === btn.dataset.taskAsk);
      const option = msg?.card?.question?.options?.find(item => item.id === btn.dataset.option);
      if (!msg?.card || msg.card.status !== 'pending' || !option) return;
      applyTaskClarifyAnswer(session, msg, option);
    });
  });
  container.querySelectorAll('[data-task-ask-close]').forEach(btn => {
    btn.addEventListener('click', () => {
      const session = getActiveSession();
      const msg = session.messages.find(item => item.id === btn.dataset.taskAskClose);
      if (!msg?.card || msg.card.status !== 'pending') return;
      msg.card.status = 'skipped';
      session.messages.push({
        id: `a-${Date.now()}`,
        role: 'assistant',
        time: nowTimeStr(),
        text: '这次先不创建。你要设的时候再说。'
      });
      renderAll();
    });
  });

  container.querySelectorAll('[data-save-decision]').forEach(btn => {
    btn.addEventListener('click', () => {
      const msgId = btn.dataset.saveDecision;
      const session = getActiveSession();
      const msg = session.messages.find(m => m.id === msgId);
      if (!msg || !msg.card || msg.card.savedDecision) return;

      state.memories.unshift({
        id: `mem-${Date.now()}`,
        category: 'decision',
        title: '过往决策 · 20万闲钱采用 65% 短债 + 35% 红利低波',
        content: '2026-12-02 基于 2028 购房首付约束与 R3 稳健风格，决定将新到账 20 万闲钱以 65% 短债 + 35% 红利低波配置，严控回撤。',
        source: '决策同步',
        refs: 1,
        updatedAt: '今天',
        enabled: true,
        history: [
          {
            time: `今天 ${nowTimeStr()}`,
            action: '新增',
            operator: getActiveClient().operator,
            before: '',
            after: '20万闲钱采用 65% 短债 + 35% 红利低波'
          }
        ]
      });
      logAudit(
        '决策',
        '20万闲钱采用 65% 短债 + 35% 红利低波',
        '来自主对话页方案对比卡，已存入过往决策记录',
        '依据：2028 购房首付约束、R3 稳健风格、回撤红线 -10%'
      );
      msg.card.savedDecision = true;
      showToast('已沉淀到「过往决策」，并写入合规留痕');
      renderAll();
    });
  });

  container.querySelectorAll('[data-create-rebalance]').forEach(btn => {
    btn.addEventListener('click', () => {
      const newId = `t-${Date.now()}`;
      state.tasks.unshift({
        id: newId,
        type: '调仓计划追踪',
        title: '20万闲钱分批配置追踪（短债65% + 红利35%）',
        status: 'running',
        frequency: '每周二、四跟踪净值与建仓节奏',
        condition: '红利低波回调 ≥ 2% 时提醒加批，其余按周分 3 批完成',
        pausePolicy: '市场剧烈波动超 ±3% 时暂停提醒并确认',
        pauseReason: '',
        nextCheck: '明天 10:00 推送第 1 批执行提醒',
        progress: { label: '建仓进度 0 / 3 批', percent: 5 },
        logs: [
          { time: `今天 ${nowTimeStr()}`, level: 'sage', text: '由对话方案对比一键生成分批配置追踪任务。' }
        ]
      });
      showToast('已生成分批建仓任务，可在「任务」页查看');
      renderAll();
    });
  });

  container.querySelectorAll('[data-goto-tab]').forEach(btn => {
    btn.addEventListener('click', () => switchTab(btn.dataset.gotoTab));
  });

  container.querySelectorAll('[data-goto-connectors]').forEach(btn => {
    btn.addEventListener('click', () => {
      switchTab('about');
    });
  });

  container.querySelectorAll('[data-chat-open-report]').forEach(btn => {
    btn.addEventListener('click', () => {
      const run = state.researchSessions.find(item => item.id === btn.dataset.chatOpenReport);
      openResearchReportPreview(run, researchReportFiles(run).find(file => file.name === btn.dataset.reportName));
    });
  });
  container.querySelectorAll('[data-chat-open-research]').forEach(btn => {
    btn.addEventListener('click', () => openResearchPage(btn.dataset.chatOpenResearch));
  });
  container.querySelectorAll('[data-chat-open-kb]').forEach(btn => {
    btn.addEventListener('click', () => {
      state.knowledgeScreen = 'home';
      state.knowledgePreviewId = btn.dataset.chatOpenKb;
      switchTab('memory');
      renderKnowledgePage();
    });
  });
  container.querySelectorAll('[data-chat-open-topic]').forEach(btn => {
    btn.addEventListener('click', () => openKnowledgeTopicPage(btn.dataset.chatOpenTopic));
  });
}

function resolvePendingTask(taskId, action) {
  if (action === 'adjust') {
    openTaskDetailSheet(taskId);
    return;
  }
  settleWatch(taskId, action === 'continue' ? 'accept' : 'skip');
}

// 处理用户在主对话页发出的自然语言消息
function handleUserChatSubmit(rawText) {
  const text = rawText.trim();
  if (!text) return;
  if (isPersonalSession() && needsGreetingName()) {
    if (greetingLooksLikeChat(text)) {
      showToast('这一步先填称呼；想说的事，填好后再发。也可以点「以后再说」。');
      return;
    }
    acceptGreetingName(text);
    return;
  }

  const session = getActiveSession();
  state.lumiAttention = '';
  const questionMessageId = `u-${Date.now()}`;
  session.messages.push({
    id: questionMessageId,
    role: 'user',
    time: nowTimeStr(),
    text
  });
  session.updatedAt = '刚刚';
  renderChatPage();

  setLumiThinking(true);
  setTimeout(() => {
    const editingResearch = [...session.messages].reverse().find(item => item.card?.type === 'research_question' && item.card.status === 'editing');
    if (editingResearch) {
      applyResearchCustomAnswer(session, editingResearch, text);
      setLumiThinking(false);
      return;
    }
    const editingRun = (state.researchSessions || []).find(item =>
      researchOwnerId(item) === session.id && item.clarification?.type === 'research_question' && item.clarification.status === 'editing');
    if (editingRun) {
      applyResearchCustomAnswer(session, { id: editingRun.id, card: editingRun.clarification, ownerRun: editingRun }, text);
      setLumiThinking(false);
      return;
    }
    const askingTask = [...session.messages].reverse().find(item => item.card?.type === 'task_clarify' && item.card.status === 'pending');
    if (askingTask) {
      applyTaskClarifyAnswer(session, askingTask, { id: 'custom', label: text, desc: '你自己写的条件' });
      setLumiThinking(false);
      return;
    }
    generateAssistantReply(text, session, questionMessageId);
    if (parseCreateClientIntent(text) || parseResearchQuestion(text)) {
      renderAll();
      setLumiThinking(false);
      if (state.pendingResearchPlanId) {
        const planId = state.pendingResearchPlanId;
        state.pendingResearchPlanId = null;
        openResearchPlanPage(planId);
      }
      return;
    }
    const sessClient = getSessionClient();
    const mentioned = state.settings.advisorFeaturesEnabled ? findMentionedAdvisorClient(text) : null;
    const crossClient = !!(mentioned && sessClient && mentioned.id !== sessClient.id);
    if (sessClient && !crossClient) {
      if (state.activeClientId !== sessClient.id) switchClient(sessClient.id);
      sessClient.audit.unshift({
        id: `au-${Date.now()}`,
        time: `今天 ${nowTimeStr()}`,
        type: '沟通',
        title: '客户会话记录',
        detail: text,
        operator: sessClient.operator,
        basis: '依据：在客户会话中发出，归属该客户档案'
      });
      session.messages.push({
        id: `ac-rec-${Date.now()}`,
        role: 'assistant',
        time: nowTimeStr(),
        card: { type: 'client_attr', clientId: sessClient.id, sourceText: text, status: 'recorded', resultText: `已自动记入「${sessClient.name}」的沟通纪要（客户会话归属）。` }
      });
    }
    if (mentioned && (!sessClient || mentioned.id !== sessClient.id)) {
      session.messages.push({
        id: `ac-attr-${Date.now()}`,
        role: 'assistant',
        time: nowTimeStr(),
        card: { type: 'client_attr', clientId: mentioned.id, sourceText: text, status: 'pending', resultText: '' }
      });
    }
    renderAll();
    setLumiThinking(false);
  }, getThinkingDelayMs());
}

function buildResearchQuestions(text, left, right, horizon) {
  if (text.includes('定存')) {
    return [
      {
        id: 'compare',
        planLabel: '比较',
        title: '这笔到期的钱，主要比较哪两种放法',
        suggest: '货币基金和一年国债。你这句话里已经说了两边。',
        suggestedId: 'a',
        options: [
          { id: 'a', label: '货币基金和一年国债' },
          { id: 'b', label: '货币基金和短债基金' },
          { id: 'c', label: '一年国债和两年国债' },
          { id: 'd', label: '不确定，你来判断' },
          { id: 'e', label: '我改一下' }
        ]
      },
      {
        id: 'horizon',
        planLabel: '期限',
        title: '要看到多远',
        suggest: '两年内可能要用。这样写出来的结论，会优先留出用得上的钱。',
        suggestedId: 'b',
        options: [
          { id: 'a', label: '到期后三个月内' },
          { id: 'b', label: '两年内可能要用' },
          { id: 'c', label: '可以放到三年以上' },
          { id: 'd', label: '不确定，你来判断' },
          { id: 'e', label: '我改一下' }
        ]
      },
      {
        id: 'depth',
        planLabel: '结论',
        title: '结论落到哪一步',
        suggest: '只说到期后放哪边。先把选择说清，不展开新产品。',
        suggestedId: 'a',
        options: [
          { id: 'a', label: '只说放哪边' },
          { id: 'b', label: '把到期后怎么衔接也写上' },
          { id: 'c', label: '连税和流动性一起比' },
          { id: 'd', label: '不确定，你来判断' },
          { id: 'e', label: '我改一下' }
        ]
      }
    ];
  }
  const pair = `${left}和${right}`;
  return [
    {
      id: 'compare',
      planLabel: '比较',
      title: '主要比较哪两边',
      suggest: `${pair}。你这句话里已经说了这两边。`,
      suggestedId: 'a',
      options: [
        { id: 'a', label: pair },
        { id: 'b', label: `只看${left}` },
        { id: 'c', label: `只看${right}` },
        { id: 'd', label: '不确定，你来判断' },
        { id: 'e', label: '我改一下' }
      ]
    },
    {
      id: 'horizon',
      planLabel: '期限',
      title: '要看到多远',
      suggest: horizon ? `${horizon}。` : '先按你这句话里的期限来写。',
      suggestedId: horizon ? 'b' : 'd',
      options: [
        { id: 'a', label: '就看眼前这一步' },
        { id: 'b', label: horizon || '按你刚刚说的期限' },
        { id: 'c', label: '把更长的期限也放进来' },
        { id: 'd', label: '不确定，你来判断' },
        { id: 'e', label: '我改一下' }
      ]
    },
    {
      id: 'depth',
      planLabel: '结论',
      title: '结论落到哪一步',
      suggest: '只说两边哪个更合适。先把选择说清。',
      suggestedId: 'a',
      options: [
        { id: 'a', label: '只说哪个更合适' },
        { id: 'b', label: '把后面怎么做也写上' },
        { id: 'c', label: '连风险和流动性一起比' },
        { id: 'd', label: '不确定，你来判断' },
        { id: 'e', label: '我改一下' }
      ]
    }
  ];
}

function buildDatacenterQuestions() {
  return [
    {
      id: 'rise',
      planLabel: '电价涨幅',
      title: '电价按什么涨幅来算',
      suggest: '按 EIA、PJM 的证据来定。先不拍一个固定百分比。',
      suggestedId: 'a',
      options: [
        { id: 'a', label: '按 EIA、PJM 的证据来定' },
        { id: 'b', label: '每年涨 10%' },
        { id: 'c', label: '每年涨 20%' },
        { id: 'd', label: '不确定，你来判断' },
        { id: 'e', label: '我改一下' }
      ]
    },
    {
      id: 'pass',
      planLabel: '电价转嫁',
      title: '上涨的电费，公司自己吃还是转给客户',
      suggest: '先按转嫁为零。这样算出来的是偏高的上限。',
      suggestedId: 'a',
      options: [
        { id: 'a', label: '先按转嫁为零' },
        { id: 'b', label: '一半转嫁给客户' },
        { id: 'c', label: '全部转嫁给客户' },
        { id: 'd', label: '不确定，你来判断' },
        { id: 'e', label: '我改一下' }
      ]
    },
    {
      id: 'depth',
      planLabel: '结论',
      title: '结论写到哪一步',
      suggest: '排敏感度、扛压和估值。三家放到一起比。',
      suggestedId: 'a',
      options: [
        { id: 'a', label: '排敏感度、扛压和估值' },
        { id: 'b', label: '只排利润和现金流' },
        { id: 'c', label: '只给电价涨幅和用电对冲' },
        { id: 'd', label: '不确定，你来判断' },
        { id: 'e', label: '我改一下' }
      ]
    }
  ];
}

function applyDatacenterAnswers(plan, answers) {
  const apply = (id, label) => {
    if (!label || label === '你来判断') return;
    const item = plan.assumptions.find(entry => entry.id === id);
    if (!item) return;
    item.value = label;
    if (!item.options.includes(label)) item.options = [label, ...item.options];
  };
  apply('rise', answers.rise?.label);
  apply('pass', answers.pass?.label);
  const depth = answers.depth?.label;
  if (!depth || depth === '你来判断' || depth === '排敏感度、扛压和估值') return;
  plan.sections = plan.sections.map(section => {
    if (section.label !== '怎么做') return section;
    if (depth === '只排利润和现金流') {
      return {
        ...section,
        steps: section.steps.slice(0, 2),
        note: '第 1 步做完才做第 2 步。这一次写到利润和现金流，估值先不排。'
      };
    }
    if (depth === '只给电价涨幅和用电对冲') {
      return {
        ...section,
        steps: section.steps.slice(0, 1),
        note: '这一次只定电价涨幅和用电对冲，利润和估值先不展开。'
      };
    }
    return { ...section, note: `结论写到：${depth}。` };
  });
}

function isDatacenterResearch(text) {
  return /数据中心/.test(text) && /电价|用电/.test(text);
}

function datacenterResearchPlan() {
  return {
    demoCase: 'datacenter',
    subject: '美国数据中心电价上涨，微软、亚马逊、谷歌谁更受影响',
    objective: '比较微软、亚马逊和谷歌。如果美国数据中心电价继续涨，看谁对利润和估值更敏感，谁更扛得住。',
    sections: [
      {
        label: '要回答的问题',
        paragraphs: ['比较微软、亚马逊和谷歌。如果美国数据中心电价继续涨，看谁对利润和估值更敏感，谁更扛得住。落到 2027 到 2028 年的资本开支和自由现金流。微软按它 6 月的财年末对齐。']
      },
      {
        label: '范围、期限和不纳入',
        paragraphs: [
          '期限：2027 到 2028 年。',
          '范围：美国数据中心的电费。顺着直接电费，看到云业务利润、经营现金流、自由现金流，以及资本开支怎么定。',
          '比较：三家放在一起比。',
          '不纳入：自建电厂、核电、电网接入和大负荷电价。不单独给购电协议估值，仅考虑已有锁价覆盖。'
        ]
      },
      {
        label: '怎么做',
        steps: [
          '先给 2027 到 2028 年美国数据中心电价一个有依据的年涨幅，再看每家在美国用了多少电、购电对冲了多少。',
          '把直接电费算进云业务利润、经营现金流、自由现金流，以及 2027 到 2028 年的资本开支。排出谁更敏感、谁更扛得住。',
          '再把自由现金流的敏感度，换成估值上谁更受影响。'
        ],
        note: '第 1 步做完才做第 2 步，第 2 步做完才做第 3 步。第 2 步最要紧。'
      },
      {
        label: '关键假设和反证',
        paragraphs: [
          '电价和转嫁比例按本计划选定的假设测算；用 EIA 的工商业电价，以及 PJM、ERCOT 的容量拍卖数据交叉核对。',
          '要看的变量：美国用电占数据中心负荷的比例、固定电价购电覆盖了多少、AI 产能把用电强度推高多少。',
          '反证留着：长期锁价购电、能效变好，以及电费只占成本一小部分。'
        ]
      },
      {
        label: '用什么数据和模型',
        paragraphs: [
          'EIA 电价，PJM 和 ERCOT 的容量拍卖。',
          '最新年报、季报里的资本开支、经营现金流、自由现金流和分部利润。',
          '可持续发展报告里的用电和购电协议。',
          '模型：用电 × 电价涨幅 × 没对冲的部分，算出多出来的电费，再接到自由现金流和估值。'
        ]
      },
      {
        label: '优先和限制',
        paragraphs: [
          '第 2 步最要紧。',
          '各家在美国的用电，有一部分是从披露里估的。',
          '无法转嫁的部分才影响利润。如果完全不能转嫁，估算的是直接冲击的上限。'
        ]
      }
    ],
    assumptions: [
      {
        id: 'rise',
        label: '电价涨幅',
        value: '按 EIA、PJM 的证据来定',
        options: ['按 EIA、PJM 的证据来定', '每年涨 10%', '每年涨 20%']
      },
      {
        id: 'pass',
        label: '电价转嫁',
        value: '先按转嫁为零',
        options: ['先按转嫁为零', '一半转嫁给客户', '全部转嫁给客户']
      }
    ],
    editing: false,
    editingId: '',
    status: 'pending'
  };
}

function bondClarificationCard() {
  const question = (id, planLabel, title, suggest, choices) => ({
    id, planLabel, title, suggest, suggestedId: 'a',
    options: [...choices, '还没定，你来判断', '我自己补充'].map((label, i) => ({ id: 'abcde'[i], label }))
  });
  return {
    type: 'research_question', kind: 'bond', index: 0, status: 'pending', picked: '', answers: {},
    questions: [
      question('horizon', '用款时间', '这笔浮盈最早什么时候可能要用？', '如果用款时间不确定，可以先按可能提前取用来比较。',
        ['随时可能要用', '半年到一年后', '一到三年后']),
      question('priority', '比较重点', '比较这两种放法时，你最看重什么？', '先选最重要的一项，我会按这个重点比较。',
        ['需要时容易取用', '持有期间波动小', '持有期收益更高'])
    ]
  };
}

function parseResearchQuestion(text) {
  if (/浮盈/.test(text) && /同业存单/.test(text) && /[1一]\s*(?:到|至|[-–—~～])\s*[3三]\s*年\s*国开债/.test(text) && /还是/.test(text)) {
    return { kind: 'bond', subject: text.split(/[？?]/)[0].trim() };
  }
  if (isDatacenterResearch(text)) {
    return {
      kind: 'datacenter',
      subject: '美国数据中心电价上涨，微软、亚马逊、谷歌谁更受影响',
      left: '',
      right: '',
      horizon: '2027到2028年',
      questions: []
    };
  }
  if (/(闲钱|红利|纯债|怎么配|配置|买什么|理财|对比)/.test(text)) return null;
  if (/(盯|提醒|定投|监控|跌破|涨超|复盘|还款|调仓|财报|公告)/.test(text)) return null;
  const splitAt = text.lastIndexOf('还是');
  if (splitAt < 0) return null;
  const left = (text.slice(0, splitAt).split(/[，,]/).pop() || '').replace(/^(放|买|选|配|用)/, '').trim();
  const right = (text.slice(splitAt + 2).split(/[？?，,。]/)[0] || '').trim();
  if (!left || !right) return null;
  const head = (text.split(/[？?]/)[0] || '').trim();
  const subject = head.length <= 32 ? head : `${left}还是${right}`;
  const horizon = ((text.split(/[？?]/)[1] || '').replace(/[。.]/g, '').trim());
  const questions = buildResearchQuestions(text, left, right, horizon);
  return { subject, left, right, horizon, questions };
}

function buildResearchPlan(subject, left, right, horizon, text) {
  if (isDatacenterResearch(text)) return datacenterResearchPlan();
  const deposit = text.includes('定存');
  return {
    subject,
    objective: deposit ? `下个月到期的这笔钱，放${left}还是${right}。` : `${left}和${right}，哪边更合适。`,
    scope: [
      `比较：${left}和${right}`,
      `期限：${horizon || '先按眼前这一步'}`,
      '不纳入：股票和新开产品'
    ],
    steps: deposit
      ? ['先比两年内能不能拿出来用。', '再比这段时间的收益。', '最后给放哪边。']
      : [`先比${left}和${right}哪边更合适。`, '再看这段时间要不要留得出去的钱。', '最后给一个放法。'],
    assumption: {
      label: '结论',
      value: deposit ? '只说放哪边' : '只说哪边更合适',
      options: deposit
        ? ['只说放哪边', '把到期后怎么衔接也写上', '连税和流动性一起比']
        : ['只说哪边更合适', '把后面怎么做也写上', '连风险和流动性一起比']
    },
    editing: false,
    status: 'pending'
  };
}

function finishResearchQuestions(session, msg) {
  const card = msg.card;
  card.status = 'confirmed';
  card.picked = '';
  if (card.kind === 'datacenter') {
    const plan = datacenterResearchPlan();
    applyDatacenterAnswers(plan, card.answers || {});
    const planId = `ac-${Date.now() + 1}`;
    session.messages.push({
      id: `a-${Date.now()}`,
      role: 'assistant',
      time: nowTimeStr(),
      researchTopicId: card.researchId, researchStage: 'plan',
      text: '计划我按你选的来收好了。'
    });
    session.messages.push({
      id: planId,
      role: 'assistant',
      time: nowTimeStr(),
      card: { type: 'research_plan', researchId: card.researchId, ...plan }
    });
    renderAll();
    return;
  }
  const plans = card.questions.map(question => `${question.planLabel}：${card.answers[question.id].label}`);
  if (card.kind === 'bond') {
    plans.unshift('比较：同业存单和 1 到 3 年国开债');
    if (msg.ownerRun) {
      Object.assign(msg.ownerRun, { status: 'needs_confirm', plans, updatedAt: `今天 ${nowTimeStr()}` });
      renderAll();
      return;
    }
  } else {
    plans.push('不新开股票，也不把这笔钱拿去加仓。');
  }
  session.messages.push({
    id: `a-${Date.now()}`,
    role: 'assistant',
    time: nowTimeStr(),
    researchTopicId: card.researchId, researchStage: 'plan',
    text: '范围我按这几条来写。你看可以，我就开始查。'
  });
  session.messages.push({
    id: `ac-${Date.now() + 1}`,
    role: 'assistant',
    time: nowTimeStr(),
    card: { type: 'research_plan', researchId: card.researchId, subject: card.subject, plans, status: 'pending' }
  });
  renderAll();
}

function advanceResearchQuestion(session, msg, skipped) {
  const card = msg.card;
  const question = card.questions[card.index];
  const picked = card.picked || question.suggestedId;
  const option = question.options.find(item => item.id === picked);
  card.answers = card.answers || {};
  card.answers[question.id] = { label: skipped || !option || option.id === 'd' ? '你来判断' : option.label };
  card.status = 'pending';
  card.picked = '';
  if (card.index < card.questions.length - 1) {
    card.index += 1;
    card.picked = card.questions[card.index].suggestedId;
    renderAll();
    return;
  }
  finishResearchQuestions(session, msg);
}

function applyResearchCustomAnswer(session, msg, text) {
  const card = msg.card;
  const question = card.questions[card.index];
  card.answers = card.answers || {};
  card.answers[question.id] = { label: text };
  card.status = 'pending';
  card.picked = '';
  if (card.index < card.questions.length - 1) {
    card.index += 1;
    card.picked = card.questions[card.index].suggestedId;
    renderAll();
    return;
  }
  finishResearchQuestions(session, msg);
}

/** 价格盯守和买入时机要先确认信号、价位和时长，再创建任务。 */
function needsTaskClarify(text) {
  if (/(还款|账单|复盘|财报|公告|调仓)/.test(text) && !/(买入|跌破|涨超|价位)/.test(text)) return false;
  return /(买入|跌破|涨超|价位|适合买|创建任务|建一个任务|盯|监控)/.test(text);
}

function parseTaskWatch(text) {
  const table = [
    { test: /厦门钨业|600549/i, name: '厦门钨业', code: '600549.SH', currency: '元' },
    { test: /苹果|AAPL/i, name: '苹果', code: 'AAPL', currency: '美元' },
    { test: /英伟达|NVDA/i, name: '英伟达', code: 'NVDA', currency: '美元' },
    { test: /茅台|600519/, name: '贵州茅台', code: '600519.SH', currency: '元' }
  ];
  const hit = table.find(item => item.test.test(text));
  return {
    name: hit?.name || '',
    code: hit?.code || '',
    currency: hit?.currency || (/美元|USD/i.test(text) ? '美元' : '元'),
    buy: /买入|适合买|低吸|时机/.test(text)
  };
}

function taskSignalQuestion(buy) {
  return {
    id: 'signal',
    title: buy ? '你希望按什么信号判断「适合买入」的时机？' : '你希望按什么信号触发提醒？',
    options: [
      { id: 'price', label: '跌到指定价位提醒', desc: '设定一个买入目标价，现价触及或低于时通知你' },
      { id: 'drop', label: '回落/跌幅条件提醒', desc: '如单日下跌超过一定幅度，或从近期高点回调到一定比例时提醒' },
      { id: 'tech', label: '结合技术面定期评估', desc: '盘中定期查看价格与走势，由我整理当前估值和波动情况供你参考（不做买卖建议）' }
    ]
  };
}

function taskLevelQuestion(card) {
  const subject = card.subject || {};
  if (card.answers?.signal?.id === 'drop') {
    return {
      id: 'level',
      title: '回落到什么程度时提醒你？',
      options: [
        { id: 'd1', label: '单日下跌超过 3%', desc: '当天跌幅达到这个幅度就通知你' },
        { id: 'd2', label: '从近期高点回调约 8%', desc: '从近一段时间高点回落到这个比例时提醒' },
        { id: 'd3', label: '从近期高点回调约 15%', desc: '回落更深时再提醒，减少来回打扰' }
      ]
    };
  }
  if (subject.name === '厦门钨业') {
    return {
      id: 'level',
      title: '厦门钨业 (600549.SH) 设定多少元作为买入提醒价位？（当前约 33.39 元，仅为参考行情）',
      options: [
        { id: 'p1', label: '31.00 元', desc: '较当前回调约 7% 触发提醒' },
        { id: 'p2', label: '30.00 元', desc: '较当前回调约 10% 触发提醒' },
        { id: 'p3', label: '28.50 元', desc: '较当前回调约 15% 触发提醒' }
      ]
    };
  }
  const stated = String(card.sourceText || '').match(/(?:跌破|跌到|低于|涨超|涨到)\s*(\d+(?:\.\d+)?)\s*(美元|元)?/);
  const currency = stated?.[2] || subject.currency || '元';
  const base = stated ? Number(stated[1]) : null;
  const who = subject.name ? `${subject.name}${subject.code ? ` (${subject.code})` : ''}` : '这个标的';
  const verb = subject.buy ? '买入提醒价位' : '提醒价位';
  if (!base) {
    return {
      id: 'level',
      title: `${who} 设定多少${currency}作为${verb}？`,
      options: [
        { id: 'p1', label: '较当前回调约 7%', desc: '现价触及或低于该档位时通知你' },
        { id: 'p2', label: '较当前回调约 10%', desc: '现价触及或低于该档位时通知你' },
        { id: 'p3', label: '较当前回调约 15%', desc: '现价触及或低于该档位时通知你' }
      ]
    };
  }
  const amount = value => `${currency === '美元' ? Math.round(value) : value.toFixed(2)} ${currency}`;
  return {
    id: 'level',
    title: `${who} 设定多少${currency}作为${verb}？`,
    options: [
      { id: 'p1', label: amount(base), desc: '按你说的价位提醒' },
      { id: 'p2', label: amount(base * 0.95), desc: '再低约 5% 触发提醒' },
      { id: 'p3', label: amount(base * 0.9), desc: '再低约 10% 触发提醒' }
    ]
  };
}

function taskDurationQuestion() {
  const today = new Date();
  const last = new Date(today.getFullYear(), today.getMonth() + 1, 0);
  const stamp = `${last.getFullYear()}-${String(last.getMonth() + 1).padStart(2, '0')}-${String(last.getDate()).padStart(2, '0')}`;
  return {
    id: 'duration',
    title: '监控持续多久？',
    options: [
      { id: 'week', label: '默认 7 天', desc: '到期自动停止，需要可再续' },
      { id: 'month', label: '到本月底', desc: `持续到 ${stamp} 收盘后停止` },
      { id: 'long', label: '长期持续', desc: '不设截止，后续可手动停止' }
    ]
  };
}

function nextTaskQuestion(card) {
  const signalId = card.answers?.signal?.id;
  if (!card.answers?.signal) return taskSignalQuestion(card.subject?.buy);
  if ((signalId === 'price' || signalId === 'drop') && !card.answers.level) return taskLevelQuestion(card);
  if (!card.answers?.duration) return taskDurationQuestion();
  return null;
}

function applyTaskClarifyAnswer(session, msg, option) {
  const card = msg.card;
  if (!card || card.status !== 'pending' || !card.question) return;
  card.answers = card.answers || {};
  card.answers[card.question.id] = option;
  const next = nextTaskQuestion(card);
  if (next) {
    card.question = next;
    renderAll();
    return;
  }
  finishTaskClarify(session, msg);
}

function buildTaskDraft(card) {
  const subject = card.subject || {};
  const signal = card.answers?.signal;
  const level = card.answers?.level;
  const duration = card.answers?.duration;
  const who = subject.name ? `${subject.name}${subject.code ? ` (${subject.code})` : ''}` : '';
  const title = who
    ? (subject.buy ? `观察${who}适合买入的时机` : `${who}价格提醒`)
    : (card.sourceText.length > 22 ? `${card.sourceText.slice(0, 22)}…` : card.sourceText);
  let condition = level ? `${level.label}（${level.desc}）` : (signal?.desc || card.sourceText);
  const dca = String(card.sourceText || '').match(/每月[^，。]{0,24}定投[^，。]{0,24}/);
  if (dca) condition += `；同时保留：${dca[0]}`;
  return {
    type: 'task_draft',
    taskType: signal?.label || '条件预警',
    title,
    frequency: duration ? `${duration.label} · ${duration.desc}` : '后台每日巡检',
    condition,
    pausePolicy: duration?.id === 'long' ? '不设截止，你可以随时手动停止' : '到期自动停止，需要可以再续',
    createdTaskId: null
  };
}

function startDraftTask(draft) {
  const newId = `t-${Date.now()}`;
  state.tasks.unshift({
    id: newId,
    type: draft.taskType,
    title: draft.title,
    status: 'running',
    frequency: draft.frequency,
    condition: draft.condition,
    pausePolicy: draft.pausePolicy,
    pauseReason: '',
    nextCheck: '后台巡检已启动 · 5 分钟后首次汇报',
    progress: null,
    logs: [
      { time: `今天 ${nowTimeStr()}`, level: 'sage', text: '用户确认任务条件后，任务正式启动后台持续监控。' },
      { time: `今天 ${nowTimeStr()}`, level: 'normal', text: `已绑定触发条件：${draft.condition}` }
    ]
  });
  draft.createdTaskId = newId;
  return newId;
}

function finishTaskClarify(session, msg) {
  const card = msg.card;
  card.status = 'confirmed';
  const draft = buildTaskDraft(card);
  startDraftTask(draft);
  const bits = ['signal', 'level', 'duration'].map(key => card.answers?.[key]?.label).filter(Boolean).join('，');
  session.messages.push({
    id: `a-${Date.now()}`,
    role: 'assistant',
    time: nowTimeStr(),
    text: `按你选的开始盯：${bits}。`
  });
  session.messages.push({
    id: `ac-${Date.now() + 1}`,
    role: 'assistant',
    time: nowTimeStr(),
    card: draft
  });
  showToast('已按你确认的条件开启盯守');
  renderAll();
}

function parseCreateClientIntent(text) {
  if (!state.settings.advisorFeaturesEnabled) return null;
  if (!/(建|新建|创建|加).{0,8}客户|客户资料|客户档案/.test(text)) return null;
  const name = (text.match(/[\u4e00-\u9fa5]{1,3}(?:先生|女士)/) || [])[0] || '';
  const age = (text.match(/(\d{2})\s*岁/) || [])[1];
  const goal = ['教育金', '退休', '购房', '养老'].find(item => text.includes(item));
  const desc = [age ? `${age} 岁` : '', goal ? `${goal}规划` : ''].filter(Boolean).join(' · ');
  const bits = [];
  const surplus = text.match(/每月[^，,。]{0,16}/);
  const safety = text.match(/本金[^，,。]{0,12}/);
  if (surplus) bits.push(surplus[0]);
  if (safety) bits.push(safety[0]);
  return { name, desc, note: bits.join('；') };
}

function generateAssistantReply(text, session, questionMessageId) {
  const lower = text.toLowerCase();
  const clientDraft = parseCreateClientIntent(text);
  if (clientDraft) {
    if (!clientDraft.name) {
      session.messages.push({
        id: `a-${Date.now()}`,
        role: 'assistant',
        time: nowTimeStr(),
        text: '好，要建客户资料。这位怎么称呼？'
      });
      return;
    }
    session.messages.push({
      id: `a-${Date.now()}`,
      role: 'assistant',
      time: nowTimeStr(),
      text: `听起来你要给${clientDraft.name}建一份客户资料。我按你这句话整理好了，对的话我就建档。`
    });
    session.messages.push({
      id: `ac-${Date.now() + 1}`,
      role: 'assistant',
      time: nowTimeStr(),
      card: { type: 'create_client', ...clientDraft, created: false }
    });
    return;
  }

  const researchDraft = parseResearchQuestion(text);
  const researchId = researchDraft ? `rch-${questionMessageId || Date.now()}` : null;
  if (researchDraft?.kind === 'datacenter' || researchDraft?.kind === 'bond') {
    const bond = researchDraft.kind === 'bond';
    session.messages.push({
      id: `a-${Date.now()}`,
      role: 'assistant',
      time: nowTimeStr(),
      researchTopicId: researchId, researchStage: 'question',
      text: bond ? '先确认用款时间和比较重点，再定研究范围。' : '还有三处没说死。我按建议先放着，你要改再点。'
    });
    session.messages.push({
      id: `ac-${Date.now() + 1}`,
      role: 'assistant',
      time: nowTimeStr(),
      card: {
        type: 'research_question',
        kind: researchDraft.kind,
        researchId, questionMessageId,
        subject: researchDraft.subject,
        questions: bond ? bondClarificationCard().questions : buildDatacenterQuestions(),
        index: 0,
        status: 'pending',
        picked: 'a',
        answers: {}
      }
    });
    return;
  }
  if (researchDraft) {
    const planId = `ac-${Date.now() + 1}`;
    session.messages.push({
      id: `a-${Date.now()}`,
      role: 'assistant',
      time: nowTimeStr(),
      researchTopicId: researchId, researchStage: 'plan',
      text: '计划我按你的话收好了。'
    });
    session.messages.push({
      id: planId,
      role: 'assistant',
      time: nowTimeStr(),
      card: {
        type: 'research_plan',
        researchId, questionMessageId,
        ...buildResearchPlan(researchDraft.subject, researchDraft.left, researchDraft.right, researchDraft.horizon, text)
      }
    });
    state.pendingResearchPlanId = planId;
    return;
  }

  // 意图 1：一句话下达任务。价格和买入时机先用确认卡问清信号、价位、时长。
  if (needsTaskClarify(text)) {
    const subject = parseTaskWatch(text);
    const name = subject.name || '这个标的';
    session.messages.push({
      id: `a-${Date.now()}`,
      role: 'assistant',
      time: nowTimeStr(),
      text: `我先确认${name}的标的代码，并核对行情接口可用性，再和你敲定${subject.buy ? '买入时机' : '提醒'}的判断条件。`
    });
    session.messages.push({
      id: `ac-${Date.now() + 1}`,
      role: 'assistant',
      time: nowTimeStr(),
      card: {
        type: 'task_clarify',
        status: 'pending',
        sourceText: text,
        subject,
        answers: {},
        question: taskSignalQuestion(subject.buy)
      }
    });
    return;
  }

  if (/(盯|提醒|定投|监控|跌破|涨超|复盘|还款|调仓|财报|公告)/.test(text)) {
    const isApple = /(苹果|aapl|标普)/i.test(text);
    const title = isApple
      ? '苹果(AAPL)价格狙击 + 每月10日标普500定投'
      : `自定义长期守护：${text.slice(0, 18)}${text.length > 18 ? '…' : ''}`;

    session.messages.push({
      id: `a-${Date.now()}`,
      role: 'assistant',
      time: nowTimeStr(),
      text: '明白！我已把你这句话自动拆解成可后台持续监控的任务规则，并默认为你加上了「关键节点暂停确认」保护。确认无误点一下即可开启：'
    });
    session.messages.push({
      id: `ac-${Date.now() + 1}`,
      role: 'assistant',
      time: nowTimeStr(),
      card: {
        type: 'task_draft',
        taskType: isApple ? '价格阈值 · 定投计划' : '条件预警 · 周期守护',
        title,
        frequency: isApple ? '盘中实时监控 + 每月 10 日 10:00' : '后台每日巡检 + 关键事件实时推送',
        condition: isApple
          ? 'AAPL ≤ $210 立即预警；每月 10 日提醒定投 ¥4,000 标普500'
          : `按指令监控：${text}`,
        pausePolicy: '遇到财报/重大公告或单日异动超 ±5% 自动暂停并推送确认',
        createdTaskId: null
      }
    });
    return;
  }

  // 意图 2：闲钱 / 产品对比 / 配置分析（自动对齐个人记忆）
  if (/(闲钱|对比|基金|红利|纯债|怎么配|配置|买什么|理财)/.test(text)) {
    const sc = getSessionClient();
    const refs = sc
      ? sc.memories.filter(m => m.enabled).slice(0, 4).map(m => '🧠 ' + m.title.replace(/.*·\s*/, '').slice(0, 16))
      : ['🧠 R3 稳健成长', '🧠 2028购房首付 ¥120万', '🧠 单季回撤红线 -10%', '🧠 科技仓位已达38%'];

    session.messages.push({
      id: `a-${Date.now()}`,
      role: 'assistant',
      time: nowTimeStr(),
      text: sc ? `已对齐「」档案中的约束，以下为基于该客户情况的对比方案：` : '不用重复说明背景，我已自动对齐你的 3 年购房首付约束与稳健风险偏好，为你做了这组对比方案：'
    });
    session.messages.push({
      id: `ac-${Date.now() + 1}`,
      role: 'assistant',
      time: nowTimeStr(),
      card: {
        type: 'memory_compare',
        title: '¥20万闲钱配置对比：高股息红利 vs 纯债/短债',
        refs,
        savedDecision: false
      }
    });
    return;
  }

  // 意图 3：日历 / Zoom 会议联动
  if (/(日历|zoom|会议|日程|下午|沟通会)/.test(lower)) {
    const calOn = state.connectors.find(c => c.id === 'conn-calendar')?.connected;
    const zoomOn = state.connectors.find(c => c.id === 'conn-zoom')?.connected;
    if (!calOn && !zoomOn) {
      session.messages.push({
        id: `a-${Date.now()}`,
        role: 'assistant',
        time: nowTimeStr(),
        text: '你目前已关闭「日历」与「Zoom 会议」的数据授权开关，因此我暂时无法读取下午的会议安排。如果你希望我帮你联动准备会前清单，可以在「关于我」里重新打开开关。'
      });
      return;
    }
    session.messages.push({
      id: `a-${Date.now()}`,
      role: 'assistant',
      time: nowTimeStr(),
      text: '已从你的日历与 Zoom 同步到下午 15:00 的《家庭资产配置沟通会》，并结合当前待办为你准备好议题：'
    });
    session.messages.push({
      id: `ac-${Date.now() + 1}`,
      role: 'assistant',
      time: nowTimeStr(),
      card: { type: 'connector_meeting' }
    });
    return;
  }

  // 意图 4：查看待确认节点
  if (/(确认|待办|异动|暂停)/.test(text)) {
    const pending = state.tasks.filter(t => t.status === 'needs_confirm');
    if (pending.length === 0) {
      session.messages.push({
        id: `a-${Date.now()}`,
        role: 'assistant',
        time: nowTimeStr(),
        text: '目前所有后台任务都在平稳运行中，没有停留在待确认节点的事项，你可以放心忙手头的事。'
      });
    } else {
      session.messages.push({
        id: `a-${Date.now()}`,
        role: 'assistant',
        time: nowTimeStr(),
        text: `这 ${pending.length} 件事可以直接在对话里的卡片上处理。`
      });
    }
    return;
  }

  // 默认温暖助理回复
  session.messages.push({
    id: `a-${Date.now()}`,
    role: 'assistant',
    time: nowTimeStr(),
    text: `收到！「${text}」我已结合你的 R3 稳健偏好与 2028 购房首付目标记下来了。如果你想把它变成长期自动盯守或周期提醒，直接告诉我触发条件或时间周期，我立刻帮你建好任务。`
  });
}

// =========================================================================
// 页面 2：任务管理渲染与交互
// =========================================================================
function renderTasksPage() {
  const listEl = document.getElementById('taskListContainer');
  const filtered = state.tasks.filter(t => state.taskFilter === 'all' || t.status === state.taskFilter);

  if (filtered.length === 0) {
    listEl.innerHTML = `<div class="memory-card" style="text-align:center;color:var(--text-muted);padding:26px;">当前筛选下暂无任务，可点击右上角「+ 一句话新建」委托给助理。</div>`;
    return;
  }

  listEl.innerHTML = filtered.map(t => `
    <article class="task-card ${t.status === 'needs_confirm' ? 'needs-confirm' : ''}" data-task-id="${t.id}">
      <div class="task-card-head">
        <div>
          <span class="task-type-pill">${t.type}</span>
          <h3 class="task-title">${escapeHtml(t.title)}</h3>
        </div>
        <span class="task-status-badge status-${t.status}">${STATUS_LABELS[t.status]}</span>
      </div>

      <div class="task-rule-line">
        <div>${uiIcon('clock')}<span>${escapeHtml(t.frequency)}</span></div>
        <div>${uiIcon('condition')}<span>${escapeHtml(t.condition)}</span></div>
      </div>

      ${
        t.status === 'needs_confirm' && t.pauseReason
          ? `<div class="task-pause-box"><strong>关键节点已暂停：</strong>${t.pauseReason}</div>`
          : ''
      }

      ${
        t.progress
          ? `<div class="progress-wrap">
               <div class="progress-head"><span>${t.progress.label}</span><span>${t.progress.percent}%</span></div>
               <div class="progress-track"><div class="progress-fill" style="width:${t.progress.percent}%"></div></div>
             </div>`
          : ''
      }

      <div class="task-footer">
        <span>${t.nextCheck}</span>
        <span class="task-footer-link">管理与日志 (${t.logs.length}) ›</span>
      </div>
    </article>
  `).join('');

  listEl.querySelectorAll('.task-card').forEach(card => {
    card.addEventListener('click', () => openTaskDetailSheet(card.dataset.taskId));
  });
}

function openTaskDetailSheet(taskId) {
  const task = state.tasks.find(t => t.id === taskId);
  if (!task) return;

  const html = `
    <div class="rich-card-top">
      <span class="task-type-pill" style="margin:0">${task.type}</span>
      <span class="task-status-badge status-${task.status}">${STATUS_LABELS[task.status]}</span>
    </div>
    <h3 style="font-size:16px;font-weight:800;line-height:1.35">${task.title}</h3>

    ${
      task.status === 'needs_confirm'
        ? `<div class="task-pause-box">
             <strong>${uiIcon('alert')} 关键节点暂停等待确认：</strong>${task.pauseReason}
             <div class="card-btn-row" style="margin-top:9px">
               <button class="btn-solid-sm" id="sheetConfirmAdjust">继续</button>
               <button class="btn-outline-sm" id="sheetConfirmContinue">这次不用</button>
             </div>
           </div>`
        : ''
    }

    ${taskTargetHint(task)}

    <div class="field-group">
      <label class="field-label">监控频率 / 周期</label>
      <input class="field-input" id="editTaskFreq" value="${escapeHtml(task.frequency)}" />
    </div>
    <div class="field-group">
      <label class="field-label">触发条件与阈值</label>
      <textarea class="field-textarea" id="editTaskCond">${escapeHtml(task.condition)}</textarea>
    </div>
    <div class="field-group">
      <label class="field-label">关键节点暂停保护规则</label>
      <input class="field-input" id="editTaskPause" value="${escapeHtml(task.pausePolicy)}" />
    </div>

    <div class="card-btn-row">
      <button class="btn-solid-sm" id="btnSaveTaskEdit">保存修改</button>
      ${
        task.status === 'running'
          ? `<button class="btn-outline-sm" id="btnPauseTask">暂停监控</button>`
          : task.status === 'paused' || task.status === 'closed'
          ? `<button class="btn-solid-sm sage" id="btnResumeTask">恢复监控</button>`
          : ''
      }
      ${
        task.status !== 'closed'
          ? `<button class="btn-outline-sm" style="color:var(--alert);border-color:var(--alert-border)" id="btnCloseTask">关闭任务</button>`
          : ''
      }
    </div>

    <div style="margin-top:6px">
      <div class="field-label" style="margin-bottom:8px">📜 自动留存跟踪日志（共 ${task.logs.length} 条）</div>
      <div class="timeline">
        ${task.logs
          .map(
            l => `
          <div class="timeline-item ${l.level}">
            <div class="timeline-time">${escapeHtml(l.time)}</div>
            <div class="timeline-text">${escapeHtml(l.text)}</div>
          </div>
        `
          )
          .join('')}
      </div>
    </div>
  `;

  openSheet('任务详情与跟踪日志', html);

  document.getElementById('btnTaskOwner').addEventListener('click', () => {
    document.getElementById('taskOwnerPicker').classList.toggle('hidden');
  });
  document.querySelectorAll('#taskOwnerPicker [data-task-owner]').forEach(btn => {
    btn.addEventListener('click', () => {
      assignTaskOwner(task, btn.dataset.taskOwner);
      openTaskDetailSheet(task.id);
      renderAll();
    });
  });

  document.getElementById('sheetConfirmAdjust')?.addEventListener('click', () => {
    resolvePendingTask(task.id, 'adjust');
    openTaskDetailSheet(task.id);
  });
  document.getElementById('sheetConfirmContinue')?.addEventListener('click', () => {
    resolvePendingTask(task.id, 'continue');
    openTaskDetailSheet(task.id);
  });

  document.getElementById('btnSaveTaskEdit').addEventListener('click', () => {
    task.frequency = document.getElementById('editTaskFreq').value.trim() || task.frequency;
    task.condition = document.getElementById('editTaskCond').value.trim() || task.condition;
    task.pausePolicy = document.getElementById('editTaskPause').value.trim() || task.pausePolicy;
    task.logs.unshift({
      time: `今天 ${nowTimeStr()}`,
      level: 'normal',
      text: `你改了规则：${task.condition}`
    });
    if (task.status === 'needs_confirm') {
      task.status = 'running';
      task.pauseReason = '';
      task.nextCheck = '已按你改的规则继续盯着';
    }
    showToast('规则已更新，我按新规则继续盯着');
    renderAll();
    openTaskDetailSheet(task.id);
  });

  document.getElementById('btnPauseTask')?.addEventListener('click', () => {
    task.status = 'paused';
    task.nextCheck = '已暂停（随时可恢复）';
    task.logs.unshift({ time: `今天 ${nowTimeStr()}`, level: 'normal', text: '用户手动暂停后台监控。' });
    showToast('已暂停该任务监控');
    renderAll();
    openTaskDetailSheet(task.id);
  });

  document.getElementById('btnResumeTask')?.addEventListener('click', () => {
    task.status = 'running';
    task.nextCheck = '已恢复后台持续盯守';
    task.logs.unshift({ time: `今天 ${nowTimeStr()}`, level: 'sage', text: '用户恢复任务运行，继续按规则巡检。' });
    showToast('任务已恢复运行');
    renderAll();
    openTaskDetailSheet(task.id);
  });

  document.getElementById('btnCloseTask')?.addEventListener('click', () => {
    task.status = 'closed';
    task.nextCheck = '任务已关闭归档';
    task.logs.unshift({ time: `今天 ${nowTimeStr()}`, level: 'normal', text: '用户关闭任务，历史跟踪日志已永久归档保留。' });
    showToast('任务已关闭，跟踪日志已留存');
    renderAll();
    openTaskDetailSheet(task.id);
  });
}

function openNewTaskSheet() {
  const html = `
    <p class="rich-card-desc">告诉 Lumi 你想做什么，Lumi 会帮你持续跟进。你可以随时在任务里查看进展和结果。</p>
    <button type="button" class="primary-pill-btn" id="btnStartCreateTask" style="width:100%;padding:12px;font-size:15px">开始创建</button>
  `;
  openSheet('新建一个任务', html);
  document.getElementById('btnStartCreateTask').addEventListener('click', () => {
    closeSheet();
    switchTab('chat');
    const input = document.getElementById('chatInput');
    if (!input) return;
    input.value = '帮我创建一个任务：';
    input.focus();
    const end = input.value.length;
    input.setSelectionRange(end, end);
  });
}

// =========================================================================
// 页面 3：主动推荐渲染与交互
// =========================================================================
function renderTodayPage() {
  const body = document.getElementById('todayBody');
  if (!body) return;
  const pending = state.tasks.filter(t => t.status === 'needs_confirm');
  const tracks = state.recommendations.filter(r => !r.converted);
  const notesConnected = state.connectors.some(c => c.id === 'conn-notion' && c.connected);

  const confirmHtml = pending.length
    ? pending.map(t => `
      <article class="task-card needs-confirm" data-task-id="${t.id}">
        <div class="task-card-head">
          <div>
            <span class="task-type-pill">${escapeHtml(t.type)}</span>
            <h3 class="task-title">${escapeHtml(t.title)}</h3>
          </div>
          <span class="task-status-badge status-${t.status}">${STATUS_LABELS[t.status]}</span>
        </div>
        <div class="task-pause-box"><strong>有新动态：</strong>${escapeHtml(t.pauseReason || t.nextCheck)}</div>
        <div class="task-footer">
          <span>${escapeHtml(t.nextCheck)}</span>
          <span class="task-footer-link">去确认 ›</span>
        </div>
      </article>
    `).join('')
    : `<p class="today-empty">正在盯的事项没有新动态。</p>`;

  const trackHtml = tracks.length
    ? tracks.map(r => `
      <article class="rec-card today-track-card">
        <div class="rec-sources">
          ${r.sources.map(s => `<span class="source-chip ${s.type}">${s.label}</span>`).join('')}
        </div>
        <h3 class="rec-title">${escapeHtml(r.title)}</h3>
        <p class="rec-why">${escapeHtml(r.why)}</p>
        <div class="card-btn-row">
          ${r.taskPreset
            ? `<button class="btn-solid-sm" data-rec-task="${r.id}">开始跟踪</button>`
            : `<button class="btn-outline-sm" data-rec-note="${r.id}">${notesConnected ? '同步到盈亏笔记' : '保存到投资笔记'}</button>`}
          <button class="btn-outline-sm" data-rec-chat="${r.id}">去看看</button>
          <button class="btn-outline-sm" style="color:var(--text-muted)" data-rec-dismiss="${r.id}">暂不需要</button>
        </div>
      </article>
    `).join('')
    : `<p class="today-empty">暂时没有新的跟踪建议。</p>`;

  body.innerHTML = `
    <section class="today-block">
      <div class="today-block-head">
        <h2>待你确认</h2>
        <span>${pending.length}</span>
      </div>
      <div class="card-stack" id="todayConfirmList">${confirmHtml}</div>
    </section>
    <section class="today-block">
      <div class="today-block-head">
        <h2>值得跟踪</h2>
        <span>${tracks.length}</span>
      </div>
      <div class="card-stack" id="todayTrackList">${trackHtml}</div>
    </section>
  `;

  body.querySelectorAll('[data-task-id]').forEach(card => {
    card.addEventListener('click', () => openTaskDetailSheet(card.dataset.taskId));
  });
  bindRecommendationActions(body);
}

function bindRecommendationActions(root) {
  root.querySelectorAll('[data-rec-chat]').forEach(btn => {
    btn.addEventListener('click', () => {
      const rec = state.recommendations.find(r => r.id === btn.dataset.recChat);
      if (!rec) return;
      const session = getActiveSession();
      session.messages.push({
        id: `u-${Date.now()}`,
        role: 'user',
        time: nowTimeStr(),
        text: `我想继续聊聊你刚才主动推荐的方案：「${rec.title}」`
      });
      session.messages.push({
        id: `a-${Date.now() + 1}`,
        role: 'assistant',
        time: nowTimeStr(),
        text: `好的！围绕「${rec.title}」，我已经把相关记忆与测算带入当前对话。核心建议是：${rec.plans[0]}。你想先调整哪一部分的比例或执行时间？`
      });
      switchTab('chat');
      showToast('已带着推荐方案上下文切回主对话');
    });
  });

  root.querySelectorAll('[data-rec-task]').forEach(btn => {
    btn.addEventListener('click', () => {
      const rec = state.recommendations.find(r => r.id === btn.dataset.recTask);
      if (!rec || !rec.taskPreset || rec.converted) return;
      state.tasks.unshift({
        id: `t-${Date.now()}`,
        type: rec.taskPreset.type,
        title: rec.taskPreset.title,
        status: 'running',
        frequency: rec.taskPreset.frequency,
        condition: rec.taskPreset.condition,
        pausePolicy: rec.taskPreset.pausePolicy,
        pauseReason: '',
        nextCheck: '已开始跟踪',
        progress: null,
        logs: [{ time: `今天 ${nowTimeStr()}`, level: 'sage', text: `由 Today 收件箱开始跟踪：「${rec.title}」。` }]
      });
      rec.converted = true;
      showToast('已开始跟踪，可在「任务」里查看');
      renderAll();
    });
  });

  root.querySelectorAll('[data-rec-note]').forEach(btn => {
    btn.addEventListener('click', () => {
      const rec = state.recommendations.find(r => r.id === btn.dataset.recNote);
      if (!rec || rec.converted) return;
      const notesConnected = state.connectors.some(c => c.id === 'conn-notion' && c.connected);
      if (getActiveClient().mode !== 'personal') switchClient('self');
      const note = {
        id: `mem-${Date.now()}`,
        category: 'holding',
        title: '投资笔记 · 英伟达 Q4 逻辑复核',
        content: rec.noteContent,
        source: notesConnected ? '主动洞察同步' : '主动洞察保存',
        refs: 1,
        updatedAt: '今天',
        enabled: true,
        history: [
          { time: `今天 ${nowTimeStr()}`, action: '新增', operator: getActiveClient().operator, before: '', after: rec.noteContent }
        ]
      };
      state.memories.unshift(note);
      logAudit('新增', '新增投资笔记「英伟达 Q4 逻辑复核」', rec.noteContent, `依据：主动洞察${notesConnected ? '方案同步' : '方案保存'}`);
      rec.converted = true;
      if (notesConnected) {
        showToast('已同步至「个人记忆中心 · 持仓与笔记」');
        renderAll();
        return;
      }
      state.highlightedMemoryId = note.id;
      state.memoryCategory = 'holding';
      state.memorySearch = '';
      switchTab('about');
      showToast('已保存到「投资笔记」');
      requestAnimationFrame(() => {
        document.querySelector(`[data-memory-id="${note.id}"]`)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      });
    });
  });

  root.querySelectorAll('[data-rec-dismiss]').forEach(btn => {
    btn.addEventListener('click', () => {
      state.recommendations = state.recommendations.filter(r => r.id !== btn.dataset.recDismiss);
      showToast('已收起该方案，后续将减少同类推送');
      renderAll();
    });
  });
}

function renderDiscoverPage() {
  const activeMemCount = state.memories.filter(m => m.enabled).length;
  const connCount = state.connectors.filter(c => c.connected).length;
  const notesConnected = state.connectors.some(c => c.id === 'conn-notion' && c.connected);

  document.getElementById('insightHeroCard').innerHTML = `
    <div class="insight-hero-title">✨ 我根据你最近的安排，整理了 ${state.recommendations.length} 条建议</div>
    <div class="insight-hero-desc">结合你的 <strong>${activeMemCount} 条个人记忆</strong>、<strong>${connCount} 个已连接应用</strong>和今天的市场与日程，我已按优先级排好。</div>
  `;

  const listEl = document.getElementById('recListContainer');
  const filtered = state.recommendations.filter(r => state.recFilter === 'all' || r.category === state.recFilter);

  if (filtered.length === 0) {
    listEl.innerHTML = `<div class="memory-card" style="text-align:center;color:var(--text-muted);padding:26px;">当前分类下暂无新的主动推荐方案，点击右上角「刷新洞察」获取最新预判。</div>`;
    return;
  }

  listEl.innerHTML = filtered
    .map(
      r => `
    <article class="rec-card">
      <div class="rec-sources">
        ${r.sources.map(s => `<span class="source-chip ${s.type}">${s.label}</span>`).join('')}
      </div>
      <h3 class="rec-title">${r.title}</h3>
      <p class="rec-why">${r.why}</p>
      <div class="rec-plan-box">
        <div class="rec-plan-label">${r.planTitle}</div>
        <ul class="rec-plan-list">
          ${r.plans.map(p => `<li>${p}</li>`).join('')}
        </ul>
      </div>
      <div class="card-btn-row">
        <button class="btn-solid-sm" data-rec-chat="${r.id}">带方案去对话深聊</button>
        ${
          r.taskPreset
            ? r.converted
              ? `<button class="btn-solid-sm done" disabled>✓ 已转为追踪任务</button>`
              : `<button class="btn-outline-sm" data-rec-task="${r.id}">一键转为监控任务</button>`
            : r.converted
            ? `<button class="btn-solid-sm done" disabled>✓ ${notesConnected ? '已同步到盈亏笔记' : '已保存到投资笔记'}</button>`
            : `<button class="btn-outline-sm" data-rec-note="${r.id}">${notesConnected ? '同步到盈亏笔记' : '保存到投资笔记'}</button>`
        }
        <button class="btn-outline-sm" style="color:var(--text-muted)" data-rec-dismiss="${r.id}">暂不需要</button>
      </div>
    </article>
  `
    )
    .join('');

  bindRecommendationActions(listEl);
}

// =========================================================================
// 页面 4：个人记忆中心（含连接应用）渲染与交互
// =========================================================================
// 对话页顶部：当前对话服务对象
// 全局上下文条：任务 / 推荐 / 记忆 / 客户页顶部常驻，始终显示当前服务对象（对话页已有切换条，此处隐藏）
function renderCtxBar() {
  const bar = document.getElementById('globalCtxBar');
  if (!bar) return;
  const c = getActiveClient();
  const isAdvisor = c.mode === 'advisor';
  // 客户归属由客户分段、客户会话和档案详情表达；不再展示全局上下文条。
  const show = false;
  bar.classList.toggle('hidden', !show);
  bar.classList.toggle('advisor', isAdvisor);
  document.getElementById('ctxText').textContent = isAdvisor
    ? `当前：「${c.name}」· 投顾模式 · 留痕归该档案`
    : '当前：我本人 · 个人模式';
}

// 写入归属提示：新增记忆、沟通纪要、任务确认等保存前，明确显示「记到哪里」
function writeTargetHint() {
  const c = getActiveClient();
  if (c.mode !== 'advisor') return '';
  return `<div class="write-target-hint advisor"><span>将记录到：<strong>「${escapeHtml(c.name)}」客户档案</strong></span></div>`;
}

function connectorReadAllowed(connectorId, permKey) {
  const conn = state.connectors.find(item => item.id === connectorId);
  if (!conn || !conn.connected) return false;
  if (!permKey) return true;
  const perm = conn.perms.find(item => item.key === permKey);
  return !perm || perm.enabled;
}

function addKnowledgeFile(file) {
  if (state.knowledgeLibrary.some(item => item.id === file.id)) return false;
  state.knowledgeLibrary.unshift(file);
  return true;
}

function ingestAuthorizedKnowledge() {
  if (!state.settings.knowledgeAutoSave) return [];
  const added = [];
  state.knowledgePending = state.knowledgePending.filter(item => {
    if (item.connectorId && !connectorReadAllowed(item.connectorId, item.permKey)) return true;
    if (addKnowledgeFile({ ...item })) added.push(item);
    return false;
  });
  return added;
}

function saveMinutesToKnowledge(record) {
  if (!record || record.clientId) {
    showToast('客户纪要留在客户档案');
    return null;
  }
  const existing = state.knowledgeLibrary.find(item => item.recordId === record.id);
  if (existing) {
    showToast('这份纪要已在知识库');
    return existing;
  }
  const file = {
    id: `kb-${record.id}`,
    recordId: record.id,
    folder: '手动存入',
    space: 'general',
    name: `${getRecordTitle(record)}.md`,
    kind: 'minutes',
    status: 'processing',
    source: '你点了存进知识库',
    updatedAt: `今天 ${nowTimeStr()}`,
    preview: record.summary || ''
  };
  addKnowledgeFile(file);
  setTimeout(() => {
    const saved = state.knowledgeLibrary.find(item => item.id === file.id);
    if (!saved || saved.status === 'ready') return;
    saved.status = 'ready';
    showToast('纪要已解析完成，可以引用');
    renderAll();
  }, 1400);
  showToast('已存进知识库，解析完成后可以引用');
  return file;
}

function knowledgeStatusText(status) {
  if (status === 'ready') return '可引用';
  if (status === 'pending') return '待引用';
  return '解析中';
}

function knowledgeStatusClass(status) {
  if (status === 'ready' || status === 'pending') return status;
  return 'processing';
}

// 记忆页副标题：随分段与当前服务对象同步
function renderMemoryScope() {
  const sub = document.getElementById('memSubtitle');
  if (!sub) return;
  sub.textContent = state.knowledgeFolder === 'clients'
    ? '客户档案与服务记录'
    : '统一管理你的个人知识';
}
// 「客户」页：客户列表（点击进入客户档案页）
function renderClientsPage(listEl) {
  const target = listEl || document.getElementById('clientListContainer');
  if (!target) return;
  const advisors = state.clients.filter(c => c.mode === 'advisor');
  const addRow = `
    <button type="button" class="client-list-item kb-add-client" id="btnAddClientKb">
      <span class="client-avatar" aria-hidden="true">＋</span>
      <span class="cli-body">
        <span class="cli-name">新建客户</span>
      </span>
    </button>`;
  if (!advisors.length) {
    target.innerHTML = addRow;
    target.querySelector('#btnAddClientKb').addEventListener('click', () => openAddClientSheet());
    return;
  }
  target.innerHTML = advisors
    .map(c => {
      const items = getComplianceItems(c);
      const ok = items.filter(i => i.ok).length;
      const isActive = c.id === state.activeClientId;
      const scoreColor = ok === items.length ? 'var(--sage)' : 'var(--alert)';
      return `
      <button type="button" class="client-list-item ${isActive ? 'active' : ''}" data-client-id="${c.id}">
        <span class="client-avatar">${escapeHtml(c.avatar)}</span>
        <span class="cli-body">
          <span class="cli-name">
            ${escapeHtml(c.name)}
            ${isActive ? '<span class="cli-current">当前</span>' : ''}
          </span>
          <span class="cli-desc">${escapeHtml(c.desc)}</span>
        </span>
        <span class="cli-score" style="color:${scoreColor}">${ok}/${items.length}</span>
      </button>`;
    })
    .join('') + addRow;

  target.querySelector('#btnAddClientKb').addEventListener('click', () => openAddClientSheet());
  target.querySelectorAll('[data-client-id]').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.clientId;
      if (id !== state.activeClientId) switchClient(id);
      state.clientProfileOpen = true;
      const c = getActiveClient();
      showToast(`已进入「${c.name}」的客户档案`);
      renderAll();
    });
  });

  const backButton = document.getElementById('btnBackToClientDirectory');
  if (backButton) {
    backButton.onclick = () => {
      state.clientProfileOpen = false;
      renderAll();
    };
  }

  renderCompliancePanel();
}

function renderCompliancePanel() {
  // 未选择客户时，不显示客户档案与合规区域
  const isAdvisor = getActiveClient().mode === 'advisor';
  const detail = document.getElementById('clientDetailArea');
  if (detail) detail.classList.toggle('hidden', !isAdvisor);
  if (!isAdvisor) return;
  const client = getActiveClient();
  const items = getComplianceItems();
  const okCount = items.filter(i => i.ok).length;
  const allOk = okCount === items.length;
  const pendingItems = items.filter(i => !i.ok);
  const pending = pendingItems[0];
  const summaryEl = document.getElementById('complianceSummary');
  summaryEl.classList.toggle('hidden', allOk);
  if (allOk) {
    summaryEl.innerHTML = '';
  } else {
    summaryEl.innerHTML = `
      <div class="compliance-action-icon">!</div>
      <div class="compliance-action-body">
        <div class="compliance-action-title">${pending.label}待处理</div>
        <div class="check-detail">${pending.detail}</div>
      </div>
      ${pending.action ? `<button class="btn-outline-sm" data-check-action="${pending.action}">${pending.actionLabel}</button>` : ''}
    `;
  }

  document.querySelectorAll('#complianceSummary [data-check-action]').forEach(btn => {
    btn.addEventListener('click', () => {
      const action = btn.dataset.checkAction;
      if (action === 'reassess') {
        const c = getActiveClient();
        c.assessmentWarn = false;
        const riskMem = state.memories.find(m => m.category === 'risk');
        if (riskMem) recordMemoryChange(riskMem, '复评', '风险测评即将到期', '已完成复评，有效期顺延 12 个月');
        logAudit('复评', '完成风险测评复评', '风险测评有效期顺延 12 个月，已留存客户确认', '依据：到期前主动复评');
        showToast('已标记复评完成，并写入合规留痕');
        renderAll();
      } else if (action === 'add-comm') {
        openCommLogSheet();
      } else {
        const cat = action.replace('add-', '');
        openMemoryEditorSheet(null, cat);
      }
    });
  });

  // 留痕时间线
  const filter = state.auditFilter || 'all';
  const list = state.audit.filter(a => filter === 'all' || auditGroupOf(a.type) === filter);
  const listEl = document.getElementById('auditListContainer');
  if (list.length === 0) {
    listEl.innerHTML = `<div class="memory-card" style="text-align:center;color:var(--text-muted);padding:22px;">该分类下暂无留痕记录。</div>`;
    return;
  }
  listEl.innerHTML = list
    .map(a => {
      const g = auditGroupOf(a.type);
      return `
      <article class="audit-card ${g === 'comm' ? 'communication-entry' : ''}" ${g === 'comm' ? `data-communication-audit="${a.id}" tabindex="0" role="button"` : ''}>
        <div class="audit-top">
          <span class="audit-type ${g}">${a.type}</span>
          <span class="audit-time">${escapeHtml(a.time)}</span>
        </div>
        <div class="audit-title">${escapeHtml(a.title)}</div>
        ${a.detail ? `<div class="audit-detail">${escapeHtml(a.detail)}</div>` : ''}
        <div class="audit-meta">
          <span>操作人：${escapeHtml(a.operator)}</span>
          ${a.basis ? `<span>${escapeHtml(a.basis)}</span>` : ''}
        </div>
        ${g === 'comm' ? '<span class="communication-entry-link">查看详情 ›</span>' : ''}
      </article>`;
    })
    .join('');

  listEl.querySelectorAll('[data-communication-audit]').forEach(entry => {
    const openDetail = () => {
      const audit = client.audit.find(item => item.id === entry.dataset.communicationAudit);
      if (audit) openCommunicationDetailSheet(client, audit);
    };
    entry.addEventListener('click', openDetail);
    entry.addEventListener('keydown', event => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        openDetail();
      }
    });
  });
}

function openCommunicationDetailSheet(client, audit) {
  const record = (client.communications || []).find(item => item.id === audit.communicationId) || {
    type: audit.basis?.match(/渠道：([^·]+)/)?.[1] || '沟通',
    clientId: client.mode === 'advisor' ? client.id : null,
    time: audit.time,
    duration: audit.basis?.match(/时长\s*([^·]+)/)?.[1] || '未记录',
    summary: audit.detail || audit.title,
    actions: '',
    transcript: '这是一条历史沟通纪要，未保留原始转写内容。'
  };
  if (client.mode === 'advisor' && !record.clientId) record.clientId = client.id;
  openCommunicationRecordPage(record, client.mode === 'advisor' ? `客户 · ${client.name}` : '个人记录');
}

// 自动总结记录标题：取摘要首句的核心主题（去掉「完成/确认」等动词前缀）
function summarizeRecordTitle(summary) {
  const text = String(summary || '').replace(/\s+/g, ' ').trim();
  const sentence = text.split(/[。！？]/)[0] || '';
  const clause = sentence.split(/[，,；;]/)[0].replace(/^(完成|确认|已|与)/, '').trim();
  const topic = clause.length >= 6 ? clause : sentence;
  if (!topic) return '沟通记录';
  return topic.length > 18 ? `${topic.slice(0, 18)}…` : topic;
}

function getRecordTitle(record) {
  return record.title || summarizeRecordTitle(record.summary);
}

function todoHasFollowUpTime(text) {
  return /(\d{1,2}\s*[:：]\s*\d{2})|(\d{1,2}\s*月\s*\d{1,2}\s*[日号])|(\d{1,2}\s*点)|明天|后天|今晚|下周[一二三四五六日天]?/.test(text);
}

function todoCardHtml(item, index) {
  const reminder = todoHasFollowUpTime(item)
    ? `<button type="button" data-add-reminder="${index}">到点再提醒</button>`
    : '';
  return `
    <article class="todo-remind-card" data-todo-chat="${index}" role="button" tabindex="0">
      <p>${escapeHtml(item)}</p>
      <span class="todo-remind-hint">接着聊 ›</span>
      ${reminder}
    </article>`;
}

function continueTodoInChat(text) {
  const session = getActiveSession();
  session.messages.push(
    { id: `u-${Date.now()}`, role: 'user', time: nowTimeStr(), text: `我们继续聊聊这条待办：${text}` },
    { id: `a-${Date.now() + 1}`, role: 'assistant', time: nowTimeStr(), text: `好，就围绕「${text}」。我可以帮你拆成下一步、确认时间，或准备要带的材料。你想先做哪一步？` }
  );
  if (document.getElementById('page-capture')?.classList.contains('active')) closeCapturePage();
  else if (document.getElementById('page-record')?.classList.contains('active')) closeRecordPage();
  switchTab('chat');
  showToast('已回到对话');
}

function addTodoReminder(text, clientId) {
  state.tasks.unshift({
    id: `t-${Date.now()}`,
    clientId: clientId || null,
    type: '会后提醒',
    title: text,
    status: 'running',
    frequency: '到跟进时间提醒',
    condition: text,
    pausePolicy: '到点后再推送',
    pauseReason: '',
    nextCheck: '到跟进时间再提醒',
    progress: null,
    logs: [{ time: `今天 ${nowTimeStr()}`, level: 'sage', text: `已记下跟进时间，到点再提醒：${text}` }]
  });
  renderAll();
  showToast('已记下，到跟进时间再提醒');
}

function bindTodoCards(root, items, clientId) {
  root.querySelectorAll('[data-todo-chat]').forEach(card => {
    const open = () => {
      const text = items[Number(card.dataset.todoChat)];
      if (text) continueTodoInChat(text);
    };
    card.addEventListener('click', open);
    card.addEventListener('keydown', event => {
      if (event.key !== 'Enter' && event.key !== ' ') return;
      event.preventDefault();
      open();
    });
  });
  root.querySelectorAll('[data-add-reminder]').forEach(btn => {
    btn.addEventListener('click', event => {
      event.stopPropagation();
      if (btn.disabled) return;
      const text = items[Number(btn.dataset.addReminder)];
      if (!text) return;
      addTodoReminder(text, clientId);
      btn.disabled = true;
      btn.textContent = '已记下';
    });
  });
}

// 沟通记录详情页：独立页面展示，左上角返回，不使用弹窗
function openCommunicationRecordPage(record, scopeLabel) {
  const actionItems = record.actions
    ? record.actions.split('\n').map(item => item.replace(/^\d+[.、]\s*/, '').trim()).filter(Boolean)
    : [];
  const actionCards = actionItems.length
    ? actionItems.map((item, index) => todoCardHtml(item, index)).join('')
    : '<p class="capture-transcript-empty">暂无待办</p>';
  const html = `
    <h2 class="record-page-title">${escapeHtml(getRecordTitle(record))}</h2>
    <div class="record-detail-meta">
      <span>${escapeHtml(record.type)} · ${escapeHtml(scopeLabel || '个人记录')}</span>
      <span>${escapeHtml(record.time)} · ${escapeHtml(record.duration)}</span>
    </div>
    <section class="record-detail-section">
      <div class="record-detail-label">沟通摘要</div>
      <div class="record-detail-content">${escapeHtml(record.summary)}</div>
    </section>
    <section class="record-detail-section">
      <div class="record-detail-label">待办</div>
      <div class="record-todo-cards">${actionCards}</div>
    </section>
    ${record.notes ? `<section class="record-detail-section"><div class="record-detail-label">笔记</div><div class="record-detail-content">${escapeHtml(record.notes)}</div></section>` : ''}
    <section class="record-detail-section">
      <div class="record-detail-label">转写原文</div>
      <div class="record-detail-transcript">${escapeHtml(record.transcript)}</div>
    </section>
    <div class="kb-save-row" id="recordKbAction"></div>
  `;
  document.getElementById('recordPageBody').innerHTML = html;
  bindTodoCards(document.getElementById('recordPageBody'), actionItems, record.clientId);
  const kbAction = document.getElementById('recordKbAction');
  const savedFile = state.knowledgeLibrary.find(item => item.recordId === record.id);
  if (record.clientId) {
    kbAction.innerHTML = '<p class="kb-inline-note">客户纪要留在客户档案，不进个人知识库。</p>';
  } else if (savedFile) {
    kbAction.innerHTML = '<button type="button" class="btn-outline-sm" disabled>已在知识库</button>';
  } else {
    kbAction.innerHTML = '<button type="button" class="btn-solid-sm" id="btnRecordSaveKb">存进知识库</button><p class="kb-inline-note">纪要默认留在沟通记录。点这里才写进知识库。</p>';
    document.getElementById('btnRecordSaveKb').addEventListener('click', () => {
      saveMinutesToKnowledge(record);
      openCommunicationRecordPage(record, scopeLabel);
      renderAll();
    });
  }
  showRecordPage(state.activeTab);
}

function showRecordPage(returnTab) {
  state.recordReturnTab = returnTab && returnTab !== 'settings' ? returnTab : 'chat';
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById('page-record').classList.add('active');
  document.getElementById('phoneFrame').classList.add('record-detail-open');
  document.querySelectorAll('.nav-item').forEach(btn => btn.classList.remove('active'));
  document.querySelector('#recordPageBody').parentElement.scrollTop = 0;
}

function closeRecordPage() {
  document.getElementById('phoneFrame').classList.remove('record-detail-open');
  switchTab(state.recordReturnTab || 'chat');
}

function showCapturePage(returnTab) {
  state.recordReturnTab = returnTab && returnTab !== 'settings' && returnTab !== 'record' ? returnTab : 'chat';
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById('page-capture').classList.add('active');
  document.getElementById('phoneFrame').classList.add('record-detail-open');
  document.querySelectorAll('.nav-item').forEach(btn => btn.classList.remove('active'));
  document.getElementById('capturePageBody').scrollTop = 0;
  paintLumiStatus();
}

function closeCapturePage() {
  document.getElementById('phoneFrame').classList.remove('record-detail-open');
  switchTab(state.recordReturnTab || 'chat');
}

function knowledgeSpaceCatalog() {
  const builtin = [
    { id: 'invest', label: '投资研究', icon: 'chart' },
    { id: 'clients', label: '客户管理', icon: 'people' },
    { id: 'work', label: '工作项目', icon: 'briefcase' },
    { id: 'assets', label: '个人资产', icon: 'wallet' },
    { id: 'life', label: '个人生活', icon: 'life' },
    { id: 'general', label: '通用知识', icon: 'books' }
  ];
  const custom = (state.knowledgeCustomSpaces || []).map(space => ({
    id: space.id,
    label: space.label,
    icon: space.icon || 'books',
    custom: true
  }));
  return builtin.concat(custom);
}

/** 打开新建知识空间表单。 */
function openCreateKnowledgeSpaceSheet() {
  openSheet('新建知识空间', `
    <p class="rich-card-desc">创建一个自己的知识空间，用来归拢某一类资料和专题。</p>
    <label class="field-label" for="kbSpaceNameInput">空间名称</label>
    <input class="field-input" id="kbSpaceNameInput" type="text" maxlength="20" placeholder="例如：行业跟踪、家庭账单" />
    <button type="button" class="btn-solid-sm" id="btnCreateKnowledgeSpace" style="width:100%;margin-top:14px">创建</button>
  `);
  const input = document.getElementById('kbSpaceNameInput');
  input?.focus();
  document.getElementById('btnCreateKnowledgeSpace')?.addEventListener('click', () => {
    const label = String(input?.value || '').trim();
    if (!label) {
      showToast('先写一个空间名称');
      input?.focus();
      return;
    }
    if (knowledgeSpaceCatalog().some(space => space.label === label)) {
      showToast('已有同名空间');
      return;
    }
    const id = `space-${Date.now()}`;
    state.knowledgeCustomSpaces = state.knowledgeCustomSpaces || [];
    state.knowledgeCustomSpaces.push({ id, label, icon: 'books' });
    closeSheet();
    openKnowledgeSpace(id);
    showToast(`已创建「${label}」`);
  });
}

function knowledgeSpaceIconHtml(icon) {
  const spaces = { chart: 'chart', people: 'people', briefcase: 'briefcase', wallet: 'wallet', life: 'home', books: 'book' };
  return uiIcon(spaces[icon] || 'book');
}

function knowledgeTopicSpace(topic) {
  if (topic?.spaceId) return topic.spaceId;
  if (topic?.space) return topic.space;
  const spaceIds = (topic?.files || []).map(knowledgeFileSpace);
  if (!spaceIds.length) return 'invest';
  const counts = {};
  spaceIds.forEach(id => { counts[id] = (counts[id] || 0) + 1; });
  return Object.entries(counts).sort((a, b) => b[1] - a[1])[0][0];
}

function knowledgeSpaceStats(spaceId) {
  const topics = knowledgeTopicGroups().filter(topic => topic.files.length >= 2 && knowledgeTopicSpace(topic) === spaceId);
  const files = state.knowledgeLibrary.filter(file => knowledgeFileSpace(file) === spaceId);
  return { topics: topics.length, files: files.length };
}

function knowledgeOrganizeStats() {
  const topics = knowledgeTopicGroups().filter(topic => topic.files.length >= 2);
  const files = state.knowledgeLibrary.length;
  return { topics: topics.length, files };
}

function knowledgeOrganizeLead({ topics, files }) {
  if (topics > 0 && files > 0) return `已整理 ${topics} 个专题，包含 ${files} 份知识资料`;
  if (topics > 0) return `已整理 ${topics} 个专题`;
  if (files > 0) return `已整理 ${files} 份知识资料`;
  return '整理好的专题和资料会出现在下面。';
}

/** 知识空间页标题下的 AI 总结文案（演示用）。 */
function knowledgeSpaceSummary(spaceId) {
  const summaries = {
    invest: '云厂商资本开支与数据中心电价是近期主线；腾讯相关材料已收成专题，仓位接近上限，财报前先观察、不加仓。',
    clients: '客户档案按名单管理。点进具体客户可看沟通与材料，不会按文件名混进其他空间。',
    work: '工作项目资料按专题归拢；Lemmic 官网相关说明已整理，回答时与网站对外文案对齐。',
    assets: '个人资产侧重点在购房首付进度与短债安排；达到专题份数的材料会自动收拢。',
    life: '个人生活资料按主题归类，方便在对话里按需引用，不与投资研究混在一起。',
    general: '通用知识收纳未归入其他空间的纪要与资料；应用里「存进知识库」的内容会到这里。'
  };
  return summaries[spaceId] || '这个空间里的专题与资料会由 AI 整理成简要结论，方便快速浏览。';
}

function knowledgeRecentTopics(limit = 3) {
  return knowledgeTopicGroups()
    .filter(topic => topic.files.length >= 2)
    .slice()
    .sort((a, b) => String(b.files[0]?.updatedAt || '').localeCompare(String(a.files[0]?.updatedAt || '')))
    .slice(0, limit);
}

function knowledgeRecentFiles(limit = 4) {
  return state.knowledgeLibrary
    .slice()
    .sort((a, b) => String(b.updatedAt || '').localeCompare(String(a.updatedAt || '')))
    .slice(0, limit);
}

function topicFileSubtitle(file) {
  const topic = (file.topicIds || [])
    .map(id => knowledgeTopicCatalog().find(item => item.id === id))
    .find(Boolean);
  const status = knowledgeStatusText(file.status);
  if (topic?.name) return `${topic.name} · ${status}`;
  return `${knowledgeSpaceLabel(knowledgeFileSpace(file))} · ${status}`;
}

function leaveKnowledgeSpaceToHome() {
  state.knowledgeScreen = 'home';
  state.knowledgeSearchOpen = false;
  state.knowledgeSearch = '';
  renderKnowledgePage();
}

function openKnowledgeSpace(spaceId) {
  state.knowledgeFolder = spaceId;
  state.knowledgeScreen = 'space';
  state.clientProfileOpen = false;
  renderKnowledgePage();
}

function knowledgeSpaceLabel(spaceId) {
  return knowledgeSpaceCatalog().find(item => item.id === spaceId)?.label || spaceId;
}

function knowledgeFileSpace(file) {
  if (file?.space) return file.space;
  if (file?.kind === 'minutes' || file?.folder === '手动存入') return 'general';
  if (file?.folder === '已授权资料') return file.sourceId === 'plaud' ? 'work' : 'invest';
  if (file?.folder === '研究') return 'invest';
  return 'general';
}

function knowledgeConnectStats() {
  const catalog = knowledgeSourceCatalog();
  const connected = catalog.filter(source => !!state.knowledgeSourceConnected?.[source.id]).length;
  const unconnected = catalog.length - connected;
  return { connected, unconnected, total: catalog.length };
}

function authorizeKnowledgeSource(sourceId) {
  if (!state.knowledgeSourceConnected) state.knowledgeSourceConnected = {};
  state.knowledgeSourceConnected[sourceId] = true;
  const source = knowledgeSourceCatalog().find(item => item.id === sourceId);
  logAudit('授权', `开启「${source?.name || sourceId}」知识来源`, '连接应用后还要选同步范围', '依据：知识库连接');
  showToast(`已连接${source?.name || ''}`);
}

function knowledgeExternalAppRow(source) {
  const container = (source.containers || []).find(item => item.id === state.knowledgeLinks[source.id]);
  const sub = container ? escapeHtml(container.name) : (source.syncLabel || source.connectAction);
  return `
    <button type="button" class="kb-add-app" data-kb-connect-app="${source.id}">
      ${knowledgeSourceMark(source)}
      <span class="kb-add-app-copy">
        <strong>${source.name}</strong>
        <small>${sub}</small>
      </span>
      <span class="kb-add-chevron">${uiIcon('next')}</span>
    </button>`;
}

function renderKnowledgeAddBody() {
  return `
    <button type="button" class="kb-add-card" data-kb-add="upload">
      <span class="kb-add-card-icon upload" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 16V4"/><path d="m7 9 5-5 5 5"/><path d="M4 18h16"/></svg>
      </span>
      <span class="kb-add-card-copy">
        <strong>上传文件</strong>
        <small>PDF、Word、Excel、Markdown 等</small>
      </span>
      <span class="kb-add-chevron">${uiIcon('next')}</span>
    </button>
    <button type="button" class="kb-add-card" data-kb-add="link">
      <span class="kb-add-card-icon link" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 1 0-7l1-1a5 5 0 0 1 7 7l-1 1"/><path d="M14 11a5 5 0 0 1 0 7l-1 1a5 5 0 0 1-7-7l1-1"/></svg>
      </span>
      <span class="kb-add-card-copy">
        <strong>添加网页或链接</strong>
        <small>保存网页文章、研究资料和外部链接</small>
      </span>
      <span class="kb-add-chevron">${uiIcon('next')}</span>
    </button>
    <div class="kb-add-section-label">外部应用</div>
    <div class="kb-add-apps">
      ${knowledgeSourceCatalog().map(knowledgeExternalAppRow).join('')}
    </div>`;
}

function renderKnowledgeConnectZone() {
  const { unconnected } = knowledgeConnectStats();
  const expanded = state.knowledgeConnectExpanded !== false;
  if (!expanded) {
    return `
      <button type="button" class="kb-connect-bar" id="btnKnowledgeConnectExpand">
        <span>添加知识</span>
        ${unconnected ? `<span class="kb-connect-pill warn">${unconnected} 项未连接</span>` : ''}
        <span class="kb-connect-bar-chevron">${uiIcon('next')}</span>
      </button>`;
  }
  return `
    <section class="kb-add-panel">
      <div class="kb-add-panel-head">
        <div>
          <strong class="kb-add-title">添加知识</strong>
          <p class="kb-add-lead">将资料添加到 Lemmic 知识库</p>
        </div>
        <button type="button" class="text-action-btn" id="btnKnowledgeConnectCollapse">收起</button>
      </div>
      ${renderKnowledgeAddBody()}
    </section>`;
}

function bindKnowledgeAddActions(root) {
  root.querySelectorAll('[data-kb-add]').forEach(btn => {
    btn.addEventListener('click', () => {
      showToast(btn.dataset.kbAdd === 'upload' ? '选文件后会解析，点过才用于回答' : '链接整理后会进知识库，点过才用于回答');
    });
  });
  root.querySelectorAll('[data-kb-connect-app]').forEach(btn => {
    btn.addEventListener('click', () => openKnowledgeSourceEntry(btn.dataset.kbConnectApp));
  });
}

function openKnowledgeManageConnectionsSheet() {
  const autoOn = !!state.settings.knowledgeAutoSave;
  const html = `
    <p class="kb-add-lead" style="margin:0 0 12px">将资料添加到 Lemmic 知识库</p>
    ${renderKnowledgeAddBody()}
    <button type="button" class="text-action-btn" id="btnKnowledgeSettingsFromSheet" style="margin-top:12px">${autoOn ? '去设置关闭自动同步' : '去设置开启自动同步'}</button>
  `;
  openSheet('添加知识', html);
  bindKnowledgeAddActions(document.getElementById('sheetBody') || document);
  document.getElementById('btnKnowledgeSettingsFromSheet')?.addEventListener('click', () => {
    closeSheet();
    openSettings('memory', 'assistant');
  });
}

function openKnowledgeSourceEntry(sourceId) {
  const source = knowledgeSourceCatalog().find(item => item.id === sourceId);
  if (!source) return;
  if (!state.knowledgeSourceConnected?.[sourceId]) {
    const html = `
      <p class="rich-card-desc">${source.name} 用来同步${source.unit}里的资料。连上之后，你再选要同步哪一个${source.unit}。</p>
      <button type="button" class="btn-solid-sm" id="btnKnowledgeAuthorize">连接 ${source.name}</button>
    `;
    openSheet(`连接 ${source.name}`, html);
    document.getElementById('btnKnowledgeAuthorize').addEventListener('click', () => {
      authorizeKnowledgeSource(sourceId);
      closeSheet();
      openKnowledgeSourceSheet(sourceId);
    });
    return;
  }
  openKnowledgeSourceSheet(sourceId);
}

function bindKnowledgeConnectZone(root) {
  root.querySelector('#btnKnowledgeConnectExpand')?.addEventListener('click', () => {
    state.knowledgeConnectExpanded = true;
    renderKnowledgePage();
  });
  root.querySelector('#btnKnowledgeConnectCollapse')?.addEventListener('click', () => {
    state.knowledgeConnectExpanded = false;
    renderKnowledgePage();
  });
  bindKnowledgeAddActions(root);
}

function knowledgeTopicMeta(topic) {
  const latest = topic.files.map(file => file.updatedAt || '').filter(Boolean)[0];
  return `${topic.files.length} 份资料${latest ? ` · ${latest.includes('今天') || latest.includes('刚刚') ? '最近更新' : latest}` : ' · 最近更新'}`;
}

function knowledgeSourceCatalog() {
  return [
    {
      id: 'notion',
      name: 'Notion',
      unit: '笔记库',
      connectAction: '连接笔记库',
      syncLabel: '同步笔记库',
      idle: '选一个笔记库',
      sheet: '从 Notion 选笔记库',
      action: '接入这个笔记库',
      emptyToast: '先选一个笔记库',
      hint: '选一个笔记库，库里已经解析好的页面都会出现。点过的才用于回答。混在里面的可以再拿掉。会议纪要、偏好和客户档案不会从这里进来。',
      containers: [
        {
          id: 'notion-invest',
          name: '投资笔记',
          detail: '周记、对照和备忘',
          items: [
            { id: 'notion-tech', name: '科技仓位周记', preview: '科技仓接近上限，本周不再加仓，等财报后再看。' },
            { id: 'notion-house', name: '购房首付对照', preview: '2028 首付进度和每月可投入金额的对照笔记。' },
            { id: 'notion-deposit', name: '定存到期备忘', status: 'processing', preview: '还在解析，完成前不显示。' }
          ]
        },
        {
          id: 'notion-family',
          name: '家庭备忘',
          detail: '混着记的，不相关的可以拿掉',
          items: [
            { id: 'notion-fee', name: '费率对照', preview: '宽基 ETF 和私募费率对照，只保留还在持有的。' },
            { id: 'notion-weekend', name: '周末安排', preview: '家庭出行备忘，和投资无关，可以拿掉。' }
          ]
        }
      ]
    },
    {
      id: 'drive',
      name: 'Google Drive',
      unit: '文件夹',
      connectAction: '连接文件夹',
      syncLabel: '同步文件夹',
      idle: '选一个文件夹',
      sheet: '从 Google Drive 选文件夹',
      action: '接入这个文件夹',
      emptyToast: '先选一个文件夹',
      hint: '选一个文件夹，里面已经解析好的文件都会出现。点过的才用于回答。混在里面的可以再拿掉。会议纪要、偏好和客户档案不会从这里进来。',
      containers: [
        {
          id: 'drive-research',
          name: '研究',
          detail: '券商材料',
          items: [
            { id: 'drive-weekly', name: '本周券商观点.pdf', preview: '本周券商观点摘要，只保留和现有持仓相关的部分。' }
          ]
        },
        {
          id: 'drive-family',
          name: '家庭文件',
          detail: '扫描件，不相关的可以拿掉',
          items: [
            { id: 'drive-policy', name: '保单扫描.pdf', status: 'processing', preview: '还在解析，完成前不显示。' },
            { id: 'drive-contract', name: '购房合同扫描.pdf', preview: '房产合同扫描，和当前研究无关的话可以拿掉。' }
          ]
        }
      ]
    },
    {
      id: 'plaud',
      name: 'Plaud',
      unit: '录音库',
      connectAction: '连接录音库',
      syncLabel: '同步录音库',
      idle: '选一个录音库',
      sheet: '从 Plaud 选录音库',
      action: '接入这个录音库',
      emptyToast: '先选一个录音库',
      hint: '选一个录音库，里面已经整理好的录音都会出现。点过的才用于回答。混在里面的可以再拿掉。',
      containers: [
        {
          id: 'plaud-work',
          name: '工作录音',
          detail: '会议和沟通',
          items: [
            { id: 'plaud-house', name: '购房首付沟通.md', preview: '会上对齐了首付进度，每月放进去的部分继续放短债。' },
            { id: 'plaud-tencent', name: '腾讯仓位沟通.md', preview: '财报前先不加仓，等广告和游戏收入再对上次的买入理由。' }
          ]
        },
        {
          id: 'plaud-personal',
          name: '随手记',
          detail: '短录音，不相关的可以拿掉',
          items: [
            { id: 'plaud-weekend', name: '周末安排.md', status: 'processing', preview: '还在整理，完成前不显示。' }
          ]
        }
      ]
    }
  ];
}

function knowledgeSourceMark(source) {
  const file = {
    notion: 'assets/notion-logo.svg',
    drive: 'assets/drive-logo.svg',
    plaud: 'assets/plaud-logo.png'
  }[source.id];
  return file ? `<img class="kb-source-logo" src="${file}" alt="" />` : '';
}

function visibleKnowledgeItems(source, container) {
  const skipped = new Set(state.knowledgeSkipped[source.id] || []);
  return container.items.filter(item => item.status !== 'processing' && !skipped.has(item.id));
}

function applyKnowledgeContainer(source, containerId) {
  const container = source.containers.find(item => item.id === containerId);
  if (!container) return [];
  state.knowledgeLinks[source.id] = containerId;
  if (!state.knowledgeSourceConnected) state.knowledgeSourceConnected = {};
  state.knowledgeSourceConnected[source.id] = true;
  const incoming = visibleKnowledgeItems(source, container);
  const keepIds = incoming.map(item => item.id);
  state.knowledgeLibrary = state.knowledgeLibrary.filter(file => file.sourceId !== source.id || keepIds.includes(file.id));
  incoming.forEach(item => {
    if (state.knowledgeLibrary.some(file => file.id === item.id)) return;
    state.knowledgeLibrary.unshift({
      id: item.id,
      folder: '已授权资料',
      space: source.id === 'plaud' ? 'work' : 'invest',
      name: item.name,
      kind: 'connector',
      status: 'pending',
      source: `${source.name} · ${container.name}`,
      sourceId: source.id,
      containerId: container.id,
      updatedAt: '刚刚',
      preview: item.preview
    });
  });
  return incoming;
}

function openKnowledgeSourceSheet(sourceId) {
  const source = knowledgeSourceCatalog().find(item => item.id === sourceId);
  if (!source) return;
  if (!state.knowledgeSourceConnected?.[sourceId]) {
    openKnowledgeSourceEntry(sourceId);
    return;
  }
  const current = state.knowledgeLinks[source.id] || '';
  const html = `
    <p class="rich-card-desc">${source.hint}</p>
    <div class="card-stack">
      ${source.containers.map(container => {
        const readyCount = container.items.filter(item => item.status !== 'processing').length;
        const parsing = container.items.filter(item => item.status === 'processing').length;
        const meta = `${readyCount} 份会出现${parsing ? ` · ${parsing} 份还在解析` : ''}`;
        return `
          <label class="kb-source-pick">
            <input type="radio" name="kbContainer" value="${container.id}" ${current === container.id ? 'checked' : ''} />
            <span>
              <strong>${escapeHtml(container.name)}</strong>
              <small>${escapeHtml(container.detail)} · ${meta}</small>
            </span>
          </label>`;
      }).join('')}
    </div>
    <button type="button" class="btn-solid-sm" id="btnKnowledgeSourceSave">${source.action}</button>
  `;
  openSheet(source.sheet, html);
  document.getElementById('btnKnowledgeSourceSave').addEventListener('click', () => {
    const selected = document.querySelector('input[name="kbContainer"]:checked');
    if (!selected) {
      showToast(source.emptyToast);
      return;
    }
    const container = source.containers.find(item => item.id === selected.value);
    const incoming = applyKnowledgeContainer(source, selected.value);
    closeSheet();
    renderKnowledgePage();
    const stillParsing = container && container.items.some(item => item.status === 'processing') && !container.items.some(item => item.status !== 'processing' && !(state.knowledgeSkipped[source.id] || []).includes(item.id));
    showToast(incoming.length ? '已出现在知识库，点过的才用于回答' : (stillParsing ? '还在解析，完成前不显示' : `这个${source.unit}里可以引用的都已拿掉`));
  });
}

function knowledgeTopicCatalog() {
  return [
    { id: 'tp-tencent', kind: 'AI 整理', name: '腾讯', spaceId: 'invest', line: '仓位接近上限，财报前先不加。上次的买入理由，等财报再对。' },
    { id: 'tp-house', kind: 'AI 整理', name: '2028 购房首付', spaceId: 'assets', line: '2028 上半年首付目标 120 万，现在完成 82.2 万。每月放进去的部分继续放短债。' },
    { id: 'tp-lemmic', kind: 'AI 整理', name: 'Lemmic 官网', spaceId: 'work', line: '网站上的产品介绍、知识库说明和对外文案，回答时会和 App 里这份对齐。' },
    { id: 'tp-power', kind: '专题', name: '数据中心电价', line: '只有一份，先不成专题。' }
  ];
}

function knowledgeTopicGroups() {
  const dismissed = new Set(state.knowledgeTopicDismissed || []);
  return knowledgeTopicCatalog().map(topic => ({
    ...topic,
    files: state.knowledgeLibrary.filter(file => file.status === 'ready' && (file.topicIds || []).includes(topic.id))
  })).filter(topic => !dismissed.has(topic.id) && topic.files.length > 0);
}

function findFormedKnowledgeTopic(topicId) {
  return knowledgeTopicGroups().find(topic => topic.id === topicId && topic.files.length >= 2) || null;
}

/** 统一的「问 Lumi」底栏：推荐问法 + 输入框 + 右侧按钮。 */
function kbAskDockHtml({ suggestId, suggestText, formId, inputId, placeholder }) {
  return `
    ${suggestText ? `<button type="button" class="kb-ask-suggest" id="${suggestId}">${escapeHtml(suggestText)}</button>` : ''}
    <form class="kb-ask-bar" id="${formId}">
      <input type="text" id="${inputId}" placeholder="${escapeHtml(placeholder)}" autocomplete="off" />
      <button type="submit" class="kb-ask-submit">问 Lumi</button>
    </form>
  `;
}

function bindKbAskDock({ suggestId, formId, inputId, onAsk }) {
  const run = question => onAsk(question);
  document.getElementById(suggestId)?.addEventListener('click', () => {
    const text = document.getElementById(suggestId)?.textContent || '';
    run(text);
  });
  document.getElementById(formId)?.addEventListener('submit', event => {
    event.preventDefault();
    run(document.getElementById(inputId)?.value);
  });
}

/** 专题页推荐问法（演示用）。 */
function knowledgeTopicSuggest(topic) {
  const map = {
    'tp-tencent': '腾讯仓位接近上限，财报前该怎么处理？',
    'tp-house': '按现在的首付进度，每月还要补多少？',
    'tp-lemmic': '网站和 App 的知识库口径怎么对齐？'
  };
  return map[topic.id] || `关于「${topic.name}」，还有哪些关键结论？`;
}

/** 知识空间推荐问法（演示用）。 */
function knowledgeSpaceSuggest(spaceId) {
  const map = {
    invest: '腾讯仓位接近上限，财报前该怎么处理？',
    assets: '按现在的首付进度，每月还要补多少？',
    work: '网站和 App 的知识库口径怎么对齐？',
    clients: '这位客户最近还缺哪些关键资料？',
    life: '个人生活里最近有哪些值得记住的安排？',
    general: '通用知识里有哪些可以马上用在回答里？'
  };
  const label = knowledgeSpaceLabel(spaceId);
  return map[spaceId] || `关于「${label}」，还有哪些关键结论？`;
}

/** 资料详情推荐问法（演示用）。 */
function knowledgeFileSuggest(file) {
  if (file.sourceRef?.type === 'report') return '这份资料里最关键的结论是什么？';
  if (!file) return '这份资料里最关键的结论是什么？';
  if (file.preview) {
    const short = String(file.preview).replace(/\s+/g, ' ').trim();
    return short.length > 28 ? `${short.slice(0, 28)}…怎么看？` : `${short} 怎么看？`;
  }
  return `就「${file.name}」接着问`;
}

function knowledgeFileDisplayPath(file) {
  return `知识库/${knowledgeSpaceLabel(knowledgeFileSpace(file))}/${file.name}`;
}

function researchSessionSourceRef(session) {
  if (!session) return null;
  const hint = session.subject || '';
  const kb = state.knowledgeLibrary.find(file => {
    if (file.status !== 'ready') return false;
    if (hint && file.name.includes(hint.slice(0, 6))) return true;
    if (session.summary && file.preview && file.preview.includes(String(session.summary).slice(0, 8))) return true;
    return false;
  });
  if (kb) {
    return { type: 'knowledge', fileId: kb.id, path: knowledgeFileDisplayPath(kb), name: kb.name };
  }
  const topic = (researchTopicTitle(session.researchId) || session.subject || '研究结果')
    .replace(/[\\/:*?"<>|]/g, '')
    .slice(0, 24);
  const runSuffix = (session.runIndex || 1) > 1 ? `/第${session.runIndex}次` : '';
  const fileName = `${topic}${runSuffix}.md`;
  return {
    type: 'research',
    researchId: session.id,
    path: `研究记录/${topic}${runSuffix}.md`,
    name: fileName
  };
}

/** 带着上下文去主对话提问。 */
function askLumiWithContext({ question, reply, toast, beforeSwitch, sourceRef }) {
  const text = String(question || '').trim();
  if (!text) {
    showToast('先写一句要问的问题');
    return;
  }
  const session = getActiveSession();
  const researchRunId = sourceRef?.type === 'research' ? sourceRef.researchId : null;
  const reportContextRunId = sourceRef?.type === 'report' ? sourceRef.runId : null;
  session.messages.push(
    {
      id: `u-${Date.now()}`,
      role: 'user',
      time: nowTimeStr(),
      text,
      sourceRef: sourceRef || null,
      researchRunId, reportContextRunId
    },
    { id: `a-${Date.now() + 1}`, role: 'assistant', time: nowTimeStr(), text: reply, researchRunId, reportContextRunId }
  );
  beforeSwitch?.();
  switchTab('chat');
  showToast(toast || '已带着上下文去问 Lumi');
}

/** 带着专题上下文去主对话提问。 */
function askLumiAboutTopic(topic, question) {
  const sources = topic.files.map(file => file.name).join('、');
  const primary = topic.files.find(file => file.status === 'ready') || topic.files[0];
  const sourceRef = primary
    ? { type: 'knowledge', fileId: primary.id, path: knowledgeFileDisplayPath(primary), name: primary.name }
    : { type: 'topic', topicId: topic.id, path: `知识库/专题/${topic.name}`, name: topic.name };
  askLumiWithContext({
    question,
    reply: `已对齐专题「${topic.name}」里的资料（${sources}）。${topic.line}`,
    toast: '已带着这个专题去问 Lumi',
    beforeSwitch: () => closeKnowledgeTopicPage(),
    sourceRef
  });
}

/** 带着知识空间上下文去主对话提问。 */
function askLumiAboutSpace(spaceId, question) {
  const label = knowledgeSpaceLabel(spaceId);
  askLumiWithContext({
    question,
    reply: `已对齐知识空间「${label}」。${knowledgeSpaceSummary(spaceId)}`,
    toast: '已带着这个知识空间去问 Lumi'
  });
}

/** 带着单份资料上下文去主对话提问。 */
function researchSessionSuggest(session) {
  if (!session) return '这项研究里最关键的结论是什么？';
  if ((session.subject || '').includes('教育金')) return '教育金这笔为什么更建议红利？';
  const short = (session.subject || '这项研究').slice(0, 18);
  return `就「${short}」接着问`;
}

function askLumiAboutResearch(session, question) {
  if (!session) return;
  const text = String(question || '').trim();
  if (!text) {
    showToast('先写一句要问的问题');
    return;
  }
  const onPage =
    document.getElementById('page-research')?.classList.contains('active') && state.researchReadingId === session.id;
  if (!onPage) openResearchPage(session.id, { scroll: 'bottom' });
  askLumiInResearchEntry({ key: session.id, run: session }, text);
}

function bindResearchAskDock(entry, { clarify = null, actions = '' } = {}) {
  const dock = document.getElementById('researchPageActions');
  const answering = clarify?.card.status === 'editing';
  const mode = `${entry.key}:${answering ? `answer:${clarify.card.index}` : 'ask'}`;
  const draft = dock.dataset.composerMode === mode ? dock.querySelector('input')?.value : '';
  const formId = clarify ? 'threadClarifyForm' : 'researchAskForm';
  const inputId = clarify ? 'threadClarifyInput' : 'researchAskInput';
  const suggestId = 'btnResearchSuggest';
  const suggestText = !actions && ['running', 'done'].includes(entry.run?.status) ? researchSessionSuggest(entry.run) : '';
  const placeholder = answering ? '写下这一题的答案…' : '补充细节或接着问…';
  dock.dataset.composerMode = mode;
  dock.innerHTML = actions + kbAskDockHtml({ suggestId, suggestText, formId, inputId, placeholder });
  const input = document.getElementById(inputId);
  input.value = draft || '';
  input.setAttribute('aria-label', placeholder);
  bindKbAskDock({ suggestId, formId, inputId, onAsk: value => {
    const text = String(value || '').trim();
    if (!text) return showToast(answering ? '先写下这一题的答案' : '先写一句要问的问题');
    input.value = '';
    if (answering) applyResearchCustomAnswer(getActiveSession(), clarify, text);
    else askLumiInResearchEntry(entry, text, clarify);
  } });
}

function askLumiAboutFile(file, question) {
  if (file.status !== 'ready') {
    showToast('还在解析，完成后再引用');
    return;
  }
  const excerpt = file.sourceRef?.type === 'report'
    ? file.preview.split(/\n+/).find(line => line.length > 32) || file.name
    : file.preview;
  askLumiWithContext({
    question: question || `就知识库里的「${file.name}」接着问`,
    reply: `已带上「${file.name}」。这份资料来自${file.source}。${excerpt}`,
    toast: '已带上这份资料',
    beforeSwitch: () => {
      if (state.reportPreview) {
        state.reportPreview = null;
        state.researchReadingId = null;
        return;
      }
      state.knowledgePreviewId = null;
      syncKnowledgePreviewChrome(false);
    },
    sourceRef: file.sourceRef || { type: 'knowledge', fileId: file.id, path: knowledgeFileDisplayPath(file), name: file.name }
  });
}

/** 同步知识库底栏「问 Lumi」：空间页 / 资料详情共用。 */
function syncKnowledgeAskDock() {
  const dock = document.getElementById('knowledgeAskDock');
  if (!dock) return;
  const preview = currentFilePreview();
  const onSpace = state.knowledgeScreen === 'space' && !preview && !(state.knowledgeFolder === 'clients' && state.clientProfileOpen);
  if (preview && (state.reportPreview ? preview.status === 'ready' : preview.status !== 'pending')) {
    const suggest = knowledgeFileSuggest(preview);
    dock.classList.remove('hidden');
    dock.innerHTML = kbAskDockHtml({
      suggestId: 'btnKnowledgeFileSuggest',
      suggestText: suggest,
      formId: 'knowledgeFileAskForm',
      inputId: 'knowledgeFileAskInput',
      placeholder: '基于资料提问'
    });
    bindKbAskDock({
      suggestId: 'btnKnowledgeFileSuggest',
      formId: 'knowledgeFileAskForm',
      inputId: 'knowledgeFileAskInput',
      onAsk: question => askLumiAboutFile(preview, question)
    });
    return;
  }
  if (onSpace) {
    const spaceId = state.knowledgeFolder || 'invest';
    const suggest = knowledgeSpaceSuggest(spaceId);
    dock.classList.remove('hidden');
    dock.innerHTML = kbAskDockHtml({
      suggestId: 'btnKnowledgeSpaceSuggest',
      suggestText: suggest,
      formId: 'knowledgeSpaceAskForm',
      inputId: 'knowledgeSpaceAskInput',
      placeholder: '基于知识空间提问'
    });
    bindKbAskDock({
      suggestId: 'btnKnowledgeSpaceSuggest',
      formId: 'knowledgeSpaceAskForm',
      inputId: 'knowledgeSpaceAskInput',
      onAsk: question => askLumiAboutSpace(spaceId, question)
    });
    return;
  }
  dock.classList.add('hidden');
  dock.innerHTML = '';
}

function renderKnowledgeTopicPage() {
  const topic = findFormedKnowledgeTopic(state.knowledgeTopicId);
  const body = document.getElementById('topicPageBody');
  const title = document.getElementById('topicPageTitle');
  const dock = document.getElementById('topicPageActions');
  if (!topic || !body) {
    closeKnowledgeTopicPage();
    return;
  }
  if (title) title.textContent = topic.name;
  const suggest = knowledgeTopicSuggest(topic);
  const files = topic.files.map(file => `
    <button type="button" class="kb-row" data-topic-file="${file.id}">
      <span class="kb-status ${knowledgeStatusClass(file.status)}">${knowledgeStatusText(file.status)}</span>
      <span class="kb-row-body">
        <span class="kb-row-name">${escapeHtml(file.name)}</span>
        <span class="kb-row-meta">${escapeHtml(file.preview)}</span>
      </span>
    </button>
  `).join('');
  const aiPoints = topic.files.map(file => `
    <article class="kb-topic-point">
      <strong>${escapeHtml(file.name)}</strong>
      <p>${escapeHtml(file.preview)}</p>
    </article>
  `).join('');
  body.innerHTML = `
    <div class="kb-topic-tabs" role="tablist" aria-label="专题视图">
      <button type="button" class="kb-topic-tab active" data-topic-tab="content" role="tab" aria-selected="true">内容</button>
      <button type="button" class="kb-topic-tab" data-topic-tab="ai" role="tab" aria-selected="false">AI要点</button>
    </div>
    <div class="kb-topic-panel" data-topic-panel="content">
      <div class="card-stack">${files}</div>
    </div>
    <div class="kb-topic-panel hidden" data-topic-panel="ai">
      <section class="kb-space-summary">
        <h3 class="kb-section-title">专题结论</h3>
        <p class="kb-space-summary-body">${escapeHtml(topic.line)}</p>
      </section>
      <section class="kb-block">
        <h3 class="kb-section-title">资料要点</h3>
        <div class="kb-topic-points">${aiPoints}</div>
      </section>
    </div>
  `;
  if (dock) {
    dock.innerHTML = kbAskDockHtml({
      suggestId: 'btnTopicSuggest',
      suggestText: suggest,
      formId: 'topicAskForm',
      inputId: 'topicAskInput',
      placeholder: '基于专题提问'
    });
  }
  body.querySelectorAll('[data-topic-tab]').forEach(btn => {
    btn.addEventListener('click', () => {
      const tab = btn.dataset.topicTab;
      body.querySelectorAll('[data-topic-tab]').forEach(item => {
        const on = item.dataset.topicTab === tab;
        item.classList.toggle('active', on);
        item.setAttribute('aria-selected', on ? 'true' : 'false');
      });
      body.querySelectorAll('[data-topic-panel]').forEach(panel => {
        panel.classList.toggle('hidden', panel.dataset.topicPanel !== tab);
      });
    });
  });
  body.querySelectorAll('[data-topic-file]').forEach(btn => {
    btn.addEventListener('click', () => {
      state.knowledgePreviewId = btn.dataset.topicFile;
      document.getElementById('page-topic')?.classList.remove('active');
      document.getElementById('phoneFrame')?.classList.remove('record-detail-open');
      switchTab('memory');
    });
  });
  const moreBtn = document.getElementById('btnTopicMore');
  const moreMenu = document.getElementById('topicMoreMenu');
  const closeTopicMoreMenu = () => {
    moreMenu?.classList.add('hidden');
    moreBtn?.setAttribute('aria-expanded', 'false');
  };
  moreBtn?.addEventListener('click', event => {
    event.stopPropagation();
    const open = moreMenu?.classList.toggle('hidden') === false;
    moreBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  document.getElementById('btnTopicDismiss')?.addEventListener('click', () => {
    closeTopicMoreMenu();
    state.knowledgeTopicDismissed = state.knowledgeTopicDismissed || [];
    if (!state.knowledgeTopicDismissed.includes(topic.id)) state.knowledgeTopicDismissed.push(topic.id);
    showToast('专题取消了，材料还在');
    closeKnowledgeTopicPage();
  });
  document.getElementById('btnTopicKeepNote')?.addEventListener('click', () => {
    closeTopicMoreMenu();
    showToast('材料还留在知识库');
  });
  bindKbAskDock({
    suggestId: 'btnTopicSuggest',
    formId: 'topicAskForm',
    inputId: 'topicAskInput',
    onAsk: question => askLumiAboutTopic(topic, question)
  });
  document.addEventListener('click', closeTopicMoreMenu, { once: true });
}

function openKnowledgeTopicPage(topicId) {
  if (!findFormedKnowledgeTopic(topicId)) return;
  state.knowledgeTopicId = topicId;
  state.knowledgePreviewId = null;
  renderKnowledgeTopicPage();
  const topicBody = document.getElementById('topicPageBody');
  if (topicBody) topicBody.scrollTop = 0;
  document.querySelectorAll('.page').forEach(page => page.classList.remove('active'));
  document.getElementById('page-topic')?.classList.add('active');
  document.getElementById('phoneFrame')?.classList.add('record-detail-open');
  document.querySelectorAll('.nav-item').forEach(btn => btn.classList.remove('active'));
}

function closeKnowledgeTopicPage() {
  state.knowledgeTopicId = '';
  const dock = document.getElementById('topicPageActions');
  if (dock) dock.innerHTML = '';
  document.getElementById('phoneFrame')?.classList.remove('record-detail-open');
  switchTab('memory');
}

function ensureKnowledgeTopicDemo() {
  const extras = [
    {
      id: 'kb-topic-tencent-hold',
      folder: '研究',
      name: '腾讯持仓说明.md',
      kind: 'research',
      status: 'ready',
      topicIds: ['tp-tencent'],
      source: '已用于回答',
      updatedAt: '今天 10:00',
      preview: '腾讯仓位接近上限，财报前先不加仓。'
    },
    {
      id: 'kb-topic-tencent-earn',
      folder: '研究',
      name: '腾讯财报对照.md',
      kind: 'research',
      status: 'ready',
      topicIds: ['tp-tencent'],
      source: '已用于回答',
      updatedAt: '今天 10:00',
      preview: '对照上次买入理由，看财报后的广告和游戏收入还成不成立。'
    },
    {
      id: 'kb-topic-house-progress',
      folder: '研究',
      name: '首付进度对照.md',
      kind: 'research',
      status: 'ready',
      topicIds: ['tp-house'],
      space: 'assets',
      source: '已用于回答',
      updatedAt: '今天 09:10',
      preview: '2028 上半年首付 120 万，现在完成 82.2 万。'
    },
    {
      id: 'kb-topic-house-monthly',
      folder: '研究',
      name: '每月可投入说明.md',
      kind: 'research',
      status: 'ready',
      topicIds: ['tp-house'],
      space: 'assets',
      source: '已用于回答',
      updatedAt: '今天 09:10',
      preview: '每月能放进首付的部分，继续放短债。'
    },
    {
      id: 'kb-topic-lemmic-intro',
      folder: '已授权资料',
      name: 'Lemmic 产品介绍.md',
      kind: 'research',
      status: 'ready',
      topicIds: ['tp-lemmic'],
      space: 'work',
      source: 'Lemmic 网站知识库',
      updatedAt: '今天 09:40',
      preview: '智能研究助理和能力边界，对外口径和站内一致。'
    },
    {
      id: 'kb-topic-lemmic-kb',
      folder: '已授权资料',
      name: '网站知识库说明.md',
      kind: 'research',
      status: 'ready',
      topicIds: ['tp-lemmic'],
      space: 'work',
      source: 'Lemmic 网站知识库',
      updatedAt: '今天 09:40',
      preview: '网站与 App 共用一份个人资料，专题在 App 里自动整理。'
    },
    {
      id: 'kb-topic-power',
      folder: '研究',
      name: '数据中心电价备忘.md',
      kind: 'research',
      status: 'ready',
      topicIds: ['tp-power'],
      source: '已用于回答',
      updatedAt: '刚刚',
      preview: '美国数据中心电价若继续涨，三家云厂商谁更受影响。只有这一份。'
    }
  ];
  extras.forEach(file => {
    if (!state.knowledgeLibrary.some(item => item.id === file.id)) state.knowledgeLibrary.unshift(file);
  });
}

function leaveKnowledgePreview() {
  if (state.reportPreview) {
    const { returnRunId, returnThread, parentThread, listNav, originScrollId, scrollTop } = state.reportPreview;
    switchTab('chat');
    state.researchListNav = listNav;
    if (returnThread) openResearchConversation(returnThread);
    else if (returnRunId) {
      openResearchPage(returnRunId);
      state.researchParentThread = parentThread;
    }
    document.getElementById(originScrollId).scrollTop = scrollTop;
    return;
  }
  const topicId = state.knowledgeTopicId;
  state.knowledgePreviewId = null;
  if (topicId && findFormedKnowledgeTopic(topicId)) {
    openKnowledgeTopicPage(topicId);
    return;
  }
  renderKnowledgePage();
}

function currentFilePreview() {
  return state.reportPreview || state.knowledgeLibrary.find(item => item.id === state.knowledgePreviewId);
}

function syncKnowledgePreviewChrome(previewOpen) {
  const frame = document.getElementById('phoneFrame');
  const showClientProfile = state.knowledgeFolder === 'clients' && state.clientProfileOpen;
  const onSpace = state.knowledgeScreen === 'space' && !previewOpen && !showClientProfile;
  const immersive = previewOpen || onSpace;

  document.getElementById('knowledgePreviewHeader')?.classList.toggle('hidden', !previewOpen);
  document.getElementById('knowledgeSpaceHeader')?.classList.toggle('hidden', !onSpace);
  document.getElementById('memoryPageHeader')?.classList.toggle('hidden', previewOpen || showClientProfile || onSpace);
  syncKnowledgeAskDock();

  if (previewOpen && frame) frame.dataset.knowledgePreview = '1';
  else if (frame?.dataset.knowledgePreview === '1') delete frame.dataset.knowledgePreview;

  if (immersive && state.activeTab === 'memory') {
    frame?.classList.add('record-detail-open');
    return;
  }
  const detailOpen = ['page-topic', 'page-research', 'page-record', 'page-capture'].some(id => document.getElementById(id)?.classList.contains('active'));
  if (!detailOpen) frame?.classList.remove('record-detail-open');
}

function lumiGuideHtml(text) {
  return `
    <div class="kb-guide">
      <div class="kb-lumi" aria-hidden="true">
        <div class="lumi-stage lh-mini">
          <div class="lumi-avatar-3d">
            <span class="lumi-aura"></span>
            <span class="lumi-ring"></span>
            <span class="lumi-disc">
              <img src="assets/lumi-avatar.jpg" alt="" />
              <span class="lumi-shine"></span>
            </span>
            <span class="lumi-spark s1"></span>
            <span class="lumi-spark s2"></span>
            <span class="lumi-spark s3"></span>
          </div>
        </div>
      </div>
      <p class="kb-hint-speech">${escapeHtml(text)}</p>
    </div>`;
}

function knowledgeHoldGuide(records) {
  if (!records.length) return '';
  if (records.length === 1) return '这场沟通还在记录里。存进知识库之后，回答才能用上。';
  return `还有 ${records.length} 条沟通还在记录里。存进知识库之后，回答才能用上。`;
}

function syncKnowledgeSearchBar() {
  const open = state.knowledgeSearchOpen || !!state.knowledgeSearch.trim();
  const preview = !!(state.reportPreview || state.knowledgePreviewId);
  const showClientProfile = state.knowledgeFolder === 'clients' && state.clientProfileOpen;
  const onSpace = state.knowledgeScreen === 'space' && !preview && !showClientProfile;
  const visible = open && !preview && !showClientProfile && !onSpace;
  document.getElementById('knowledgeSearchBar')?.classList.toggle('hidden', !visible);
  document.getElementById('btnKnowledgeSearch')?.classList.toggle('active', open);
  const input = document.getElementById('knowledgeSearchInput');
  if (input && document.activeElement !== input && input.value !== state.knowledgeSearch) {
    input.value = state.knowledgeSearch;
  }
}

function renderKnowledgePage() {
  const listView = document.getElementById('knowledgeListView');
  const previewView = document.getElementById('knowledgePreviewView');
  if (!listView || !previewView) return;
  // 默认状态就带上专题示例，避免首页「最近更新的专题」空白
  ensureKnowledgeTopicDemo();
  const preview = currentFilePreview();
  syncKnowledgePreviewChrome(!!preview);
  syncKnowledgeSearchBar();
  if (preview) {
    listView.classList.add('hidden');
    previewView.classList.remove('hidden');
    const ready = preview.status === 'ready';
    const pending = preview.status === 'pending';
    const statusText = preview.status === 'unavailable' ? '暂不可预览' : knowledgeStatusText(preview.status);
    const metaParts = [statusText, preview.folder, preview.source, preview.updatedAt].filter(Boolean);
    previewView.innerHTML = `
      <article class="kb-preview">
        <h2 class="kb-preview-title">${escapeHtml(preview.name)}</h2>
        <p class="kb-preview-meta">${escapeHtml(metaParts.join(' · '))}</p>
        <div class="kb-body">${escapeHtml(preview.preview)}</div>
        ${pending || preview.sourceId ? `
        <div class="card-btn-row">
          ${pending ? '<button type="button" class="btn-solid-sm" id="btnKnowledgeCite">用于回答</button>' : ''}
          ${preview.sourceId ? '<button type="button" class="btn-outline-sm" id="btnKnowledgeDismiss">不引用这份</button>' : ''}
        </div>` : ''}
        ${pending ? '<p class="kb-inline-note">点一下才用于回答。</p>' : ''}
        ${!ready && !pending && !state.reportPreview ? '<p class="kb-inline-note">解析完成前不能引用。</p>' : ''}
      </article>
    `;
    document.getElementById('btnKnowledgeCite')?.addEventListener('click', () => {
      preview.status = 'ready';
      renderKnowledgePage();
      showToast('这份可以用于回答了');
    });
    document.getElementById('btnKnowledgeDismiss')?.addEventListener('click', () => {
      const skipped = state.knowledgeSkipped[preview.sourceId] || [];
      if (!skipped.includes(preview.id)) skipped.push(preview.id);
      state.knowledgeSkipped[preview.sourceId] = skipped;
      state.knowledgeLibrary = state.knowledgeLibrary.filter(item => item.id !== preview.id);
      state.knowledgePreviewId = null;
      renderKnowledgePage();
      showToast('已从知识库拿掉');
    });
    syncKnowledgeAskDock();
    return;
  }

  previewView.classList.add('hidden');
  listView.classList.remove('hidden');
  const q = state.knowledgeSearch.trim().toLowerCase();
  const spaces = knowledgeSpaceCatalog();
  const showingClients = state.knowledgeFolder === 'clients';
  const activeSpace = state.knowledgeFolder || 'invest';
  const topicGroups = showingClients ? [] : knowledgeTopicGroups();
  const formedTopics = topicGroups.filter(topic => topic.files.length >= 2);
  if (state.knowledgeTopicId && !formedTopics.some(topic => topic.id === state.knowledgeTopicId)) state.knowledgeTopicId = '';
  const files = showingClients ? [] : state.knowledgeLibrary.filter(item => {
    const matchSpace = knowledgeFileSpace(item) === activeSpace;
    const matchText = !q || item.name.toLowerCase().includes(q);
    return matchSpace && matchText;
  });
  const unsavedMinutes = state.personalCommunications.filter(record => !record.clientId && !state.knowledgeLibrary.some(item => item.recordId === record.id));
  const organize = knowledgeOrganizeStats();
  const recentTopics = knowledgeRecentTopics(3);
  const recentFiles = knowledgeRecentFiles(4);
  const onHome = state.knowledgeScreen !== 'space';

  const searchHtml = q ? `
    <div class="kb-block-head"><h2 class="kb-block-title">搜索结果</h2></div>
    <div class="card-stack">
      ${state.knowledgeLibrary.filter(item => item.name.toLowerCase().includes(q)).length ? state.knowledgeLibrary.filter(item => item.name.toLowerCase().includes(q)).map(file => `
        <button type="button" class="kb-recent-file" data-kb-open="${file.id}">
          <span class="kb-recent-file-icon">${uiIcon('file')}</span>
          <span class="kb-recent-file-copy">
            <strong>${escapeHtml(file.name)}</strong>
            <small>${escapeHtml(knowledgeSpaceLabel(knowledgeFileSpace(file)))} · ${escapeHtml(file.source)}</small>
          </span>
        </button>
      `).join('') : '<div class="memory-card" style="text-align:center;color:var(--text-muted);padding:24px;">没有匹配的资料。</div>'}
    </div>` : '';

  const homeHtml = onHome && !q ? `
    ${renderKnowledgeConnectZone()}
    <section class="kb-ai-strip">
      <div class="kb-ai-strip-top">
        <div class="kb-ai-strip-copy">
          <strong>知识整理</strong>
          <p>${escapeHtml(knowledgeOrganizeLead(organize))}</p>
        </div>
        <button type="button" class="kb-link-action" data-kb-open-organize>查看整理结果 →</button>
      </div>
      ${unsavedMinutes.length ? `
      <div class="kb-ai-strip-pending">
        ${lumiGuideHtml(knowledgeHoldGuide(unsavedMinutes))}
        ${unsavedMinutes.map(record => `
          <article class="kb-hold">
            <div>
              <div class="kb-hold-title">${escapeHtml(getRecordTitle(record))}</div>
              <p>还没存进知识库。</p>
            </div>
            <button type="button" class="btn-outline-sm" data-kb-save-record="${record.id}">存进知识库</button>
          </article>
        `).join('')}
      </div>` : ''}
    </section>
    <div class="kb-block-head">
      <h2 class="kb-block-title">知识空间</h2>
      <button type="button" class="kb-link-action" id="btnCreateKnowledgeSpaceHome">新建</button>
    </div>
    <div class="kb-space-grid">
      ${spaces.map(space => {
        const stats = knowledgeSpaceStats(space.id);
        return `
        <button type="button" class="kb-space-card" data-kb-space="${space.id}">
          <span class="kb-space-icon">${knowledgeSpaceIconHtml(space.icon)}</span>
          <strong>${escapeHtml(space.label)}</strong>
          <small>${stats.topics} 个专题</small>
        </button>`;
      }).join('')}
    </div>
    <section class="kb-block">
      <div class="kb-block-head">
        <h2 class="kb-block-title">最近更新的专题</h2>
        <button type="button" class="kb-link-action" data-kb-open-organize>查看全部 →</button>
      </div>
      <div class="kb-recent-list">
        ${recentTopics.length ? recentTopics.map(topic => `
          <button type="button" class="kb-recent-topic" data-kb-topic="${topic.id}">
            <span class="kb-recent-topic-icon">${uiIcon('folder')}</span>
            <span class="kb-recent-topic-copy">
              <strong>${escapeHtml(topic.name)}</strong>
              <small>${topic.files.length} 份资料 · ${escapeHtml(knowledgeSpaceLabel(knowledgeTopicSpace(topic)))}</small>
            </span>
            <span class="kb-recent-tag">${escapeHtml(topic.kind)}</span>
          </button>
        `).join('') : '<p class="kb-empty-note">还没有收成专题的材料。</p>'}
      </div>
    </section>
  <section class="kb-block">
      <div class="kb-block-head">
        <h2 class="kb-block-title">最近添加的资料</h2>
        <button type="button" class="kb-link-action" data-kb-open-recent-files>查看全部 →</button>
      </div>
      <div class="kb-recent-list">
        ${recentFiles.length ? recentFiles.map(file => `
          <button type="button" class="kb-recent-file" data-kb-open="${file.id}">
            <span class="kb-recent-file-icon">${uiIcon('file')}</span>
            <span class="kb-recent-file-copy">
              <strong>${escapeHtml(file.name)}</strong>
              <small>${escapeHtml(topicFileSubtitle(file))}</small>
            </span>
          </button>
        `).join('') : '<p class="kb-empty-note">还没有资料。</p>'}
      </div>
    </section>` : '';

  const spaceTopics = formedTopics.filter(topic => knowledgeTopicSpace(topic) === activeSpace);
  const spaceTitle = document.getElementById('knowledgeSpaceTitle');
  if (spaceTitle) spaceTitle.textContent = knowledgeSpaceLabel(activeSpace);
  const spaceHtml = !onHome && !q ? `
    <section class="kb-block kb-space-summary" aria-label="AI 总结">
      <p class="kb-space-summary-body">${escapeHtml(knowledgeSpaceSummary(activeSpace))}</p>
    </section>
    ${!showingClients && spaceTopics.length ? `
    <section class="kb-block">
      <h3 class="kb-section-title">专题</h3>
      <div class="kb-ahead kb-ahead-topics">
      ${spaceTopics.map(topic => `
        <article class="kb-topic">
          <button type="button" class="kb-topic-open" data-kb-topic="${topic.id}">
            <span class="kb-status ready">${escapeHtml(topic.kind)}</span>
            <span class="kb-topic-copy">
              <strong>${escapeHtml(topic.name)}</strong>
              <small>${escapeHtml(knowledgeTopicMeta(topic))}</small>
            </span>
          </button>
          <button type="button" class="kb-topic-dismiss" data-kb-topic-dismiss="${topic.id}">取消专题</button>
        </article>
      `).join('')}
      </div>
    </section>` : ''}
    ${showingClients ? '<div class="card-stack" id="kbClientList"></div>' : `
    <section class="kb-block">
      <h3 class="kb-section-title">全部资料</h3>
      <div class="card-stack">
      ${files.length ? files.map(file => `
        <button type="button" class="kb-row" data-kb-open="${file.id}">
          <span class="kb-status ${knowledgeStatusClass(file.status)}">${knowledgeStatusText(file.status)}</span>
          <span class="kb-row-body">
            <span class="kb-row-name">${escapeHtml(file.name)}</span>
            <span class="kb-row-meta">${escapeHtml(knowledgeSpaceLabel(knowledgeFileSpace(file)))} · ${escapeHtml(file.source)}</span>
          </span>
        </button>
      `).join('') : `<div class="memory-card" style="text-align:center;color:var(--text-muted);padding:24px;">「${escapeHtml(knowledgeSpaceLabel(activeSpace))}」里还没有资料。</div>`}
      </div>
    </section>`}
  ` : '';

  listView.innerHTML = q ? `${renderKnowledgeConnectZone()}${searchHtml}` : (onHome ? homeHtml : spaceHtml);
  if (listView.querySelector('.kb-connect-bar, .kb-add-panel')) bindKnowledgeConnectZone(listView);
  listView.querySelectorAll('[data-kb-open-organize]').forEach(btn => {
    btn.addEventListener('click', () => openKnowledgeSpace('invest'));
  });
  listView.querySelector('[data-kb-open-recent-files]')?.addEventListener('click', () => openKnowledgeSpace('invest'));
  listView.querySelectorAll('[data-kb-topic]').forEach(btn => {
    btn.addEventListener('click', () => openKnowledgeTopicPage(btn.dataset.kbTopic));
  });
  listView.querySelectorAll('[data-kb-topic-dismiss]').forEach(btn => {
    btn.addEventListener('click', () => {
      state.knowledgeTopicDismissed = state.knowledgeTopicDismissed || [];
      if (!state.knowledgeTopicDismissed.includes(btn.dataset.kbTopicDismiss)) {
        state.knowledgeTopicDismissed.push(btn.dataset.kbTopicDismiss);
      }
      if (state.knowledgeTopicId === btn.dataset.kbTopicDismiss) state.knowledgeTopicId = '';
      showToast('专题取消了，材料还在');
      if (document.getElementById('page-topic')?.classList.contains('active')) closeKnowledgeTopicPage();
      else renderKnowledgePage();
    });
  });
  listView.querySelector('#btnCreateKnowledgeSpaceHome')?.addEventListener('click', openCreateKnowledgeSpaceSheet);
  listView.querySelectorAll('[data-kb-space]').forEach(btn => {
    btn.addEventListener('click', () => openKnowledgeSpace(btn.dataset.kbSpace));
  });
  listView.querySelectorAll('[data-kb-open]').forEach(btn => {
    btn.addEventListener('click', () => {
      state.knowledgePreviewId = btn.dataset.kbOpen;
      renderKnowledgePage();
    });
  });
  listView.querySelectorAll('[data-kb-save-record]').forEach(btn => {
    btn.addEventListener('click', () => {
      const record = state.personalCommunications.find(item => item.id === btn.dataset.kbSaveRecord);
      saveMinutesToKnowledge(record);
      renderAll();
    });
  });
  if (showingClients) renderClientsPage(listView.querySelector('#kbClientList'));
  syncKnowledgeAskDock();
}

function renderMemoryPage() {
  renderMemoryScope();
  const showClientProfile = !state.reportPreview && state.knowledgeFolder === 'clients' && state.clientProfileOpen;
  document.getElementById('subview-clients')?.classList.toggle('hidden', !showClientProfile);
  document.getElementById('subview-knowledge')?.classList.toggle('hidden', showClientProfile);
  document.getElementById('memoryPageHeader')?.classList.toggle('hidden', showClientProfile);
  if (showClientProfile) {
    document.getElementById('clientDirectory')?.classList.add('hidden');
    document.getElementById('clientProfilePage')?.classList.remove('hidden');
    const client = getActiveClient();
    document.getElementById('clientProfileName').textContent = client.name;
  }
  renderKnowledgePage();
}

function isReviewNote(memory) {
  return /笔记|复盘/.test(`${memory.title || ''} ${memory.source || ''}`);
}

function aboutMemoryGroups(memories, query) {
  const groups = [
    { id: 'risk', label: '风险与风格' },
    { id: 'capital', label: '资金与周期' },
    { id: 'goal', label: '长期目标' },
    { id: 'schedule', label: '日程与习惯' },
    { id: 'holding', label: '持仓规则' },
    { id: 'decision', label: '已确认的决定' }
  ];
  const q = query.trim().toLowerCase();
  return groups
    .map(group => ({
      ...group,
      items: memories.filter(m => {
        if (m.category !== group.id || m.category === 'choice' || isReviewNote(m)) return false;
        return !q || m.title.toLowerCase().includes(q) || m.content.toLowerCase().includes(q);
      })
    }))
    .filter(group => group.items.length > 0);
}

function aboutSummaryText(memories) {
  const sentence = items => items.map(item => {
    const text = (item.content || '').trim();
    if (!text) return '';
    return /[。！？]$/.test(text) ? text : `${text}。`;
  }).filter(Boolean).join('');
  const parts = ['risk', 'capital', 'goal'].map(id => sentence(
    memories.filter(item => item.category === id && item.enabled && !isReviewNote(item))
  )).filter(Boolean);
  if (!parts.length) return '还没有会改变下次建议的规则。点查看，可以补上风险、资金期限和目标。';
  return parts.join('');
}

function connectorStatusLine(connector) {
  const line = (connector.summary || connector.lastSync || '已连接').split('·')[0].trim();
  return line;
}

function setConnectorConnected(conn, connected) {
  conn.connected = connected;
  conn.lastSync = connected ? '刚刚授权同步' : '已断开';
  logAudit('授权', `${connected ? '开启' : '断开'}「${conn.name}」数据授权`, connected ? `授权范围：${conn.perms.map(p => p.label).join('；')}` : '已停止同步，后续建议将排除该来源', '依据：用户在应用连接设置中操作');
  if (connected && conn.id === 'conn-mail') {
    conn.summary = '已连接邮箱 · 会前邮件和需要跟进的来信';
  } else if (connected && conn.id === 'conn-plaid') {
    conn.summary = '已连接 Plaid · 证券与银行账户只读';
  } else if (connected && conn.id === 'conn-notion') {
    conn.summary = '已绑定《我的投资复盘库》· 支持同步周报与盈亏笔记';
  }
  const added = connected ? ingestAuthorizedKnowledge() : [];
  showToast(added.length ? `已开启「${conn.name}」，并收入 ${added.length} 份资料` : connected ? `已开启「${conn.name}」授权并同步数据` : `已断开「${conn.name}」数据授权`);
  renderAll();
}
function renderAboutPage() {
  const open = !!state.aboutMemoryOpen;
  document.getElementById('aboutHome')?.classList.toggle('hidden', open);
  document.getElementById('aboutMemories')?.classList.toggle('hidden', !open);
  document.getElementById('aboutHomeHeader')?.classList.toggle('hidden', open);
  document.getElementById('aboutMemoryHeader')?.classList.toggle('hidden', !open);
  const summaryEl = document.getElementById('aboutSummaryText');
  if (summaryEl) summaryEl.textContent = aboutSummaryText(state.memories);

  const memContainer = document.getElementById('memoryListContainer');
  if (memContainer) {
    const groups = aboutMemoryGroups(state.memories, state.memorySearch);
    if (groups.length === 0) {
      memContainer.innerHTML = `<div class="memory-card" style="text-align:center;color:var(--text-muted);padding:24px;">未找到匹配的记忆条目。</div>`;
    } else {
      memContainer.innerHTML = `<div class="mem-groups">${groups
        .map(
          group => `
          <section class="mem-group">
            <div class="mem-group-title">${group.label}</div>
            <div class="mem-list">
              ${group.items
                .map(
                  m => `
                <button type="button" class="mem-row ${m.enabled ? '' : 'inactive'} ${m.id === state.highlightedMemoryId ? 'memory-card-highlighted' : ''}" data-memory-id="${m.id}">
                  <span class="mem-row-title">${escapeHtml(m.title)}</span>
                  ${m.enabled ? '' : '<span class="mem-paused-tag">已暂停</span>'}
                </button>`
                )
                .join('')}
            </div>
          </section>`
        )
        .join('')}</div>`;
    }
    memContainer.querySelectorAll('[data-memory-id]').forEach(card => {
      card.addEventListener('click', () => openMemoryDetail(card.dataset.memoryId));
    });
  }

  const connectorList = document.getElementById('aboutConnectorList');
  if (connectorList) {
    connectorList.innerHTML = state.connectors.map(c => {
      const status = connectorStatusLine(c);
      if (c.connected) {
        return `
          <button type="button" class="about-conn-row" data-open-conn="${c.id}">
            <span class="connector-logo">${c.icon}</span>
            <span class="about-conn-main">
              <span class="about-conn-name">${escapeHtml(c.name)}</span>
              <span class="about-conn-status">${escapeHtml(status)}</span>
            </span>
          </button>`;
      }
      return `
        <div class="about-conn-row">
          <span class="connector-logo">${c.icon}</span>
          <span class="about-conn-main">
            <span class="about-conn-name">${escapeHtml(c.name)}</span>
          </span>
          <button type="button" class="about-conn-action" data-connect-conn="${c.id}">连接</button>
        </div>`;
    }).join('');
    connectorList.querySelectorAll('[data-open-conn]').forEach(btn => {
      btn.addEventListener('click', () => openConnectorSheet(btn.dataset.openConn));
    });
    connectorList.querySelectorAll('[data-connect-conn]').forEach(btn => {
      btn.addEventListener('click', () => {
        const conn = state.connectors.find(item => item.id === btn.dataset.connectConn);
        if (conn) setConnectorConnected(conn, true);
      });
    });
  }
}

function openConnectorSheet(id) {
  const c = state.connectors.find(item => item.id === id);
  if (!c) return;
  const html = `
    <p class="rich-card-desc">${escapeHtml(c.desc)}</p>
    <p class="mem-detail-meta">${escapeHtml(c.connected ? c.summary : '还没连接')}</p>
    ${c.connected ? c.perms.map(p => `
      <label class="perm-row">
        <span>${escapeHtml(p.label)}</span>
        <input type="checkbox" data-conn-perm="${c.id}:${p.key}" ${p.enabled ? 'checked' : ''} />
      </label>
    `).join('') : ''}
    <div class="mem-detail-actions">
      ${c.connected
        ? '<button type="button" class="btn-outline-sm danger" id="btnConnDisconnect">断开连接</button>'
        : '<button type="button" class="btn-solid-sm" id="btnConnConnect">连接</button>'}
    </div>
  `;
  openSheet(c.name, html);
  const sheet = document.getElementById('sheetBody');
  bindConnectorControls(sheet);
  document.getElementById('btnConnDisconnect')?.addEventListener('click', () => {
    closeSheet();
    setConnectorConnected(c, false);
  });
  document.getElementById('btnConnConnect')?.addEventListener('click', () => {
    closeSheet();
    setConnectorConnected(c, true);
  });
}

function openMemoryEditorSheet(memId, presetCat) {
  const existing = memId ? state.memories.find(m => m.id === memId) : null;
  const html = `
    <div class="field-group">
      <label class="field-label">记忆分类</label>
      <select class="field-select" id="memEditCat">
        ${Object.entries(CATEGORY_LABELS)
          .map(
            ([k, v]) =>
              `<option value="${k}" ${existing?.category === k || (!existing && presetCat === k) ? 'selected' : ''}>${v}</option>`
          )
          .join('')}
      </select>
    </div>
    <div class="field-group">
      <label class="field-label">标题摘要</label>
      <input class="field-input" id="memEditTitle" value="${escapeHtml(existing ? existing.title : '')}" placeholder="例如：养老金长期定投目标 / 风险底线" />
    </div>
    <div class="field-group">
      <label class="field-label">记忆内容（后续对话与推荐将自动对齐此条约束）</label>
      <textarea class="field-textarea" id="memEditContent" placeholder="写下你的资金周期、持仓逻辑、偏好或过往决策...">${escapeHtml(existing ? existing.content : '')}</textarea>
    </div>
    ${writeTargetHint()}
    <button class="primary-pill-btn" id="btnSaveMemoryItem" style="width:100%;padding:11px;font-size:13.5px">
      ${existing ? '保存修改' : '确认添加到个人记忆'}
    </button>
  `;
  openSheet(existing ? '编辑个人记忆' : '新增个人记忆', html);

  document.getElementById('btnSaveMemoryItem').addEventListener('click', () => {
    const cat = document.getElementById('memEditCat').value;
    const title = document.getElementById('memEditTitle').value.trim();
    const content = document.getElementById('memEditContent').value.trim();
    if (!title || !content) {
      showToast('请填写完整的标题与内容');
      return;
    }
    if (existing) {
      const beforeContent = existing.content;
      const changed = beforeContent !== content || existing.title !== title || existing.category !== cat;
      existing.category = cat;
      existing.title = title;
      existing.content = content;
      existing.updatedAt = '刚刚更新';
      if (changed) {
        recordMemoryChange(existing, '修改', beforeContent, content);
        logAudit('修改', `更新记忆「${title}」`, `改前：${beforeContent}\n改后：${content}`, '依据：用户/顾问手动编辑');
      }
      showToast('记忆已更新');
    } else {
      const newMem = {
        id: `mem-${Date.now()}`,
        category: cat,
        title,
        content,
        source: '手动添加',
        refs: 0,
        updatedAt: '今天',
        enabled: true,
        history: []
      };
      recordMemoryChange(newMem, '新增', '', content);
      state.memories.unshift(newMem);
      logAudit(cat === 'decision' ? '决策' : '新增', `新增记忆「${title}」`, content, '依据：用户/顾问手动录入');
      showToast('新记忆已沉淀并写入合规留痕，跨会话自动生效');
    }
    closeSheet();
    renderAll();
  });
}

// =========================================================================
// 历史会话抽屉 & 新建对话（验证跨会话记忆）
// =========================================================================
function openMemoryDetail(memId) {
  const m = state.memories.find(item => item.id === memId);
  if (!m) return;
  const cat = CATEGORY_LABELS[m.category] || '个人记忆';
  const html = `
    <div class="memory-card-top">
      <span class="mem-cat-tag">${escapeHtml(cat)}</span>
      ${m.enabled ? '' : '<span class="mem-paused-tag">已暂停</span>'}
    </div>
    <p class="mem-content">${escapeHtml(m.content)}</p>
    <p class="mem-detail-meta">${escapeHtml(m.source)} · 已对齐 ${m.refs} 次</p>
    <div class="mem-detail-actions">
      <button type="button" class="btn-solid-sm" id="btnMemEdit">编辑</button>
      <button type="button" class="btn-outline-sm" id="btnMemPause">${m.enabled ? '暂停使用' : '恢复使用'}</button>
      <button type="button" class="btn-outline-sm danger" id="btnMemDelete">删除</button>
    </div>
  `;
  openSheet(m.title, html);
  document.getElementById('btnMemEdit').addEventListener('click', () => openMemoryEditorSheet(m.id));
  document.getElementById('btnMemPause').addEventListener('click', () => {
    m.enabled = !m.enabled;
    recordMemoryChange(m, m.enabled ? '恢复对齐' : '暂停对齐', m.enabled ? '暂停对齐' : '参与对齐', m.enabled ? '参与对齐' : '暂停对齐');
    logAudit(m.enabled ? '恢复对齐' : '暂停对齐', `${m.enabled ? '恢复' : '暂停'}对齐「${m.title}」`, '', '依据：用户/顾问手动调整');
    showToast(m.enabled ? `已恢复使用「${m.title}」` : `已暂停使用「${m.title}」`);
    renderAll();
    openMemoryDetail(m.id);
  });
  document.getElementById('btnMemDelete').addEventListener('click', () => {
    openSheet(
      '删除这条记忆',
      `<p class="rich-card-desc">删除后，助理之后的建议不再使用「${escapeHtml(m.title)}」。变更记录会留在合规留痕里。</p>
       <div class="card-btn-row">
         <button class="btn-solid-sm danger" id="btnConfirmDeleteMem" type="button">删除</button>
         <button class="btn-outline-sm" id="btnCancelDeleteMem" type="button">取消</button>
       </div>`
    );
    document.getElementById('btnConfirmDeleteMem').addEventListener('click', () => {
      state.memories = state.memories.filter(item => item.id !== m.id);
      logAudit('删除', `删除记忆「${m.title}」`, `原内容：${m.content}`, '依据：用户/顾问手动删除');
      closeSheet();
      showToast(`已删除记忆「${m.title}」`);
      renderAll();
    });
    document.getElementById('btnCancelDeleteMem').addEventListener('click', () => openMemoryDetail(m.id));
  });
}

// 新增客户档案：填写基础信息与初始约束，创建后自动切换为当前服务对象
function openAddClientSheet(options = {}) {
  const html = `
    <p class="rich-card-desc">新建客户档案后会自动切换为当前服务对象，之后的记忆、沟通与留痕都归该档案。</p>
    <div class="field-group">
      <label class="field-label">客户称呼（必填）</label>
      <input class="field-input" id="newCliName" placeholder="例如：王先生" />
    </div>
    <div class="field-group">
      <label class="field-label">客户描述</label>
      <input class="field-input" id="newCliDesc" placeholder="例如：45 岁 · 教育金规划 · 稳健型" />
    </div>
    <div class="field-group">
      <label class="field-label">归属顾问</label>
      <input class="field-input" id="newCliOperator" value="顾问 林先生" />
    </div>
    <div class="field-group">
      <label class="field-label">风险测评是否已完成</label>
      <select class="field-select" id="newCliAssessed">
        <option value="no">未完成（合规项将提示待补充）</option>
        <option value="yes">已完成</option>
      </select>
    </div>
    <div class="field-group">
      <label class="field-label">初始偏好、目标或限制条件（可选）</label>
      <textarea class="field-textarea" id="newCliNote" placeholder="例如：退休后每月现金流 ¥1.0万；本金安全优先。"></textarea>
    </div>
    <button class="primary-pill-btn" id="btnCreateClient" style="width:100%;padding:11px;font-size:13.5px">创建客户</button>
  `;
  openSheet('新增客户档案', html);

  document.getElementById('btnCreateClient').addEventListener('click', () => {
    const name = document.getElementById('newCliName').value.trim();
    const desc = document.getElementById('newCliDesc').value.trim();
    const operator = document.getElementById('newCliOperator').value.trim() || '顾问 林先生';
    const assessed = document.getElementById('newCliAssessed').value === 'yes';
    const note = document.getElementById('newCliNote').value.trim();
    if (!name) {
      showToast('请填写客户称呼');
      return;
    }
    if (state.clients.some(c => c.name === name)) {
      showToast(`已存在名为「${name}」的客户档案`);
      return;
    }
    createClient({ name, desc, operator, assessed, note, openSession: !!options.openSession });
  });
}

function createClient({ name, desc, operator, assessed, note, openSession }) {
  const id = `c-${Date.now()}`;
  const memories = [];
  if (note) {
    memories.push(
      mkMemory(`nm-${Date.now()}`, 'goal', '初始需求与限制条件', note, '新建客户录入', 0, '今天', [
        { time: `今天 ${nowTimeStr()}`, action: '新增', operator, before: '', after: note }
      ])
    );
  }
  const client = {
    id,
    name,
    avatar: name.charAt(0),
    mode: 'advisor',
    desc: desc || '客户 · 新建档案',
    operator,
    assessmentWarn: !assessed,
    memories,
    audit: [
      {
        id: `au-${Date.now()}`,
        time: `今天 ${nowTimeStr()}`,
        type: '新增',
        title: `新建客户档案「${name}」`,
        detail: `${desc || '客户档案已创建'}${assessed ? '' : ' · 风险测评待补充'}`,
        operator,
        basis: '依据：顾问新建客户档案'
      }
    ]
  };
  state.clients.push(client);
  closeSheet();
  if (openSession) {
    openClientSession(id);
    return client;
  }
  switchClient(id);
  showToast(`已创建「${name}」档案，已切换为当前服务对象`);
  renderAll();
  return client;
}

// 切换服务对象：搜索 + 最近使用（当前项带对勾）+ 底部新增
function openClientSwitchSheet() {
  const advisorOn = state.clients.some(c => c.mode === 'advisor');
  const recents = state.recentClientIds || [];
  const rank = id => (recents.indexOf(id) === -1 ? 999 : recents.indexOf(id));
  const all = state.clients
    .filter(c => advisorOn || c.id === 'self')
    .slice()
    .sort((a, b) => rank(a.id) - rank(b.id));
  const rowHtml = c => {
    const active = c.id === state.activeClientId;
    return `
      <button type="button" class="client-option ${active ? 'active' : ''}" data-pick-client="${c.id}">
        <span class="client-avatar">${escapeHtml(c.avatar)}</span>
        <span>
          <div class="co-title">${escapeHtml(c.name)}</div>
          <div class="co-desc">${escapeHtml(c.desc)}</div>
        </span>
        ${active ? '<span class="sw-check">✓</span>' : ''}
      </button>`;
  };
  const html = `
    <div class="sw-search">
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-3.5-3.5" />
      </svg>
      <input type="text" id="swSearch" placeholder="搜索客户、个人档案…" />
    </div>
    <div class="sw-section" id="swSectionLabel">最近</div>
    <div class="card-stack" id="swList">${all.map(rowHtml).join('')}</div>
    ${advisorOn ? '<button type="button" class="sw-action" id="btnSheetAddClient">＋ 新增客户档案</button>' : ''}
  `;
  openSheet('切换服务对象', html);

  document.getElementById('swSearch').addEventListener('input', e => {
    const q = e.target.value.trim().toLowerCase();
    const list = q
      ? all.filter(c => (c.name + ' ' + c.desc).toLowerCase().includes(q))
      : all;
    document.getElementById('swSectionLabel').textContent = q ? `搜索结果（${list.length}）` : '最近';
    document.getElementById('swList').innerHTML = list.map(rowHtml).join('') || '<div class="memory-card" style="text-align:center;color:var(--text-muted);padding:16px">没有匹配的对象</div>';
    bindPicks();
  });

  function bindPicks() {
    document.querySelectorAll('[data-pick-client]').forEach(btn => {
      btn.addEventListener('click', () => {
        switchClient(btn.dataset.pickClient);
        closeSheet();
        const c = getActiveClient();
        showToast(c.mode === 'advisor' ? `已切换到客户「${c.name}」，进入投顾模式并全程留痕` : '已切换回个人档案');
        renderAll();
      });
    });
  }
  bindPicks();

  document.getElementById('btnSheetAddClient')?.addEventListener('click', () => {
    closeSheet();
    openAddClientSheet();
  });
}
function openCommLogSheet() {
  const client = getActiveClient();
  const subject = client.mode === 'advisor' ? `「${escapeHtml(client.name)}」` : '自己';
  const html = `
    <p class="rich-card-desc">记录与${subject}的沟通要点；若需求或限制条件发生变化，可同步更新档案，并自动留存操作人、时间和依据。</p>
    <div class="field-group">
      <label class="field-label">沟通方式</label>
      <div class="chip-row" id="commChannelRow">
        ${['电话', 'Zoom 会议', '面谈', '消息']
          .map((c, i) => `<button type="button" class="chip-option ${i === 0 ? 'active' : ''}" data-comm-channel="${c}">${c}</button>`)
          .join('')}
      </div>
    </div>
    <div class="field-group">
      <label class="field-label">沟通摘要</label>
      <textarea class="field-textarea" id="commSummary" placeholder="例如：客户希望退休后月度现金流提高到 1.2 万，并要求下次面谈前提供测算。"></textarea>
    </div>
    <div class="field-group">
      <label class="field-label">需求或限制条件是否有调整</label>
      <select class="field-select" id="commAdjust">
        <option value="none">无调整</option>
        <option value="adjust">有调整，同步更新档案</option>
      </select>
    </div>
    <div id="commAdjustFields" class="hidden">
      <div class="field-group">
        <label class="field-label">更新到哪类记忆</label>
        <select class="field-select" id="commAdjustCat">
          ${Object.entries(CATEGORY_LABELS)
            .map(([k, v]) => `<option value="${k}" ${k === 'goal' ? 'selected' : ''}>${v}</option>`)
            .join('')}
        </select>
      </div>
      <div class="field-group">
        <label class="field-label">更新后的需求 / 限制条件</label>
        <textarea class="field-textarea" id="commAdjustContent" placeholder="例如：退休后每月稳定现金流 ¥1.2万，医疗储备金 ¥30万。"></textarea>
      </div>
    </div>
    ${writeTargetHint()}
    <button class="primary-pill-btn" id="btnSaveComm" style="width:100%;padding:11px;font-size:13.5px">保存沟通纪要并留痕</button>
  `;
  openSheet('记录沟通纪要', html);

  let channel = '电话';
  document.querySelectorAll('[data-comm-channel]').forEach(btn => {
    btn.addEventListener('click', () => {
      channel = btn.dataset.commChannel;
      document.querySelectorAll('[data-comm-channel]').forEach(b => b.classList.toggle('active', b === btn));
    });
  });
  document.getElementById('commAdjust').addEventListener('change', e => {
    document.getElementById('commAdjustFields').classList.toggle('hidden', e.target.value !== 'adjust');
  });

  document.getElementById('btnSaveComm').addEventListener('click', () => {
    const summary = document.getElementById('commSummary').value.trim();
    const adjust = document.getElementById('commAdjust').value === 'adjust';
    const adjustContent = document.getElementById('commAdjustContent').value.trim();
    if (!summary) {
      showToast('请先填写沟通摘要');
      return;
    }
    if (adjust && !adjustContent) {
      showToast('请填写更新后的需求或限制条件');
      return;
    }
    const shortSummary = summary.length > 24 ? `${summary.slice(0, 24)}…` : summary;
    logAudit('沟通', `${channel}沟通：${shortSummary}`, summary, `渠道：${channel}`);
    if (adjust) {
      const cat = document.getElementById('commAdjustCat').value;
      const newMem = {
        id: `mem-${Date.now()}`,
        category: cat,
        title: `需求调整 · ${shortSummary.slice(0, 14)}`,
        content: adjustContent,
        source: '沟通纪要同步',
        refs: 0,
        updatedAt: '今天',
        enabled: true,
        history: []
      };
      recordMemoryChange(newMem, '新增', '', adjustContent);
      state.memories.unshift(newMem);
      logAudit('新增', `同步更新档案：${newMem.title}`, adjustContent, `来自本次${channel}沟通纪要`);
    }
    closeSheet();
    showToast(adjust ? '沟通纪要已留痕，并同步更新档案' : '沟通纪要已留痕');
    renderAll();
  });
}

// 统一沟通 / 会议记录：演示录音、转写、整理，并支持个人或客户归属
function openCommunicationRecordSheet(preferredClientId = null) {
  const advisorClients = state.clients.filter(c => c.mode === 'advisor');
  const preferred = advisorClients.find(c => c.id === preferredClientId);
  const forClient = !!preferred;
  const clientOptions = advisorClients
    .map(c => `<option value="${c.id}" ${c.id === preferred?.id ? 'selected' : ''}>${escapeHtml(c.name)}</option>`)
    .join('');
  let elapsed = 0;
  let timer = null;

  const html = `
    ${forClient ? `
    <div id="recordSetup">
      <p class="rich-card-desc">这次记入客户档案。开始前确认是哪一位，以及已经取得录音同意。</p>
      <div class="field-group">
        <label class="field-label">记给谁</label>
        <select class="field-select" id="recordClientId">${clientOptions}</select>
      </div>
      <label class="record-consent" id="recordConsentWrap">
        <input type="checkbox" id="recordConsent" />
        <span>我已取得客户对本次录音与内容记录的明确同意</span>
      </label>
      <button type="button" class="btn-solid-sm" id="btnRecordStart">开始录音</button>
    </div>` : ''}
    <div class="record-live hidden" id="recordLive">
      <div class="live-recorder">
        <div class="live-status"><span class="live-dot"></span>录音中 · <span id="recordTimer">00:00:00</span></div>
        <div class="live-wave" aria-hidden="true"><span></span><span></span><span></span><span></span><span></span><span></span><span></span></div>
        <div class="live-title" id="liveTitle"></div>
        <div class="live-sub">说话人分离与要点识别中 · 仅在同意范围内转写</div>
        <div class="live-mic" aria-hidden="true">
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
            <rect x="9" y="3" width="6" height="11" rx="3" />
            <path d="M6 11a6 6 0 0 0 12 0M12 17v4" />
          </svg>
        </div>
        <div class="live-actions">
          <button type="button" id="btnMarkPoint">+ 标记重点</button>
          <button type="button" id="btnRecordStop">结束并生成纪要</button>
        </div>
      </div>
      <button type="button" class="live-focus" id="btnLiveFocus">
        <span class="live-focus-label">实时要点</span>
        <span class="live-focus-text" id="liveFocusText">正在识别，重要内容会显示在这里</span>
        <span class="live-focus-more" id="liveFocusMore"></span>
      </button>
      <section class="capture-notes">
        <div class="capture-note-tabs">
          <button type="button" class="active" data-note-tab="transcript">转写</button>
          <button type="button" data-note-tab="note">笔记</button>
        </div>
        <div id="captureTranscriptPane">
          <div class="capture-transcript" id="captureTranscriptList">
            <p class="capture-transcript-empty">转写会随着录音逐句出现</p>
          </div>
        </div>
        <label class="capture-note-pane hidden" id="captureNotePane">
          <textarea id="recordNote" placeholder="记录此刻的想法..."></textarea>
        </label>
      </section>
      <p class="live-footnote">录音同意、加密、留存与删除策略为上线前置条件</p>
    </div>
    <div class="record-result hidden" id="recordResult">
      <div class="review-player">
        <button type="button" id="btnReviewRate">1.0x</button>
        <button type="button" id="btnReviewBack" aria-label="后退 5 秒">5</button>
        <button type="button" id="btnReviewPlay" aria-label="播放">▶</button>
        <button type="button" id="btnReviewForward" aria-label="前进 5 秒">5</button>
        <span class="review-clock"><span id="reviewCurrent">00:00</span><span id="reviewDuration">00:00</span></span>
      </div>
      <div class="review-progress"><span id="reviewProgress"></span></div>
      <input class="review-title-input" id="reviewTitle" type="text" maxlength="24" placeholder="给这条记录起个标题" aria-label="记录标题" />
      <div class="review-date" id="reviewDate"></div>
      <div class="review-tabs">
        <button type="button" class="active" data-review-tab="todo">待办</button>
        <button type="button" data-review-tab="summary">总结</button>
        <button type="button" data-review-tab="transcript">转写</button>
        <button type="button" data-review-tab="note">笔记</button>
      </div>
      <div class="review-pane" data-review-pane="todo" id="reviewTodoList"></div>
      <label class="review-pane hidden" data-review-pane="summary"><textarea id="recordSummary"></textarea></label>
      <div class="review-pane hidden" data-review-pane="transcript" id="reviewTranscript"></div>
      <label class="review-pane hidden" data-review-pane="note"><textarea id="recordNoteResult" placeholder="记录此刻的想法..."></textarea></label>
      <div class="kb-save-row" id="reviewKbBar"></div>
      <textarea id="recordActions" class="hidden"></textarea>
      <textarea id="recordTranscript" class="hidden"></textarea>
    </div>
  `;
  document.getElementById('capturePageBody').innerHTML = html;
  showCapturePage(state.activeTab);
  const titleEl = document.getElementById('capturePageTitle');
  const badgeEl = document.getElementById('capturePageBadge');
  titleEl.textContent = '记录沟通';
  badgeEl.classList.add('hidden');
  document.getElementById('btnCaptureBack').onclick = () => {
    clearInterval(timer);
    titleEl.textContent = '记录沟通';
    titleEl.classList.remove('hidden');
    badgeEl.classList.add('hidden');
    closeCapturePage();
  };

  const getClient = () => forClient
    ? state.clients.find(c => c.id === document.getElementById('recordClientId')?.value) || preferred
    : null;
  const marks = [];
  const livePoints = [];
  let savedRecord = null;
  let savedAudit = null;
  const persistCommunication = () => {
    const client = getClient();
    const transcript = document.getElementById('recordTranscript').value.trim();
    const summary = document.getElementById('recordSummary').value.trim();
    const actions = document.getElementById('recordActions').value.trim();
    const notes = document.getElementById('recordNoteResult').value.trim();
    if (!transcript || !summary) return null;
    const title = document.getElementById('reviewTitle')?.value.trim() || summarizeRecordTitle(summary);
    if (!savedRecord) {
      savedRecord = {
        id: `comm-${Date.now()}`,
        type: '沟通记录',
        clientId: client?.id || null,
        time: `今天 ${nowTimeStr()}`,
        duration: formatElapsed(),
        consent: !!client,
        transcript,
        summary,
        title,
        actions,
        notes
      };
      const owner = client || state.clients.find(c => c.id === 'self');
      owner.communications = owner.communications || [];
      owner.communications.unshift(savedRecord);
      if (!client) state.personalCommunications.unshift(savedRecord);
      if (client) {
        savedAudit = {
          id: `au-${Date.now()}`,
          time: savedRecord.time,
          type: '沟通',
          communicationId: savedRecord.id,
          title: `语音记录：${title.slice(0, 22)}${title.length > 22 ? '…' : ''}`,
          detail: `${summary}\n待办：${actions}`,
          operator: client.operator,
          basis: `渠道：语音记录（演示）· 时长 ${savedRecord.duration} · 已确认客户同意`
        };
        client.audit.unshift(savedAudit);
      }
      getActiveSession().messages.push({
        id: `comm-card-${Date.now()}`,
        role: 'assistant',
        time: nowTimeStr(),
        card: { type: 'communication_record', record: savedRecord, clientName: client?.name || '' }
      });
    } else {
      Object.assign(savedRecord, { transcript, summary, title, actions, notes });
      if (savedAudit) {
        savedAudit.title = `语音记录：${title.slice(0, 22)}${title.length > 22 ? '…' : ''}`;
        savedAudit.detail = `${summary}\n待办：${actions}`;
      }
    }
    return savedRecord;
  };
  const pointRank = { mark: 3, risk: 2, time: 1 };
  const formatElapsed = () => {
    const hours = String(Math.floor(elapsed / 3600)).padStart(2, '0');
    const minutes = String(Math.floor((elapsed % 3600) / 60)).padStart(2, '0');
    const seconds = String(elapsed % 60).padStart(2, '0');
    return `${hours}:${minutes}:${seconds}`;
  };
  const renderLiveFocus = () => {
    const top = livePoints.reduce((best, item) => (!best || item.rank > best.rank || (item.rank === best.rank && item.order > best.order) ? item : best), null);
    document.getElementById('liveFocusText').textContent = top ? top.text : '正在识别，重要内容会显示在这里';
    document.getElementById('liveFocusMore').textContent = livePoints.length > 1 ? `全部 ${livePoints.length} 条 ›` : '';
  };
  const addLiveCard = (tone, text) => {
    livePoints.push({ tone, text, rank: pointRank[tone] || 1, order: livePoints.length });
    renderLiveFocus();
  };
  document.getElementById('btnLiveFocus').addEventListener('click', () => {
    if (!livePoints.length) return;
    const html = `<div class="card-stack">${livePoints
      .slice()
      .reverse()
      .map(item => `<article class="live-card ${item.tone}"><span>${item.tone === 'risk' ? '↗' : item.tone === 'mark' ? '★' : '📅'}</span><p>${escapeHtml(item.text)}</p></article>`)
      .join('')}</div>`;
    openSheet('实时要点', html);
  });
  const beginRecording = () => {
    const client = getClient();
    document.getElementById('recordSetup')?.classList.add('hidden');
    document.getElementById('recordLive').classList.remove('hidden');
    document.getElementById('liveTitle').textContent = client ? client.name : '正在记录';
    titleEl.classList.add('hidden');
    badgeEl.classList.add('hidden');
    const prompts = client
      ? [
          ['risk', `客户提到近期安排调整：希望下次沟通前收到包含现金流与风险提示的方案。`],
          ['time', '检测到时间承诺：确认下一次跟进时间，并准备对应材料。']
        ]
      : [
          ['risk', '识别到待跟进事项：下一步方案或材料需要在会后准备。'],
          ['time', '检测到时间承诺：确认下一次跟进时间。']
        ];
    const lines = client
      ? [
          `今天先确认${client.name}近期的资产安排和风险关注点。`,
          '客户希望下次沟通前收到包含现金流与风险提示的方案。',
          '本金安全仍然优先，临近节点需要再确认一次。'
        ]
      : [
          '先对齐近期安排和待办。',
          '下一步需要准备相关材料。',
          '结束前再确认下一次跟进时间。'
        ];
    timer = setInterval(() => {
      elapsed += 1;
      document.getElementById('recordTimer').textContent = formatElapsed();
      if (lines.length && elapsed % 2 === 0) {
        const empty = document.querySelector('.capture-transcript-empty');
        if (empty) empty.remove();
        const row = document.createElement('p');
        row.innerHTML = `<time>${formatElapsed().slice(3)}</time><span>${escapeHtml(lines.shift())}</span>`;
        document.getElementById('captureTranscriptList').appendChild(row);
      }
      if (prompts.length && elapsed % 3 === 0) {
        const [tone, text] = prompts.shift();
        addLiveCard(tone, text);
      }
    }, 1000);
  };
  if (forClient) {
    document.getElementById('btnRecordStart').addEventListener('click', () => {
      if (!document.getElementById('recordConsent').checked) {
        showToast('请先确认已获得客户录音同意');
        return;
      }
      beginRecording();
    });
  }
  document.querySelectorAll('[data-note-tab]').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-note-tab]').forEach(item => item.classList.toggle('active', item === btn));
      const showNote = btn.dataset.noteTab === 'note';
      document.getElementById('captureTranscriptPane').classList.toggle('hidden', showNote);
      document.getElementById('captureNotePane').classList.toggle('hidden', !showNote);
      if (showNote) document.getElementById('recordNote').focus();
    });
  });
  document.getElementById('btnMarkPoint').addEventListener('click', () => {
    const point = `手动标记重点 · ${formatElapsed()}`;
    marks.push(point);
    addLiveCard('mark', point);
  });
  document.getElementById('btnRecordStop').addEventListener('click', () => {
    clearInterval(timer);
    const client = getClient();
    const spoken = [...document.querySelectorAll('#captureTranscriptList span')].map(item => item.textContent).join('\n');
    const transcript = spoken || (client
      ? `今天与${client.name}沟通了近期资产安排。客户确认本金安全优先，并希望在下次会议前收到一份包含现金流与风险提示的方案。`
      : '今天主要讨论了近期安排、待办与下一步计划。需要在下次跟进前准备相关材料并确认时间。');
    const summary = client
      ? `与${client.name}确认了近期安排和风险关注点。`
      : '已整理近期安排、待办和下一步计划。';
    const marked = marks.length ? `\n${marks.map((item, index) => `${index + 3}. ${item}`).join('\n')}` : '';
    const actions = `1. 准备下一步方案或材料\n2. 确认下一次跟进时间${marked}`;
    document.getElementById('recordNoteResult').value = document.getElementById('recordNote').value;
    document.getElementById('recordLive').classList.add('hidden');
    document.getElementById('recordResult').classList.remove('hidden');
    const autoTitle = summarizeRecordTitle(summary);
    document.getElementById('reviewTitle').value = autoTitle;
    titleEl.textContent = autoTitle;
    titleEl.classList.remove('hidden');
    badgeEl.classList.add('hidden');
    document.getElementById('recordTranscript').value = transcript;
    document.getElementById('recordSummary').value = summary;
    document.getElementById('recordActions').value = actions;
    persistCommunication();
    paintReviewKb();
    const todoItems = actions.split('\n').map(item => item.replace(/^\d+[.、]\s*/, '').trim()).filter(Boolean);
    document.getElementById('reviewTodoList').innerHTML = todoItems.map((item, index) => todoCardHtml(item, index)).join('') || '<p class="capture-transcript-empty">暂无待办</p>';
    bindTodoCards(document.getElementById('reviewTodoList'), todoItems, getClient()?.id || null);
    document.getElementById('reviewDate').textContent = `今天 ${nowTimeStr()}`;
    const total = Math.max(elapsed, 1);
    const clock = seconds => `${String(Math.floor(seconds / 60)).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`;
    document.getElementById('reviewDuration').textContent = clock(total);
    const lines = transcript.split('\n').filter(Boolean);
    document.getElementById('reviewTranscript').innerHTML = lines.map((line, index) => `
      <article class="review-speaker">
        <div class="review-speaker-name">说话人${(index % 2) + 1} <time>${clock(Math.min(total, index * 8))}</time></div>
        <p>${escapeHtml(line)}</p>
      </article>
    `).join('');
    let playTimer = null;
    let playAt = 0;
    const paintPlay = () => {
      document.getElementById('reviewCurrent').textContent = clock(playAt);
      document.getElementById('reviewProgress').style.width = `${Math.min(100, (playAt / total) * 100)}%`;
    };
    document.getElementById('btnReviewPlay').onclick = () => {
      if (playTimer) {
        clearInterval(playTimer);
        playTimer = null;
        document.getElementById('btnReviewPlay').textContent = '▶';
        return;
      }
      document.getElementById('btnReviewPlay').textContent = '❚❚';
      playTimer = setInterval(() => {
        playAt = Math.min(total, playAt + 1);
        paintPlay();
        if (playAt >= total) {
          clearInterval(playTimer);
          playTimer = null;
          document.getElementById('btnReviewPlay').textContent = '▶';
        }
      }, 700);
    };
    document.getElementById('btnReviewBack').onclick = () => { playAt = Math.max(0, playAt - 5); paintPlay(); };
    document.getElementById('btnReviewForward').onclick = () => { playAt = Math.min(total, playAt + 5); paintPlay(); };
  });
  document.querySelectorAll('[data-review-tab]').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-review-tab]').forEach(item => item.classList.toggle('active', item === btn));
      document.querySelectorAll('[data-review-pane]').forEach(pane => pane.classList.toggle('hidden', pane.dataset.reviewPane !== btn.dataset.reviewTab));
    });
  });
  const syncSavedRecord = () => {
    if (!savedRecord) return;
    const title = document.getElementById('reviewTitle').value.trim() || '沟通记录';
    titleEl.textContent = title;
    persistCommunication();
  };
  document.getElementById('recordSummary').addEventListener('input', syncSavedRecord);
  document.getElementById('recordNoteResult').addEventListener('input', syncSavedRecord);
  document.getElementById('reviewTitle').addEventListener('input', syncSavedRecord);
  const paintReviewKb = () => {
    const bar = document.getElementById('reviewKbBar');
    if (!bar || !savedRecord) return;
    const savedFile = state.knowledgeLibrary.find(item => item.recordId === savedRecord.id);
    if (savedRecord.clientId) {
      bar.innerHTML = '<p class="kb-inline-note">客户纪要留在客户档案，不进个人知识库。</p>';
      return;
    }
    if (savedFile) {
      bar.innerHTML = '<button type="button" class="btn-outline-sm" disabled>已在知识库</button>';
      return;
    }
    bar.innerHTML = '<button type="button" class="btn-solid-sm" id="btnReviewSaveKb">存进知识库</button><p class="kb-inline-note">纪要默认留在沟通记录。点这里才写进知识库。</p>';
    document.getElementById('btnReviewSaveKb').addEventListener('click', () => {
      saveMinutesToKnowledge(savedRecord);
      paintReviewKb();
      renderAll();
    });
  };
  paintReviewKb();
  if (!forClient) beginRecording();
}

function openExportAuditSheet() {
  const client = getActiveClient();
  const countOf = group => state.audit.filter(a => auditGroupOf(a.type) === group).length;
  const historyCount = state.memories.reduce((sum, m) => sum + (m.history || []).length, 0);
  const items = getComplianceItems();
  const okCount = items.filter(i => i.ok).length;
  const html = `
    <div class="export-preview">
      <strong>${client.mode === 'advisor' ? `客户档案合规记录：${escapeHtml(client.name)}` : '个人决策留痕记录'}</strong><br/>
      生成时间：今天 ${nowTimeStr()}　操作人：${escapeHtml(client.operator)}<br/>
      · 当前有效档案：${state.memories.filter(m => m.enabled).length} 条<br/>
      · 档案变更历史：${historyCount} 条（含改前改后内容）<br/>
      · 沟通纪要：${countOf('comm')} 条　决策与确认：${countOf('decision')} 条　数据授权变更：${countOf('auth')} 条<br/>
      · 合规完整度：${okCount}/${items.length}${okCount < items.length ? '（存在待补全项）' : ''}
    </div>
    <div class="card-btn-row">
      <button class="btn-solid-sm" id="btnExportPdf" type="button">导出 PDF</button>
      <button class="btn-outline-sm" id="btnExportXlsx" type="button">导出 Excel</button>
    </div>
    <p class="rich-card-desc">导出内容包含档案快照、变更历史、沟通纪要、决策依据与授权记录，可用于内部合规检查或客户确认。（演示：不会生成真实文件）</p>
  `;
  openSheet('导出合规记录', html);
  document.getElementById('btnExportPdf').addEventListener('click', () => {
    closeSheet();
    showToast('已生成合规记录 PDF（演示）');
  });
  document.getElementById('btnExportXlsx').addEventListener('click', () => {
    closeSheet();
    showToast('已生成合规记录 Excel（演示）');
  });
}

// 会话入口：无总标题，分为「客户」与「最近」两块
function openSessionMenuSheet() {
  const advisors = state.clients.filter(c => c.mode === 'advisor');
  const recentSessions = state.sessions.slice(0, 5);
  const clientCards = advisors.length
    ? advisors
        .map(c => {
          const hasSession = state.sessions.some(s => s.clientId === c.id);
          return `
            <button type="button" class="client-option" data-menu-client="${c.id}">
              <span class="client-avatar">${escapeHtml(c.avatar)}</span>
              <span>
                <div class="co-title">${escapeHtml(c.name)}</div>
                <div class="co-desc">${hasSession ? '继续客户会话' : '开启客户会话'} · ${escapeHtml(c.desc)}</div>
              </span>
              <span class="sw-check">›</span>
            </button>`;
        })
        .join('')
    : '<div class="memory-card" style="text-align:center;color:var(--text-muted);padding:16px">还没有客户。</div>';
  const recentCards = recentSessions
    .map(s => {
      const client = s.clientId ? state.clients.find(c => c.id === s.clientId) : null;
      return `
        <button type="button" class="client-option ${s.id === state.activeSessionId ? 'active' : ''}" data-menu-session="${s.id}">
          <span class="client-avatar">${client ? escapeHtml(client.avatar) : '💬'}</span>
          <span>
            <div class="co-title">${escapeHtml(s.title)}</div>
            <div class="co-desc">${client ? `客户会话 · ${escapeHtml(client.name)}` : '个人会话'} · ${s.updatedAt}</div>
          </span>
          ${
            s.unreadCount
              ? `<span class="session-unread-count">${s.unreadCount > 99 ? '99+' : s.unreadCount}</span>`
              : s.id === state.activeSessionId
              ? '<span class="sw-check">✓</span>'
              : '<span class="sw-check">›</span>'
          }
        </button>`;
    })
    .join('');

  openSheet('', `
    <button type="button" class="session-new-btn" id="btnSessionNew">＋ 新建个人会话</button>
    <button type="button" class="session-new-btn" id="btnSessionNewClient">＋ 新建客户</button>
    <div class="session-menu-section">客户</div>
    <div class="card-stack">${clientCards}</div>
    <div class="session-menu-section">最近</div>
    <div class="card-stack">${recentCards}</div>
  `);

  document.getElementById('btnSessionNew').addEventListener('click', () => {
    closeSheet();
    createNewChatSession();
  });
  document.getElementById('btnSessionNewClient').addEventListener('click', () => {
    closeSheet();
    openAddClientSheet({ openSession: true });
  });
  document.querySelectorAll('[data-menu-client]').forEach(btn => {
    btn.addEventListener('click', () => {
      closeSheet();
      openClientSession(btn.dataset.menuClient);
    });
  });
  document.querySelectorAll('[data-menu-session]').forEach(btn => {
    btn.addEventListener('click', () => {
      state.activeSessionId = btn.dataset.menuSession;
      getActiveSession().unreadCount = 0;
      switchClient(getActiveSession().clientId || 'self');
      closeSheet();
      switchTab('chat');
      showToast('已切换会话');
    });
  });
}

// 点击 Lumi 头像：直接进入设置，避免只有单一入口时多一层菜单
function openLumiMenuSheet() {
  openSettings('chat', 'assistant');
}

// 客户会话入口：各投顾客户的留痕汇总，可跳转到对应客户
function openClientWorkflowSheet() {
  const advisors = state.clients.filter(c => c.mode === 'advisor');
  const body = advisors.length
    ? `<div class="card-stack">${advisors
        .map(c => {
          const hasSession = state.sessions.some(s => s.clientId === c.id);
          return `
          <button type="button" class="client-option" data-workflow-session="${c.id}">
            <span class="client-avatar">${escapeHtml(c.avatar)}</span>
            <span>
              <div class="co-title">${escapeHtml(c.name)}</div>
              <div class="co-desc">${escapeHtml(c.desc)} · ${hasSession ? '继续客户会话' : '开启客户会话'}</div>
            </span>
            <span class="sw-check">›</span>
          </button>`;
        })
        .join('')}</div>`
    : '<div class="memory-card" style="text-align:center;color:var(--text-muted);padding:20px">还没有客户档案。可在「记忆」页的「客户」分段中新增客户。</div>';
  openSheet('客户', `<p class="rich-card-desc">选择客户后，进入其专属会话；对话记忆与沟通记录将归该客户档案。</p>${body}`);
  document.querySelectorAll('[data-workflow-session]').forEach(btn => {
    btn.addEventListener('click', () => {
      closeSheet();
      openClientSession(btn.dataset.workflowSession);
    });
  });
}

// 进入某位客户的会话：会话、记忆与沟通记录都归该客户
function openClientSession(clientId) {
  const existing = state.sessions.find(s => s.clientId === clientId);
  if (existing) {
    state.activeSessionId = existing.id;
    switchClient(clientId);
    switchTab('chat');
    showToast(`已进入「${state.clients.find(c => c.id === clientId).name}」的客户会话`);
    return;
  }
  createNewChatSession(null, clientId);
}

function createNewChatSession(autoPrompt, clientId = null) {
  const boundClient = clientId ? state.clients.find(c => c.id === clientId) : null;
  const newSess = {
    id: `sess-${Date.now()}`,
    clientId: boundClient ? boundClient.id : null,
    title: boundClient ? `${boundClient.name} · 客户会话` : (autoPrompt ? autoPrompt.slice(0, 14) : `新对话 · ${nowTimeStr()}`),
    updatedAt: '刚刚',
    conversationMemory: [],
    messages: [
      {
        id: `welcome-${Date.now()}`,
        role: 'assistant',
        time: nowTimeStr(),
        text: boundClient ? `已为「${boundClient.name}」开启客户会话。对话中的沟通会自动记入该客户档案，记忆仅对齐该客户的档案。` : `已为你开启全新对话。无需重复说明背景——我依然记着你的 R3 稳健风格、2028 购房首付目标以及已连接的外部日程，随时告诉我你想处理什么？`
      }
    ]
  };
  state.sessions.unshift(newSess);
  state.activeSessionId = newSess.id;
  switchClient(boundClient ? boundClient.id : 'self');
  switchTab('chat');
  if (autoPrompt) {
    setTimeout(() => handleUserChatSubmit(autoPrompt), 240);
  } else {
    showToast(boundClient ? `已进入「${boundClient.name}」的客户会话` : '已开启新对话，跨会话记忆已自动加载');
  }
}

// =========================================================================
// 页面 5：设置
// =========================================================================
const SETTINGS_ICONS = { user: 'user', tone: 'chat', memory: 'book', bell: 'bell', lock: 'lock', data: 'data', export: 'download', delete: 'delete', exit: 'exit' };

function settingsLink(icon, label, { section, id, value = '', danger = false } = {}) {
  return `<button type="button" class="settings-row settings-link${danger ? ' is-danger' : ''}" ${section ? `data-settings-section="${section}"` : `id="${id}"`}>
    ${uiIcon(SETTINGS_ICONS[icon], 'settings-line-icon')}
    <span class="settings-label">${escapeHtml(label)}</span><span class="settings-value">${escapeHtml(value)}</span>
    ${uiIcon('next', 'settings-chevron')}</button>`;
}

function setSettingsSection(section) {
  const previous = state.settingsSection;
  state.settingsSection = section;
  renderSettingsPage();
  document.getElementById('settingsBody').scrollTop = 0;
  const target = section ? null : document.querySelector(`[data-settings-section="${previous}"]`);
  (target || document.getElementById('btnSettingsBack')).focus({ preventScroll: true });
}

function renderSettingsPage() {
  const body = document.getElementById('settingsBody');
  if (!body) return;
  const s = state.settings;
  const account = state.settingsScope === 'account';
  const section = state.settingsSection || '';
  const labels = { tone: '语气风格', memory: '知识库', alerts: '主动推送', security: '账号与安全', privacy: '隐私与权限', data: '本地数据管理' };
  const tones = { warm: '温暖亲和', professional: '专业克制', concise: '精简直达' };
  const group = (...rows) => `<div class="settings-card">${rows.join('')}</div>`;
  const titled = (title, ...rows) => `<div class="settings-group"><h2 class="settings-group-title">${title}</h2>${group(...rows)}</div>`;
  const link = (icon, key, value) => settingsLink(icon, labels[key], { section: key, value });
  const enabledAlerts = [s.notifyTaskConfirm, s.notifyEvents].filter(v => v !== false).length;
  const alerts = link('bell', 'alerts', ['已关闭', '部分开启', '已开启'][enabledAlerts]);
  const connected = `${state.connectors.filter(c => c.connected).length} 个应用`;
  const password = settingsLink('lock', '重置密码', { id: 'btnResetPassword', value: '邮箱账号' });
  document.getElementById('settingsPageTitle').textContent = labels[section] || (account ? '设置' : '助理设置');
  let html;
  switch (section) {
    case 'tone':
      html = group(...Object.entries(tones).map(([key, text]) => `<button type="button" class="settings-row settings-choice" data-tone="${key}" aria-pressed="${s.tone === key}"><span>${text}</span>${s.tone === key ? '<span aria-hidden="true">✓</span>' : ''}</button>`));
      break;
    case 'memory':
      html = group(
        settingsToggleRow('knowledgeAutoSave', '自动同步', '自动同步研究报告和已连接的资料', { id: 'toggleKnowledgeAuto', on: !!s.knowledgeAutoSave })
      );
      break;
    case 'alerts':
      html = group(settingsToggleRow('notifyTaskConfirm', '任务待确认提醒', '持仓异动、临近到期等需要你决定的事项。'),
        settingsToggleRow('notifyEvents', '事件推送', '会议、日历和需要跟进的事件。'));
      break;
    case 'security':
      html = group(settingsLink('user', '账号管理', { id: 'btnAccountManage', value: loginAccountLabel() }), password)
        + group(settingsLink('delete', '注销账户', { id: 'btnDeleteAccount', danger: true }));
      break;
    case 'privacy':
      html = group(settingsLink('lock', '应用授权', { id: 'btnPrivacyPerms', value: connected }));
      break;
    case 'data':
      html = group(settingsLink('export', '导出本地数据', { id: 'btnExportLocalData', value: '演示' }),
        settingsLink('delete', '清除演示数据', { id: 'btnClearDemoData', danger: true }))
        + '<p class="settings-page-note">导出仅预览摘要，不生成文件。清除会将演示内容恢复为初始示例。</p>';
      break;
    default:
      html = account ? group(link('user', 'security', loginAccountLabel()), password)
        + group(alerts, link('lock', 'privacy', connected), link('data', 'data'))
        + group(settingsLink('exit', '退出登录', { id: 'btnLogout' }))
        : titled('语气风格', ...Object.entries(tones).map(([key, text]) => `<button type="button" class="settings-row settings-choice" data-tone="${key}" aria-pressed="${s.tone === key}"><span>${text}</span>${s.tone === key ? '<span aria-hidden="true">✓</span>' : ''}</button>`))
          + titled('知识库',
            settingsToggleRow('knowledgeAutoSave', '自动同步', '自动同步研究报告和已连接的资料', { id: 'toggleKnowledgeAuto', on: !!s.knowledgeAutoSave }))
          + titled('主动推送',
            settingsToggleRow('notifyTaskConfirm', '任务待确认提醒', '持仓异动、临近到期等需要你决定的事项。'),
            settingsToggleRow('notifyEvents', '事件推送', '会议、日历和需要跟进的事件。'));
      if (account) html += '<footer class="settings-version">Lumi · 原型版本 0.2</footer>';
  }
  body.innerHTML = html;
  body.querySelectorAll('[data-settings-section]').forEach(btn => btn.addEventListener('click', () => setSettingsSection(btn.dataset.settingsSection)));
  bindSettingsPageEvents();
}

function connectorCardsHtml() {
  return state.connectors.map(c => `
    <article class="connector-card">
      <div class="connector-top">
        <div class="connector-id">
          <div class="connector-logo">${c.icon}</div>
          <div>
            <div class="connector-name">${c.name}</div>
            <div class="connector-state ${c.connected ? 'connected' : ''}">
              ${c.connected ? `● 已授权连接 · ${c.lastSync}` : '○ 未开启授权'}
            </div>
          </div>
        </div>
        <label class="switch">
          <input type="checkbox" data-toggle-conn="${c.id}" ${c.connected ? 'checked' : ''} />
          <span class="slider"></span>
        </label>
      </div>
      <p class="connector-desc">${c.desc}</p>
      <div class="connector-sync-box">
        <div>${c.summary}</div>
        ${c.connected ? c.perms.map(p => `
          <div class="perm-row">
            <span>${p.label}</span>
            <input type="checkbox" data-conn-perm="${c.id}:${p.key}" ${p.enabled ? 'checked' : ''} style="accent-color:var(--brand);width:15px;height:15px" />
          </div>
        `).join('') : ''}
      </div>
    </article>
  `).join('');
}

function bindConnectorControls(root) {
  if (!root) return;
  root.querySelectorAll('[data-toggle-conn]').forEach(cb => {
    cb.addEventListener('change', () => {
      const conn = state.connectors.find(item => item.id === cb.dataset.toggleConn);
      if (!conn) return;
      setConnectorConnected(conn, cb.checked);
    });
  });
  root.querySelectorAll('[data-conn-perm]').forEach(cb => {
    cb.addEventListener('change', () => {
      const [cid, pkey] = cb.dataset.connPerm.split(':');
      const conn = state.connectors.find(item => item.id === cid);
      const perm = conn?.perms.find(p => p.key === pkey);
      if (!perm) return;
      perm.enabled = cb.checked;
      const added = cb.checked ? ingestAuthorizedKnowledge() : [];
      showToast(added.length ? `已更新权限，并收入 ${added.length} 份资料` : `已更新「${conn.name}」细粒度权限`);
    });
  });
}

function settingsToggleRow(key, label, hint, { id, on = state.settings[key] !== false } = {}) {
  return `
    <div class="settings-row">
      <div class="settings-row-text">
        <span class="settings-label">${label}</span>
        <span class="settings-hint">${hint}</span>
      </div>
      <label class="switch">
        <input type="checkbox" ${id ? `id="${id}"` : `data-setting-toggle="${key}"`} aria-label="${escapeHtml(label)}" ${on ? 'checked' : ''} />
        <span class="slider"></span>
      </label>
    </div>`;
}

function loginAccountLabel() {
  const id = savedLoginEmail();
  if (!id) return '未登录';
  if (id === 'google') return 'Google';
  if (id === 'apple') return 'Apple';
  return id;
}

function openAccountSheet() {
  const name = savedGreetingName();
  const html = `
    <div class="settings-account-line">
      <span>当前登录</span>
      <strong>${escapeHtml(loginAccountLabel())}</strong>
    </div>
    <div class="field-group">
      <label class="field-label">称呼</label>
      <input class="field-input" id="accountNameInput" maxlength="12" value="${escapeHtml(name)}" placeholder="以后怎么称呼你" />
    </div>
    <button type="button" class="btn-solid-sm settings-sheet-btn" id="btnSaveAccountName">保存称呼</button>
    <button type="button" class="btn-outline-sm settings-sheet-btn" id="btnAccountPassword">重置密码</button>
    <p class="settings-hint">原型只记住登录方式和称呼，不保存真实密码。</p>
  `;
  openSheet('账号管理', html);
  document.getElementById('btnSaveAccountName').addEventListener('click', () => {
    const next = document.getElementById('accountNameInput').value;
    if (!String(next || '').trim()) {
      showToast('先写一个称呼');
      return;
    }
    acceptGreetingName(next);
    closeSheet();
  });
  document.getElementById('btnAccountPassword').addEventListener('click', openResetPasswordSheet);
}

/** 设置里的重置密码（演示流程）。 */
function openResetPasswordSheet() {
  const account = loginAccountLabel();
  if (account === 'Google' || account === 'Apple') {
    openSheet(
      '重置密码',
      `<p class="rich-card-desc">当前是 ${escapeHtml(account)} 登录，密码由 ${escapeHtml(account)} 管理。请到 ${escapeHtml(account)} 账号设置里重置。</p>
       <button type="button" class="btn-solid-sm settings-sheet-btn" id="btnCloseResetPassword">知道了</button>`
    );
    document.getElementById('btnCloseResetPassword')?.addEventListener('click', closeSheet);
    return;
  }
  if (account === '未登录') {
    showToast('请先登录后再重置密码');
    return;
  }
  openSheet(
    '重置密码',
    `<p class="rich-card-desc">将为「${escapeHtml(account)}」设置新密码。原型不会把密码发到服务器。</p>
     <div class="field-group">
       <label class="field-label" for="resetPasswordCurrent">当前密码</label>
       <input class="field-input" id="resetPasswordCurrent" type="password" autocomplete="current-password" placeholder="输入当前密码" />
     </div>
     <div class="field-group">
       <label class="field-label" for="resetPasswordNew">新密码</label>
       <input class="field-input" id="resetPasswordNew" type="password" autocomplete="new-password" placeholder="至少 8 位" />
     </div>
     <div class="field-group">
       <label class="field-label" for="resetPasswordConfirm">确认新密码</label>
       <input class="field-input" id="resetPasswordConfirm" type="password" autocomplete="new-password" placeholder="再输入一次" />
     </div>
     <button type="button" class="btn-solid-sm settings-sheet-btn" id="btnConfirmResetPassword">确认重置</button>
     <p class="settings-hint">正式版会发送验证码或跳转安全校验；此处仅演示交互。</p>`
  );
  document.getElementById('btnConfirmResetPassword')?.addEventListener('click', () => {
    const current = String(document.getElementById('resetPasswordCurrent')?.value || '');
    const next = String(document.getElementById('resetPasswordNew')?.value || '');
    const confirm = String(document.getElementById('resetPasswordConfirm')?.value || '');
    if (!current) {
      showToast('先填写当前密码');
      return;
    }
    if (next.length < 8) {
      showToast('新密码至少 8 位');
      return;
    }
    if (next !== confirm) {
      showToast('两次新密码不一致');
      return;
    }
    if (next === current) {
      showToast('新密码不能与当前密码相同');
      return;
    }
    closeSheet();
    showToast('密码已重置（演示）');
  });
}

function openPrivacySheet() {
  const rows = state.connectors.map(c => {
    const granted = c.connected ? c.perms.filter(p => p.enabled).map(p => p.label).join('、') || '未开放读取权限' : '未连接';
    return `<button type="button" class="privacy-perm settings-permission-link" data-manage-permission="${escapeHtml(c.id)}"><strong>${escapeHtml(c.name)}</strong><span>${escapeHtml(granted)}</span></button>`;
  }).join('');
  openSheet('应用授权', `
    <p class="rich-card-desc">日历、会议和邮件只在打开授权后读取。客户录音必须先取得同意。会议纪要、偏好和客户档案不会自动进知识库。</p>
    ${rows}
    <p class="settings-hint">点应用可调整读取权限或断开连接。</p>
  `);
  document.querySelectorAll('#sheetBody [data-manage-permission]').forEach(btn =>
    btn.addEventListener('click', () => openConnectorSheet(btn.dataset.managePermission)));
}

function deleteAccount() {
  restoreDemoSnapshot();
  state.activeTab = 'chat';
  state.clientProfileOpen = false;
  state.highlightedMemoryId = null;
  state.recordReturnTab = 'chat';
  state.settingsReturnTab = 'chat';
  try {
    localStorage.removeItem(WELCOME_STORAGE_KEY);
  } catch (_) {
    // 清不掉时，这次仍会重新打开欢迎页。
  }
  clearGreetingName();
  clearConnectorPrompt();
  state.demoPushesOpen = false;
  state.researchClarifyOpen = {};
  clearLogin();
  document.getElementById('welcomeGate')?.classList.remove('hidden');
  document.getElementById('phoneFrame')?.classList.remove('record-detail-open');
  switchTab('chat');
  showToast('账号已注销');
}

function bindSettingsPageEvents() {
  document.getElementById('btnAccountManage')?.addEventListener('click', openAccountSheet);
  document.getElementById('btnResetPassword')?.addEventListener('click', openResetPasswordSheet);
  document.getElementById('btnLogout')?.addEventListener('click', () => {
    openSheet(
      '退出登录',
      `<p class="rich-card-desc">退出后需要重新登录。这台设备上的对话和记忆会保留。</p>
       <div class="card-btn-row">
         <button class="btn-solid-sm danger" id="btnConfirmLogout" type="button">退出登录</button>
         <button class="btn-outline-sm" id="btnCancelLogout" type="button">取消</button>
       </div>`
    );
    document.getElementById('btnConfirmLogout').addEventListener('click', () => {
      closeSheet();
      switchTab('chat');
      clearLogin();
      showToast('已退出登录');
    });
    document.getElementById('btnCancelLogout').addEventListener('click', closeSheet);
  });
  document.getElementById('btnPrivacyPerms')?.addEventListener('click', openPrivacySheet);
  document.getElementById('btnDeleteAccount')?.addEventListener('click', () => {
    openSheet(
      '注销账户',
      `<p class="rich-card-desc">注销后，登录状态、称呼和这台设备上的演示数据会清掉，需要重新注册登录。原型不会删除真实服务器上的账号。</p>
       <div class="card-btn-row">
         <button class="btn-solid-sm danger" id="btnConfirmDeleteAccount" type="button">确认注销</button>
         <button class="btn-outline-sm" id="btnCancelDeleteAccount" type="button">取消</button>
       </div>`
    );
    document.getElementById('btnConfirmDeleteAccount').addEventListener('click', () => {
      closeSheet();
      deleteAccount();
    });
    document.getElementById('btnCancelDeleteAccount').addEventListener('click', closeSheet);
  });
  document.getElementById('toggleKnowledgeAuto')?.addEventListener('change', e => {
    state.settings.knowledgeAutoSave = e.target.checked;
    if (!e.target.checked) {
      showToast('已关闭自动同步。已在库里的资料仍保留。');
      renderAll();
      return;
    }
    const added = ingestAuthorizedKnowledge();
    showToast(added.length ? `已同步 ${added.length} 份资料。聊天和会议纪要不会自动存。` : '已开启。研究报告和已连接的资料会自动同步到知识库。');
    renderAll();
  });
  document.querySelectorAll('[data-tone]').forEach(btn => {
    btn.addEventListener('click', () => {
      state.settings.tone = btn.dataset.tone;
      renderSettingsPage();
      showToast('已更新助理语气风格');
    });
  });
  document.querySelectorAll('[data-setting-toggle]').forEach(cb => {
    cb.addEventListener('change', () => {
      const key = cb.dataset.settingToggle;
      state.settings[key] = cb.checked;
      if (key === 'advisorFeaturesEnabled' && !cb.checked && getActiveClient().mode === 'advisor') {
        switchClient('self');
      }
      if (key === 'advisorFeaturesEnabled' && cb.checked && state.settings.defaultClientId) {
        switchClient(state.settings.defaultClientId);
      }
      renderAll();
      showToast('设置已保存');
    });
  });
  document.querySelectorAll('[data-default-client]').forEach(btn => {
    btn.addEventListener('click', () => {
      state.settings.defaultClientId = btn.dataset.defaultClient;
      renderSettingsPage();
      showToast(`默认客户档案已设为「${btn.textContent}」`);
    });
  });
  document.getElementById('btnExportLocalData')?.addEventListener('click', () => {
    saveActiveClient();
    const payload = {
      版本: 'Lumi 原型 v0.2',
      导出时间: `今天 ${nowTimeStr()}`,
      当前档案: getActiveClient().name,
      有效记忆: state.memories.filter(m => m.enabled).length,
      合规留痕: state.audit.length,
      后台任务: state.tasks.length,
      已连接应用: state.connectors.filter(c => c.connected).map(c => c.name)
    };
    openSheet(
      '导出本地数据（演示）',
      `<div class="export-preview"><strong>数据摘要</strong><br/>${Object.entries(payload)
        .map(([k, v]) => `${k}：${Array.isArray(v) ? v.join('、') : v}`)
        .join('<br/>')}</div>
       <p class="rich-card-desc">正式版可导出完整档案 JSON 或合规 PDF；此处仅展示摘要。</p>
       <button class="primary-pill-btn" id="btnConfirmExport" style="width:100%;padding:11px">确认导出（演示）</button>`
    );
    document.getElementById('btnConfirmExport').addEventListener('click', () => {
      closeSheet();
      showToast('已生成本地数据导出包（演示）');
    });
  });
  document.getElementById('btnClearDemoData')?.addEventListener('click', () => {
    openSheet(
      '清除演示数据',
      `<p class="rich-card-desc">将恢复初始示例对话、任务、记忆与客户档案，并重置设置为默认值。此操作不可撤销（演示）。</p>
       <div class="card-btn-row">
         <button class="btn-solid-sm danger" id="btnConfirmClearDemo" type="button">确认清除</button>
         <button class="btn-outline-sm" id="btnCancelClearDemo" type="button">取消</button>
       </div>`
    );
    document.getElementById('btnConfirmClearDemo').addEventListener('click', () => {
      restoreDemoSnapshot();
      closeSheet();
      switchTab(state.settingsReturnTab === 'settings' ? 'chat' : state.settingsReturnTab);
      showToast('演示数据已恢复为初始状态');
      renderAll();
    });
    document.getElementById('btnCancelClearDemo').addEventListener('click', closeSheet);
  });
}

// =========================================================================
// 总渲染与事件初始化
// =========================================================================
function renderAll() {
  renderCtxBar();
  renderGlobalBadges();
  if (state.activeTab === 'settings') {
    renderSettingsPage();
    return;
  }
  renderTodayPage();
  renderChatPage();
  renderTasksPage();
  renderDiscoverPage();
  renderClientsPage();
  renderMemoryPage();
  renderAboutPage();
  if ((state.researchThreadKey || state.researchListNav?.atList) && document.getElementById('page-research').classList.contains('active')) renderResearchPage();
}

function initEvents() {
  // 底部 4-Tab 导航
  document.querySelectorAll('.nav-item').forEach(btn => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab));
  });

  // 主对话页提交与快捷意图
  document.getElementById('chatForm').addEventListener('submit', e => {
    e.preventDefault();
    const input = document.getElementById('chatInput');
    const val = input.value;
    input.value = '';
    handleUserChatSubmit(val);
  });

  document.querySelectorAll('.quick-chip[data-prompt]').forEach(chip => {
    chip.addEventListener('click', () => handleUserChatSubmit(chip.dataset.prompt));
  });

  document.getElementById('btnVoiceSimulate').addEventListener('click', () => {
    const sample = '帮我盯住英伟达跌破 120 美元提醒我，每月 15 号提醒我定投 5000 元纳指 ETF';
    document.getElementById('chatInput').value = sample;
    showToast('已模拟语音转写，点击发送即可自动拆解任务');
  });

  document.getElementById('btnLumiMenu').addEventListener('click', openLumiMenuSheet);
  document.getElementById('btnLumiMenu').addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openLumiMenuSheet();
    }
  });
  document.getElementById('btnOpenSettingsMemory').addEventListener('click', () => openSettings('memory'));
  document.getElementById('btnKnowledgeSearch')?.addEventListener('mousedown', event => {
    event.preventDefault();
  });
  document.getElementById('btnKnowledgeSearch')?.addEventListener('click', () => {
    const open = state.knowledgeSearchOpen || !!state.knowledgeSearch.trim();
    if (open) {
      state.knowledgeSearchOpen = false;
      state.knowledgeSearch = '';
      renderKnowledgePage();
      return;
    }
    state.knowledgeSearchOpen = true;
    renderKnowledgePage();
    document.getElementById('knowledgeSearchInput')?.focus();
  });
  document.getElementById('knowledgeSearchInput')?.addEventListener('input', event => {
    state.knowledgeSearch = event.target.value;
    renderKnowledgePage();
  });
  document.getElementById('knowledgeSearchInput')?.addEventListener('blur', event => {
    if (event.target.value.trim()) return;
    state.knowledgeSearchOpen = false;
    state.knowledgeSearch = '';
    syncKnowledgeSearchBar();
  });
  document.getElementById('btnRecordBack').addEventListener('click', closeRecordPage);
  document.getElementById('btnResearchBack')?.addEventListener('click', closeResearchPage);
  const cardMore = document.getElementById('researchCardMore');
  document.getElementById('btnRenameResearchCard').addEventListener('click', () => openResearchCardAction('rename'));
  document.getElementById('btnDeleteResearchCard').addEventListener('click', () => openResearchCardAction('delete'));
  document.addEventListener('click', e => { if (cardMore.open && !cardMore.contains(e.target)) cardMore.open = false; });
  cardMore.addEventListener('focusout', e => { if (e.relatedTarget && !cardMore.contains(e.relatedTarget)) cardMore.open = false; });
  cardMore.addEventListener('keydown', e => {
    if (e.key === 'Escape') { cardMore.open = false; cardMore.querySelector('summary').focus(); }
  });
  document.getElementById('btnResearchClock').addEventListener('click', () => openResearchList());
  document.getElementById('btnTopicBack')?.addEventListener('click', closeKnowledgeTopicPage);
  document.getElementById('btnKnowledgeBack')?.addEventListener('click', leaveKnowledgePreview);
  document.getElementById('btnKnowledgeSpaceBack')?.addEventListener('click', leaveKnowledgeSpaceToHome);
  document.getElementById('btnSettingsBack').addEventListener('click', () => {
    if (state.settingsSection) return setSettingsSection('');
    switchTab(state.settingsReturnTab || 'chat');
  });
  document.getElementById('demoSettings').addEventListener('click', () => openSettings('chat', 'assistant'));

  // 任务管理筛选与新建
  document.querySelectorAll('#taskFilterTabs .filter-chip').forEach(btn => {
    btn.addEventListener('click', () => {
      state.taskFilter = btn.dataset.filter;
      document.querySelectorAll('#taskFilterTabs .filter-chip').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderTasksPage();
    });
  });
  document.getElementById('btnOpenNewTask').addEventListener('click', openNewTaskSheet);

  // 主动推荐筛选与刷新
  document.querySelectorAll('#recFilterTabs .filter-chip').forEach(btn => {
    btn.addEventListener('click', () => {
      state.recFilter = btn.dataset.recFilter;
      document.querySelectorAll('#recFilterTabs .filter-chip').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderDiscoverPage();
    });
  });
  document.getElementById('btnRefreshRecs').addEventListener('click', () => {
    showToast('已结合最新记忆与日程重新计算推荐方案');
    renderDiscoverPage();
  });

  // 记忆中心子 Tab、搜索、全局开关、分类
  document.querySelectorAll('#memorySubTabs .seg-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      state.memorySubTab = btn.dataset.subtab;
      renderMemoryPage();
    });
  });

  document.getElementById('btnOpenAboutMemories')?.addEventListener('click', () => {
    state.aboutMemoryOpen = true;
    renderAboutPage();
  });
  document.getElementById('btnAboutMemoryBack')?.addEventListener('click', () => {
    state.aboutMemoryOpen = false;
    renderAboutPage();
  });
  document.getElementById('btnOpenSettingsAbout')?.addEventListener('click', () => openSettings('about', 'account'));

  // Bottom Sheet 关闭
  document.getElementById('btnCloseSheet').addEventListener('click', closeSheet);
  document.getElementById('sheetBackdrop').addEventListener('click', e => {
    if (e.target.id === 'sheetBackdrop') closeSheet();
  });

  // 右侧 PC 评审快捷演示按钮
  document.getElementById('demoRestart').addEventListener('click', restartDemo);
  document.getElementById('demoAskResearch').addEventListener('click', () => {
    if (state.activeClientId !== 'self') switchClient('self');
    state.activeSessionId = 'sess-main';
    switchTab('chat');
    handleUserChatSubmit('如果美国数据中心电价继续涨，微软、亚马逊和谷歌谁更受影响？看2027到2028年的资本开支和自由现金流。');
  });

  document.getElementById('demoCreateTask').addEventListener('click', () => {
    switchTab('chat');
    handleUserChatSubmit('帮我盯住苹果(AAPL)跌破210美元提醒我，每月10号提醒我定投4000元标普500');
  });

  document.getElementById('demoTriggerAlert').addEventListener('click', () => {
    const t = state.tasks.find(item => item.id === 't-nvda-gold');
    if (t) {
      const owner = isPersonalSession() ? getActiveSession() : state.sessions.find(s => s.id === 'sess-main');
      if (getActiveSession() !== owner) {
        state.activeSessionId = owner.id;
        switchClient('self');
      }
      t.pushSessionId = owner.id;
      deliverChatPush(owner, `decision:${t.id}`, { replace: t.status !== 'needs_confirm' });
      t.status = 'needs_confirm';
      t.pauseReason = '突发盘中波动：英伟达(NVDA) 刚刚跌破 $120 狙击线（现报 $118.90），任务已自动暂停并推送确认是否执行分批买入。';
      t.nextCheck = '等待你的确认';
      t.logs.unshift({
        time: `今天 ${nowTimeStr()}`,
        level: 'alert',
        text: '模拟触发：NVDA 跌破 $120，已推送待确认卡。'
      });
      state.lumiAttention = 'decision';
    }
    switchTab('chat');
    showToast('已模拟触发持仓价格异动并暂停等待确认');
  });

  document.getElementById('demoMemoryCompare').addEventListener('click', () => {
    createNewChatSession('手头新到账20万闲钱，买高股息红利基金还是纯债基金？请按我的情况对比');
  });

  document.getElementById('demoMemoryModule').addEventListener('click', () => {
    if (state.activeClientId !== 'self') switchClient('self');
    const samples = [
      { id: 'mem-sched-quiet', title: '周日晚间不打扰', content: '周日 20:00 之后不推送，除非有必须当天决定的事。' },
      { id: 'mem-sched-payday', title: '发薪日晚上看账', content: '每月 10 日发薪，当天晚上适合看定投和账单。' },
      { id: 'mem-sched-morning', title: '上午一起过当天安排', content: '工作日 9:00 到 11:00 可以一起过当天的日程。' }
    ];
    samples.forEach(item => {
      if (state.memories.some(memory => memory.id === item.id)) return;
      state.memories.push(mkMemory(item.id, 'schedule', item.title, item.content, '对话自动提炼', 1, '今天'));
    });
    state.aboutMemoryOpen = true;
    state.highlightedMemoryId = '';
    state.memorySearch = '';
    switchTab('about');
    showToast('已打开记忆模块');
  });

  document.getElementById('demoConnectorSync').addEventListener('click', () => {
    state.demoPushesOpen = true;
    switchTab('chat');
    showToast('已展示可用更新');
  });

  // 机构 / 投顾合规：档案切换、沟通纪要、导出与留痕筛选
  document.getElementById('btnCtxSwitch').addEventListener('click', openClientSwitchSheet);
  document.getElementById('btnAddClient').addEventListener('click', openAddClientSheet);
  document.getElementById('btnAddComm').addEventListener('click', openCommLogSheet);
  document.getElementById('btnRecordClientMeeting').addEventListener('click', () => {
    const client = getActiveClient();
    openCommunicationRecordSheet(client.mode === 'advisor' ? client.id : null);
  });
  document.getElementById('btnOpenCommunicationRecordIcon').addEventListener('click', () => {
    openCommunicationRecordSheet(getSessionClient()?.id || null);
  });
  document.getElementById('btnExportAudit').addEventListener('click', openExportAuditSheet);
  document.querySelectorAll('#auditFilterTabs .filter-chip').forEach(btn => {
    btn.addEventListener('click', () => {
      state.auditFilter = btn.dataset.auditFilter;
      document.querySelectorAll('#auditFilterTabs .filter-chip').forEach(b => b.classList.toggle('active', b === btn));
      renderCompliancePanel();
    });
  });

  document.getElementById('demoRecord').addEventListener('click', () => {
    if (state.activeClientId !== 'self') switchClient('self');
    switchTab('chat');
    openCommunicationRecordSheet(null);
  });

  document.getElementById('demoAdvisor').addEventListener('click', () => {
    if (state.activeClientId === 'self') switchClient('c-chen');
    switchTab('clients');
    showToast('已进入「客户」页：当前档案为陈女士，可查看缺失项与留痕');
  });

  document.getElementById('demoOpenConnectors').addEventListener('click', () => {
    switchTab('about');
    showToast('连接应用在关于我');
  });
  document.getElementById('demoKnowledge').addEventListener('click', () => {
    if (state.activeClientId !== 'self') switchClient('self');
    ensureKnowledgeTopicDemo();
    state.memorySubTab = 'knowledge';
    state.knowledgeFolder = 'invest';
    state.knowledgeScreen = 'home';
    state.knowledgePreviewId = null;
    state.knowledgeTopicId = '';
    state.clientProfileOpen = false;
    switchTab('memory');
    showToast('知识库首页已打开，专题示例也加上了');
  });
  document.getElementById('demoCreateClient')?.addEventListener('click', () => {
    switchTab('chat');
    handleUserChatSubmit('帮我建一位客户，王先生，45岁，想做教育金，每月结余大概2万，本金要稳');
  });

  document.getElementById('demoResearchFail')?.addEventListener('click', () => {
    if (state.activeClientId !== 'self') switchClient('self');
    state.activeSessionId = 'sess-main';
    const run = (state.researchSessions || []).find(item => researchOwnerId(item) === 'sess-main')
      || (state.researchSessions || [])[0];
    if (!run) {
      showToast('先做一次研究，再模拟失败');
      return;
    }
    state.demoPushesOpen = true;
    failResearchSession(run);
    switchTab('chat');
    showToast('这次研究没查成，可以再试一次');
  });
}

function initWelcomeGate() {
  const gate = document.getElementById('welcomeGate');
  const accept = document.getElementById('btnWelcomeAccept');
  const decline = document.getElementById('btnWelcomeDecline');
  let accepted = false;
  try {
    localStorage.removeItem('lumi-welcome-consent-v1');
    accepted = localStorage.getItem(WELCOME_STORAGE_KEY) === 'accepted';
  } catch (_) {
    // 隐私模式或本地文件环境不可用时，本次会话仍可正常使用确认页。
  }
  gate.classList.toggle('hidden', accepted);

  accept.addEventListener('click', () => {
    try {
      localStorage.setItem(WELCOME_STORAGE_KEY, 'accepted');
    } catch (_) {
      // 无持久化能力时，仅在当前会话关闭欢迎页。
    }
    gate.classList.add('hidden');
    if (needsGreetingName()) {
      document.getElementById('greetingNameInput')?.focus();
    } else {
      showToast('欢迎使用 Lumi');
    }
  });

  decline.addEventListener('click', () => {
    showToast('准备好了再点开始使用');
  });
}

/** 邮箱登录默认验证码；密码登录可切回去，并单独走忘记密码。 */
let loginCodeTimer = null;

function stopLoginCodeTimer() {
  if (loginCodeTimer) {
    clearInterval(loginCodeTimer);
    loginCodeTimer = null;
  }
  const btn = document.getElementById('btnSendLoginCode');
  if (btn) {
    btn.disabled = false;
    btn.textContent = '获取验证码';
  }
}

function loginEmailMessage(email) {
  if (!email) return '先填写邮箱';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return '邮箱格式不对';
  return '';
}

function setLoginMode(mode) {
  const isCode = mode !== 'password';
  document.getElementById('loginCodeField')?.classList.toggle('hidden', !isCode);
  document.getElementById('loginPasswordField')?.classList.toggle('hidden', isCode);
  document.getElementById('btnForgotPassword')?.classList.toggle('hidden', isCode);
  const switchBtn = document.getElementById('btnLoginMode');
  if (switchBtn) {
    switchBtn.dataset.mode = isCode ? 'code' : 'password';
    switchBtn.textContent = isCode ? '使用密码登录' : '使用验证码登录';
  }
  const error = document.getElementById('loginError');
  if (error) {
    error.textContent = '';
    error.classList.add('hidden');
  }
}

function showLoginMethods() {
  document.getElementById('loginMethods')?.classList.remove('hidden');
  document.getElementById('loginForm')?.classList.add('hidden');
  document.getElementById('loginReset')?.classList.add('hidden');
}

function showLoginEmail() {
  document.getElementById('loginMethods')?.classList.add('hidden');
  document.getElementById('loginReset')?.classList.add('hidden');
  document.getElementById('loginForm')?.classList.remove('hidden');
  setLoginMode('code');
  document.getElementById('loginEmail')?.focus();
}

function showLoginPassword() {
  document.getElementById('loginMethods')?.classList.add('hidden');
  document.getElementById('loginReset')?.classList.add('hidden');
  document.getElementById('loginForm')?.classList.remove('hidden');
  setLoginMode('password');
  document.getElementById('loginPassword')?.focus();
}

function showLoginReset() {
  const email = document.getElementById('loginEmail')?.value.trim() || '';
  const resetEmail = document.getElementById('loginResetEmail');
  const error = document.getElementById('loginResetError');
  if (resetEmail) resetEmail.value = email;
  if (error) {
    error.textContent = '';
    error.classList.add('hidden');
  }
  document.getElementById('loginForm')?.classList.add('hidden');
  document.getElementById('loginReset')?.classList.remove('hidden');
  resetEmail?.focus();
}

function needsShareAccessGate() {
  const host = (location.hostname || '').toLowerCase();
  return host === 'lijie-p.github.io' || host.endsWith('.github.io');
}

function initShareAccessGate() {
  const gate = document.getElementById('shareAccessGate');
  const form = document.getElementById('shareAccessForm');
  const input = document.getElementById('shareAccessInput');
  const error = document.getElementById('shareAccessError');
  if (!gate || !form || !needsShareAccessGate()) {
    gate?.classList.add('hidden');
    return;
  }
  let unlocked = false;
  try {
    unlocked = sessionStorage.getItem(SHARE_ACCESS_KEY) === '1';
  } catch (_) {
    // 隐私模式等不可用时每次需输入密码。
  }
  if (unlocked) {
    gate.classList.add('hidden');
    return;
  }
  gate.classList.remove('hidden');
  form.addEventListener('submit', event => {
    event.preventDefault();
    const value = (input?.value || '').trim();
    if (value !== SHARE_ACCESS_CODE) {
      error?.classList.remove('hidden');
      return;
    }
    error?.classList.add('hidden');
    try {
      sessionStorage.setItem(SHARE_ACCESS_KEY, '1');
    } catch (_) {
      // 无法写入时仍放行本次浏览。
    }
    gate.classList.add('hidden');
  });
  input?.focus();
}

function initLoginGate() {
  const gate = document.getElementById('loginGate');
  const form = document.getElementById('loginForm');
  const error = document.getElementById('loginError');
  if (!gate || !form) return;
  if (savedLoginEmail()) gate.classList.add('hidden');

  document.getElementById('btnLoginEmail')?.addEventListener('click', showLoginEmail);
  document.getElementById('btnLoginBack')?.addEventListener('click', showLoginMethods);
  document.getElementById('btnLoginMode')?.addEventListener('click', () => {
    const mode = document.getElementById('btnLoginMode')?.dataset.mode;
    if (mode === 'password') showLoginEmail();
    else showLoginPassword();
  });
  document.getElementById('btnForgotPassword')?.addEventListener('click', showLoginReset);
  document.getElementById('btnLoginResetBack')?.addEventListener('click', showLoginPassword);
  document.getElementById('btnSendLoginCode')?.addEventListener('click', () => {
    const email = document.getElementById('loginEmail').value.trim();
    const message = loginEmailMessage(email);
    if (message) {
      error.textContent = message;
      error.classList.remove('hidden');
      return;
    }
    error.textContent = '';
    error.classList.add('hidden');
    showToast('验证码已发送，演示可填写任意 6 位数字');
    const btn = document.getElementById('btnSendLoginCode');
    if (!btn) return;
    stopLoginCodeTimer();
    let left = 60;
    btn.disabled = true;
    btn.textContent = `${left}s`;
    loginCodeTimer = setInterval(() => {
      left -= 1;
      if (left <= 0) {
        stopLoginCodeTimer();
        return;
      }
      btn.textContent = `${left}s`;
    }, 1000);
  });
  document.getElementById('btnLoginGoogle')?.addEventListener('click', () => {
    showToast('已用 Google 登录');
    completeLogin('google');
  });
  document.getElementById('btnLoginApple')?.addEventListener('click', () => {
    showToast('已用 Apple 登录');
    completeLogin('apple');
  });

  form.addEventListener('submit', e => {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value.trim();
    const mode = document.getElementById('btnLoginMode')?.dataset.mode || 'code';
    let message = loginEmailMessage(email);
    if (!message && mode === 'password') {
      if (!document.getElementById('loginPassword').value.trim()) message = '先填写密码';
    } else if (!message) {
      const code = document.getElementById('loginCode').value.trim();
      if (!code) message = '先填写验证码';
      else if (!/^\d{6}$/.test(code)) message = '验证码是 6 位数字';
    }
    if (message) {
      error.textContent = message;
      error.classList.remove('hidden');
      return;
    }
    error.textContent = '';
    error.classList.add('hidden');
    completeLogin(email);
  });

  document.getElementById('loginReset')?.addEventListener('submit', event => {
    event.preventDefault();
    const resetEmail = document.getElementById('loginResetEmail');
    const resetError = document.getElementById('loginResetError');
    const message = loginEmailMessage(resetEmail?.value.trim() || '');
    if (message) {
      if (resetError) {
        resetError.textContent = message;
        resetError.classList.remove('hidden');
      }
      return;
    }
    const loginEmail = document.getElementById('loginEmail');
    if (loginEmail && resetEmail) loginEmail.value = resetEmail.value.trim();
    showToast('重置邮件已发送，演示环境不会真的发信');
    showLoginPassword();
  });
}

// 启动原型
document.getElementById('statusTime').textContent = nowTimeStr();
initClients();
applySavedGreetingName();
initEvents();
initLumiAvatar();
renderAll();
initShareAccessGate();
initWelcomeGate();
initLoginGate();
