export const todayTask = {
  title: '今日任务',
  description: '用 10 分钟整理明天汇报的 3 个要点，完成后可得 20 积分。',
}

export const todayTip = {
  title: '今日技巧',
  description: '汇报先说结论，再补数据和风险，能让领导更快抓重点。',
}

export const quickActions = [
  {
    key: 'fish',
    title: '摸鱼指数',
    subtitle: '82 分',
    iconKey: 'sparkles',
    link: '/tests/fish-index',
    accent: 'from-[#7B61FF] to-[#9E8CFF]',
  },
  {
    key: 'risk',
    title: '打工风险',
    subtitle: '62 / 100',
    iconKey: 'shield',
    link: '/results/risk/risk-62',
    accent: 'from-[#FFB14A] to-[#FF8F59]',
  },
  {
    key: 'badge',
    title: '工作勋章',
    subtitle: 'S+ 王牌',
    iconKey: 'medal',
    link: '/badges/ace-worker',
    accent: 'from-[#5FC6FF] to-[#6E8BFF]',
  },
  {
    key: 'tools',
    title: '效率工具',
    subtitle: '模板中心',
    iconKey: 'tools',
    link: '/tools',
    accent: 'from-[#52C58A] to-[#7BE495]',
  },
] as const

export const testCards = [
  {
    id: 'fish-index',
    title: '你的摸鱼指数有多高？',
    subtitle: '测测你是不是办公室里的气氛组王者',
    participants: 128934,
    emoji: '🦥',
    link: '/tests/fish-index',
  },
  {
    id: 'risk-check',
    title: '你有多大的打工风险？',
    subtitle: '从沟通、流程和节奏看你的职场危险值',
    participants: 62135,
    emoji: '⚠️',
    link: '/results/risk/risk-62',
  },
  {
    id: 'salary-sim',
    title: '你的白挣钱能力是什么？',
    subtitle: '看看你在效率和机会把握上能拿多少虚拟奖励',
    participants: 75641,
    emoji: '🪙',
    link: '/badges/ace-worker',
  },
  {
    id: 'worker-level',
    title: '你适合哪种打工人设？',
    subtitle: '从做事风格、复盘习惯与心态看你的工作等级',
    participants: 98723,
    emoji: '😎',
    link: '/badges/ace-worker',
  },
] as const

export const quizQuestion = {
  id: 'q-1',
  progress: 0.56,
  title: '下班时间，同事让你帮忙改个 PPT，你会？',
  caption: '完成这道题后即可生成摸鱼指数结果',
  options: [
    { id: 'a', label: 'A.', text: '立刻放下手头的事去帮忙。', emoji: '🧑‍💼' },
    { id: 'b', label: 'B.', text: '看看有多急，能帮就帮。', emoji: '🦥' },
    { id: 'c', label: 'C.', text: '先吃饭，等下班再说。', emoji: '🍜' },
    { id: 'd', label: 'D.', text: '礼貌拒绝，我要准时下班。', emoji: '🙅' },
  ],
} as const

export const fishResult = {
  id: 'fish-82',
  score: 82,
  title: '摸鱼达人',
  summary: '超过了 80% 的打工人，懂节奏、会藏锋、还能把事情做完。',
  portrait: '逻辑在线，节奏舒服，知道什么时候该卷，什么时候该喘口气。',
  metrics: [
    { label: '执行力', value: 80 },
    { label: '协作力', value: 76 },
    { label: '摸鱼值', value: 68 },
    { label: '成长性', value: 90 },
    { label: '抗压值', value: 85 },
  ],
}

export const riskResult = {
  id: 'risk-62',
  score: 62,
  title: '中等风险',
  summary: '合同意识和复盘能力不错，但沟通边界和流程留痕仍需加强。',
  items: [
    { title: '合同条款风险', status: '中等', tone: 'warning' },
    { title: '流程留痕风险', status: '较高', tone: 'danger' },
    { title: '加班认知风险', status: '中等', tone: 'warning' },
    { title: '稳定度表现', status: '良好', tone: 'safe' },
  ],
}

export const detailSections = [
  {
    title: '合同条款风险',
    level: '中等',
    description: '合同主体、试用期条款和绩效口径需要再次核对。',
    suggestion: '建议：入职前拍照留档，重点检查岗位、薪资、发薪周期与竞业限制。',
  },
  {
    title: '流程留痕风险',
    level: '较高',
    description: '你愿意埋头做事，但容易忽略用邮件或文档留下过程记录。',
    suggestion: '建议：所有关键沟通都补一份书面确认，避免后续扯皮。',
  },
  {
    title: '技能成长风险',
    level: '中等',
    description: '你有学习意愿，但缺少稳定的复盘与打卡机制。',
    suggestion: '建议：每周至少完成一次任务复盘，并建立技能清单。',
  },
  {
    title: '身心节奏状态',
    level: '良好',
    description: '你知道如何在高压中找到节奏，不容易被情绪拖垮。',
    suggestion: '建议：继续保留固定的休息与运动时间。',
  },
] as const

export const badgeInfo = {
  id: 'ace-worker',
  level: 'S+',
  title: '王牌打工人',
  score: 93,
  description: '你能在效率、协作与成长之间找到平衡，是团队里非常稳的核心输出。',
  rewardPoints: 320,
  skills: ['执行力强', '抗压在线', '学习力高', '边界感稳'],
}

export const knowledgeArticles = [
  {
    id: 'guide-1',
    category: '合同条款',
    title: '签合同时最容易忽略的 5 个坑',
    summary: '试用期、调岗条款、保密和竞业限制，入职前必须看懂。',
    readMinutes: 4,
  },
  {
    id: 'guide-2',
    category: '劳动权益',
    title: '加班、年假、社保到底该怎么算',
    summary: '把最常见的劳动权益问题拆成清晰的实操清单。',
    readMinutes: 5,
  },
  {
    id: 'guide-3',
    category: '岗位技能',
    title: '把 PPT 做得更像“会汇报的人”',
    summary: '从结构、标题、图表到收尾，提升表达专业感。',
    readMinutes: 6,
  },
  {
    id: 'guide-4',
    category: '成长思维',
    title: '高质量复盘不是写流水账',
    summary: '用目标、动作、结果、反思四步法提升成长速度。',
    readMinutes: 3,
  },
] as const

export const toolTemplates = [
  {
    id: 'tool-1',
    title: '合同条款检查清单',
    description: '入职前逐项核对合同、岗位、薪资和试用期信息。',
    action: '导出清单',
  },
  {
    id: 'tool-2',
    title: '职业目标复盘模板',
    description: '每周用一个页面记录目标、动作、结果与反思。',
    action: '立即复盘',
  },
  {
    id: 'tool-3',
    title: '技能打卡计划',
    description: '围绕 Excel、PPT、写作建立 21 天成长节奏。',
    action: '开始打卡',
  },
] as const

export const rankingUsers = [
  { id: 'r-1', name: '摸鱼研究员', score: 1380, badge: '摸鱼宗师' },
  { id: 'r-2', name: 'PPT 整理师', score: 1320, badge: '复盘达人' },
  { id: 'r-3', name: '日报终结者', score: 1288, badge: '效率怪' },
] as const

export const communityPosts = [
  {
    id: 'p-1',
    author: '打工人助手',
    title: '分享一个我常用的周报模板思路',
    content: '先写结论，再写指标变化，最后补充风险和需要协同的事项，领导真的更容易看懂。',
    likes: 123,
    comments: 86,
    favorites: 34,
    topic: '#职场技能',
    cover: '📒',
  },
  {
    id: 'p-2',
    author: '摸鱼研究所',
    title: '今天的摸鱼指数 82 分，居然被说像气氛组高管',
    content: '结果页的雷达图还挺准，我准备顺手把这个分享给同事看看他到底多卷。',
    likes: 235,
    comments: 102,
    favorites: 78,
    topic: '#测试晒图',
    cover: '🦥',
  },
] as const

export const profileData = {
  name: '职场小海豹',
  id: 'ID 12345678',
  points: 1280,
  streakDays: 9,
  badges: 6,
  reports: 12,
}
