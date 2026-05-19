import { mkdirSync } from 'node:fs'
import path from 'node:path'
import Database from 'better-sqlite3'

const defaultDbFile = path.join(process.cwd(), 'data', 'miniapp.sqlite')
const dbFile = process.env.SQLITE_DB_PATH ? path.resolve(process.env.SQLITE_DB_PATH) : defaultDbFile

mkdirSync(path.dirname(dbFile), { recursive: true })

export const db = new Database(dbFile)

db.exec('PRAGMA journal_mode = WAL;')
db.exec('PRAGMA foreign_keys = ON;')

db.exec(`
  CREATE TABLE IF NOT EXISTS home_content (
    id INTEGER PRIMARY KEY CHECK (id = 1),
    today_task_title TEXT NOT NULL,
    today_task_description TEXT NOT NULL,
    today_tip_title TEXT NOT NULL,
    today_tip_description TEXT NOT NULL,
    hero_score INTEGER NOT NULL,
    hero_title TEXT NOT NULL,
    hero_summary TEXT NOT NULL,
    hero_emoji TEXT NOT NULL,
    hero_link TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS quick_actions (
    id TEXT PRIMARY KEY,
    title TEXT NOT NULL,
    subtitle TEXT NOT NULL,
    icon_key TEXT NOT NULL,
    link TEXT NOT NULL,
    accent TEXT NOT NULL,
    sort_order INTEGER NOT NULL
  );

  CREATE TABLE IF NOT EXISTS tests (
    id TEXT PRIMARY KEY,
    title TEXT NOT NULL,
    subtitle TEXT NOT NULL,
    participants INTEGER NOT NULL,
    emoji TEXT NOT NULL,
    link TEXT NOT NULL,
    result_id TEXT NOT NULL,
    result_kind TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS questions (
    id TEXT PRIMARY KEY,
    test_id TEXT NOT NULL,
    progress REAL NOT NULL,
    step INTEGER NOT NULL,
    total_steps INTEGER NOT NULL,
    title TEXT NOT NULL,
    caption TEXT NOT NULL,
    options_json TEXT NOT NULL,
    FOREIGN KEY (test_id) REFERENCES tests(id)
  );

  CREATE TABLE IF NOT EXISTS results (
    id TEXT PRIMARY KEY,
    kind TEXT NOT NULL,
    title TEXT NOT NULL,
    score INTEGER NOT NULL,
    share_title TEXT NOT NULL,
    summary TEXT NOT NULL,
    portrait TEXT,
    metrics_json TEXT,
    items_json TEXT
  );

  CREATE TABLE IF NOT EXISTS result_details (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    result_id TEXT NOT NULL,
    sort_order INTEGER NOT NULL,
    title TEXT NOT NULL,
    level TEXT NOT NULL,
    description TEXT NOT NULL,
    suggestion TEXT NOT NULL,
    FOREIGN KEY (result_id) REFERENCES results(id)
  );

  CREATE TABLE IF NOT EXISTS badges (
    id TEXT PRIMARY KEY,
    level TEXT NOT NULL,
    title TEXT NOT NULL,
    score INTEGER NOT NULL,
    description TEXT NOT NULL,
    reward_points INTEGER NOT NULL,
    skills_json TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS knowledge_articles (
    id TEXT PRIMARY KEY,
    category TEXT NOT NULL,
    title TEXT NOT NULL,
    summary TEXT NOT NULL,
    read_minutes INTEGER NOT NULL,
    featured_home INTEGER NOT NULL DEFAULT 0,
    sort_order INTEGER NOT NULL
  );

  CREATE TABLE IF NOT EXISTS tool_templates (
    id TEXT PRIMARY KEY,
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    action TEXT NOT NULL,
    featured_home INTEGER NOT NULL DEFAULT 0,
    sort_order INTEGER NOT NULL
  );

  CREATE TABLE IF NOT EXISTS rankings (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    score INTEGER NOT NULL,
    badge TEXT NOT NULL,
    sort_order INTEGER NOT NULL
  );

  CREATE TABLE IF NOT EXISTS community_posts (
    id TEXT PRIMARY KEY,
    author TEXT NOT NULL,
    title TEXT NOT NULL,
    content TEXT NOT NULL,
    likes INTEGER NOT NULL,
    comments INTEGER NOT NULL,
    favorites INTEGER NOT NULL,
    topic TEXT NOT NULL,
    cover TEXT NOT NULL,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS profile (
    id INTEGER PRIMARY KEY CHECK (id = 1),
    name TEXT NOT NULL,
    member_id TEXT NOT NULL,
    points INTEGER NOT NULL,
    streak_days INTEGER NOT NULL,
    badges INTEGER NOT NULL,
    reports INTEGER NOT NULL,
    favorites INTEGER NOT NULL,
    notifications INTEGER NOT NULL
  );

  CREATE TABLE IF NOT EXISTS test_submissions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    test_id TEXT NOT NULL,
    result_id TEXT NOT NULL,
    answers_json TEXT NOT NULL,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS tool_checkins (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    awarded_points INTEGER NOT NULL,
    streak_days INTEGER NOT NULL,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS daily_checkins (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    checkin_date TEXT NOT NULL UNIQUE,
    mood_state TEXT NOT NULL,
    busy_level TEXT NOT NULL,
    avoid_topic TEXT NOT NULL,
    moyu_action TEXT NOT NULL,
    score INTEGER NOT NULL,
    tag TEXT NOT NULL,
    summary TEXT NOT NULL,
    suggestion TEXT NOT NULL,
    recommended_test_id TEXT NOT NULL,
    recommended_article_id TEXT NOT NULL,
    awarded_points INTEGER NOT NULL DEFAULT 20,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
  );
`)

function ensureColumn(table: string, column: string, definition: string) {
  const columns = db.prepare(`PRAGMA table_info(${table})`).all() as Array<{ name: string }>

  if (!columns.some((item) => item.name === column)) {
    db.exec(`ALTER TABLE ${table} ADD COLUMN ${definition}`)
  }
}

ensureColumn('knowledge_articles', 'conclusion', "conclusion TEXT NOT NULL DEFAULT ''")
ensureColumn('knowledge_articles', 'risk_tip', "risk_tip TEXT NOT NULL DEFAULT ''")
ensureColumn('knowledge_articles', 'actions_json', "actions_json TEXT NOT NULL DEFAULT '[]'")
ensureColumn('knowledge_articles', 'evidences_json', "evidences_json TEXT NOT NULL DEFAULT '[]'")
ensureColumn('knowledge_articles', 'steps_json', "steps_json TEXT NOT NULL DEFAULT '[]'")
ensureColumn('knowledge_articles', 'mistakes_json', "mistakes_json TEXT NOT NULL DEFAULT '[]'")
ensureColumn('knowledge_articles', 'related_ids_json', "related_ids_json TEXT NOT NULL DEFAULT '[]'")
ensureColumn('knowledge_articles', 'updated_at', "updated_at TEXT NOT NULL DEFAULT '2026-05-14'")

const seedQuickActions = [
  {
    id: 'checkin',
    title: '摸鱼打卡',
    subtitle: '今日状态',
    iconKey: 'checkin',
    link: '/checkin',
    accent: 'from-[#7B61FF] to-[#9E8CFF]',
    sortOrder: 1,
  },
  {
    id: 'fish',
    title: '趣味测试',
    subtitle: '热门入口',
    iconKey: 'sparkles',
    link: '/tests/fish-index',
    accent: 'from-[#5FC6FF] to-[#6E8BFF]',
    sortOrder: 2,
  },
  {
    id: 'badge',
    title: '工作勋章',
    subtitle: 'S+ 王牌',
    iconKey: 'medal',
    link: '/badges/ace-worker',
    accent: 'from-[#FFB14A] to-[#FF8F59]',
    sortOrder: 3,
  },
  {
    id: 'tools',
    title: '打工指南',
    subtitle: '路线模板',
    iconKey: 'guide',
    link: '/tools',
    accent: 'from-[#52C58A] to-[#7BE495]',
    sortOrder: 4,
  },
] as const

const seedTests = [
  {
    id: 'fish-index',
    title: '你的劳动权益常识及格吗？',
    subtitle: '推荐先做，先看看你对合同、工资、加班和辞退问题了解多少',
    participants: 128934,
    emoji: '📘',
    link: '/tests/fish-index',
    resultId: 'fish-82',
    resultKind: 'fish',
  },
  {
    id: 'worker-level',
    title: '你的职场风险敏感度有多高？',
    subtitle: '看你能不能第一时间识别不合理要求、模糊话术和潜在风险',
    participants: 98723,
    emoji: '🛡️',
    link: '/tests/worker-level',
    resultId: 'fish-82',
    resultKind: 'fish',
  },
  {
    id: 'risk-check',
    title: '你最容易踩到哪类劳动权益坑？',
    subtitle: '从入职、加班、离职到社保，排查你最容易忽视的风险点',
    participants: 62135,
    emoji: '⚠️',
    link: '/tests/risk-check',
    resultId: 'risk-62',
    resultKind: 'risk',
  },
  {
    id: 'salary-sim',
    title: '入职避坑能力测试',
    subtitle: '看看你在 offer、合同、试用期和口头承诺面前会不会掉坑',
    participants: 75641,
    emoji: '🧾',
    link: '/tests/salary-sim',
    resultId: 'fish-82',
    resultKind: 'fish',
  },
  {
    id: 'happiness-index',
    title: '你的打工幸福指数有多高？',
    subtitle: '从通勤、工作边界、同事关系和成长感，看看你现在的打工体验如何',
    participants: 84320,
    emoji: '🌤️',
    link: '/tests/happiness-index',
    resultId: 'fish-74',
    resultKind: 'fish',
  },
  {
    id: 'burnout-check',
    title: '你的职场倦怠信号有多明显？',
    subtitle: '适合最近觉得累、烦、提不起劲时快速自测，看看是短期疲惫还是持续消耗',
    participants: 69315,
    emoji: '🫠',
    link: '/tests/burnout-check',
    resultId: 'risk-48',
    resultKind: 'risk',
  },
] as const

const seedQuestions = [
  {
    id: 'q-fish-1',
    testId: 'fish-index',
    progress: 0.56,
    step: 5,
    totalSteps: 9,
    title: '公司一直没和你签劳动合同，但已经上班两个月了，你会怎么想？',
    caption: '完成这道题后即可生成你的权益常识结果',
    options: [
      { id: 'a', label: 'A.', text: '没事，先干着，合同以后再说。', emoji: '😶' },
      { id: 'b', label: 'B.', text: '先催公司补签，同时保留入职和工作记录。', emoji: '📝' },
      { id: 'c', label: 'C.', text: '口头答应了就行，不签也差不多。', emoji: '🤷' },
      { id: 'd', label: 'D.', text: '先问同事有没有同样情况，自己先不留证。', emoji: '👀' },
    ],
  },
  {
    id: 'q-worker-1',
    testId: 'worker-level',
    progress: 0.45,
    step: 4,
    totalSteps: 9,
    title: '领导口头说“你先主动离职，对大家都好看”，你第一反应更像哪一种？',
    caption: '这道题会判断你的风险敏感度和边界意识',
    options: [
      { id: 'a', label: 'A.', text: '先签了再说，别把关系搞僵。', emoji: '✍️' },
      { id: 'b', label: 'B.', text: '先问清楚原因和依据，再决定是否回应。', emoji: '🧭' },
      { id: 'c', label: 'C.', text: '先保留聊天或录音，再考虑下一步。', emoji: '📱' },
      { id: 'd', label: 'D.', text: '只听口头表述，不确认也不留记录。', emoji: '🙈' },
    ],
  },
  {
    id: 'q-risk-1',
    testId: 'risk-check',
    progress: 0.34,
    step: 3,
    totalSteps: 8,
    title: '下面哪件事最容易让打工人后面维权吃亏？',
    caption: '这道题会评估你最容易忽视的权益风险点',
    options: [
      { id: 'a', label: 'A.', text: '工资异常却不留工资条、流水和聊天记录。', emoji: '💸' },
      { id: 'b', label: 'B.', text: '发现合同不对先拍照留档。', emoji: '📄' },
      { id: 'c', label: 'C.', text: '加班通知发在群里时先截图保存。', emoji: '📸' },
      { id: 'd', label: 'D.', text: '被口头辞退时要求对方给出书面说明。', emoji: '📧' },
    ],
  },
  {
    id: 'q-salary-1',
    testId: 'salary-sim',
    progress: 0.67,
    step: 6,
    totalSteps: 9,
    title: '拿到 offer 后，下面哪一项最值得你确认清楚？',
    caption: '这道题会识别你的入职避坑意识',
    options: [
      { id: 'a', label: 'A.', text: '岗位、薪资结构、发薪时间和试用期规则。', emoji: '🧾' },
      { id: 'b', label: 'B.', text: '领导平时人怎么样。', emoji: '🙂' },
      { id: 'c', label: 'C.', text: '办公室零食和工位环境。', emoji: '🍪' },
      { id: 'd', label: 'D.', text: '是否方便通勤，其他先不看。', emoji: '🚌' },
    ],
  },
  {
    id: 'q-happiness-1',
    testId: 'happiness-index',
    progress: 0.61,
    step: 5,
    totalSteps: 8,
    title: '下面哪种状态最接近你最近的打工体验？',
    caption: '这道题会识别你的打工幸福指数和主要影响因素',
    options: [
      { id: 'a', label: 'A.', text: '事情不少，但节奏还算可控，下班后基本能切回生活。', emoji: '🌤️' },
      { id: 'b', label: 'B.', text: '偶尔烦，但同事和领导整体还算正常，能撑住。', emoji: '🙂' },
      { id: 'c', label: 'C.', text: '每天都很累，觉得自己只是机械完成任务。', emoji: '😮‍💨' },
      { id: 'd', label: 'D.', text: '经常想辞职，已经很难从工作里获得一点点成就感。', emoji: '🥲' },
    ],
  },
  {
    id: 'q-burnout-1',
    testId: 'burnout-check',
    progress: 0.52,
    step: 4,
    totalSteps: 8,
    title: '最近一想到工作消息、会议或待办，你更像下面哪一种反应？',
    caption: '这道题会判断你的倦怠信号是轻微、积累中，还是已经很明显',
    options: [
      { id: 'a', label: 'A.', text: '会烦一下，但基本还能快速进入处理状态。', emoji: '📌' },
      { id: 'b', label: 'B.', text: '会拖一会儿，先缓缓再处理。', emoji: '⏳' },
      { id: 'c', label: 'C.', text: '明显抗拒，经常想逃避或假装没看到。', emoji: '🙈' },
      { id: 'd', label: 'D.', text: '一想到就很累，甚至身体也开始抗拒。', emoji: '🫥' },
    ],
  },
] as const

const seedResults = [
  {
    id: 'fish-82',
    kind: 'fish',
    title: '权益常识在线',
    score: 82,
    shareTitle: '你的劳动权益常识及格吗',
    summary: '你对合同、工资、加班和离职问题有基础判断，不容易被明显话术带偏。',
    portrait: '你不是盲目硬刚型，而是更懂得先判断、先留证、再决定怎么处理。',
    metrics: [
      { label: '合同意识', value: 82 },
      { label: '留证意识', value: 76 },
      { label: '加班认知', value: 68 },
      { label: '辞退判断', value: 90 },
      { label: '求助意识', value: 85 },
    ],
    items: null,
  },
  {
    id: 'risk-62',
    kind: 'risk',
    title: '入职与离职风险偏高',
    score: 62,
    shareTitle: '你最容易踩到哪类劳动权益坑',
    summary: '你对明显风险有警觉，但在证据保留和处理顺序上还容易吃亏。',
    portrait: null,
    metrics: null,
    items: [
      { title: '未签合同风险', status: '较高', tone: 'danger' },
      { title: '被动离职风险', status: '中等', tone: 'warning' },
      { title: '加班取证风险', status: '中等', tone: 'warning' },
      { title: '基础常识水平', status: '良好', tone: 'safe' },
    ],
  },
  {
    id: 'fish-74',
    kind: 'fish',
    title: '幸福指数中上',
    score: 74,
    shareTitle: '你的打工幸福指数有多高',
    summary: '你现在的打工体验不算糟，说明环境、边界和成就感里至少有两项还撑得住你。',
    portrait: '你不是“天天想辞职”的状态，但也不是完全轻松。真正影响幸福感的，往往是节奏、边界和成长感能不能同时存在。',
    metrics: [
      { label: '工作边界', value: 78 },
      { label: '同事关系', value: 72 },
      { label: '成长感', value: 76 },
      { label: '通勤耐受', value: 68 },
      { label: '情绪恢复', value: 74 },
    ],
    items: null,
  },
  {
    id: 'risk-48',
    kind: 'risk',
    title: '倦怠信号已出现',
    score: 48,
    shareTitle: '你的职场倦怠信号有多明显',
    summary: '你现在不一定是彻底崩掉，但已经出现了持续性消耗、拖延和情绪抽离的苗头。',
    portrait: null,
    metrics: null,
    items: [
      { title: '情绪抽离倾向', status: '中等', tone: 'warning' },
      { title: '身体疲惫信号', status: '中等', tone: 'warning' },
      { title: '工作抗拒程度', status: '较高', tone: 'danger' },
      { title: '恢复空间', status: '仍可改善', tone: 'safe' },
    ],
  },
] as const

const seedDetails = [
  {
    resultId: 'risk-62',
    sortOrder: 1,
    title: '未签合同风险',
    level: '较高',
    description: '如果长期不签劳动合同，后续一旦出现工资或辞退争议，你会更被动。',
    suggestion: '建议：先保留考勤、工作群、工牌、工资流水等能证明劳动关系的材料。',
  },
  {
    resultId: 'risk-62',
    sortOrder: 2,
    title: '被动离职风险',
    level: '较高',
    description: '面对“你自己提离职吧”这类话术时，如果不先留证，后面很难还原真实情况。',
    suggestion: '建议：先确认对方表述并留档，不要急着签字，也不要只接受口头说法。',
  },
  {
    resultId: 'risk-62',
    sortOrder: 3,
    title: '加班取证风险',
    level: '中等',
    description: '很多人知道加班可能有问题，但并没有保存排班、通知、审批和时长记录。',
    suggestion: '建议：先把加班通知、工时记录和工资发放情况对应起来，避免只靠口头回忆。',
  },
  {
    resultId: 'risk-62',
    sortOrder: 4,
    title: '求助路径认知',
    level: '良好',
    description: '你已经知道遇到问题不能只靠忍，但还需要更系统地了解协商、投诉和仲裁顺序。',
    suggestion: '建议：优先记住一条原则，先判断问题，再留证据，最后再选处理路径。',
  },
  {
    resultId: 'fish-82',
    sortOrder: 1,
    title: '合同判断能力',
    level: '良好',
    description: '你知道劳动合同不只是形式，关键条款和入职留档都很重要。',
    suggestion: '建议：以后拿到合同优先看岗位、薪资、发薪日、试用期和解除条件。',
  },
  {
    resultId: 'fish-82',
    sortOrder: 2,
    title: '留证意识',
    level: '良好',
    description: '你已经知道遇到争议不要只靠记忆，聊天、截图、流水和工时都很关键。',
    suggestion: '建议：以后遇到工资异常、口头辞退或临时改口，第一反应先保留证据。',
  },
  {
    resultId: 'fish-82',
    sortOrder: 3,
    title: '处理顺序意识',
    level: '中等',
    description: '你知道问题不对，但还需要更清楚协商、投诉和仲裁分别适合什么情况。',
    suggestion: '建议：继续补“遇事怎么办”场景内容，把常见问题的第一步动作记住。',
  },
  {
    resultId: 'fish-74',
    sortOrder: 1,
    title: '边界感',
    level: '良好',
    description: '你还有基本边界，不会无限透支自己，这对维持打工幸福感很重要。',
    suggestion: '建议：继续把下班时间、回复节奏和临时任务边界说清楚，别让可控状态又慢慢失控。',
  },
  {
    resultId: 'fish-74',
    sortOrder: 2,
    title: '成就感来源',
    level: '中等',
    description: '你还能从工作里获得一点结果反馈，但这部分还不够稳定，容易受环境波动影响。',
    suggestion: '建议：优先把“我做成了什么”写下来，哪怕是小结果，也能帮你稳定幸福感。',
  },
  {
    resultId: 'fish-74',
    sortOrder: 3,
    title: '恢复能力',
    level: '良好',
    description: '你并没有完全被工作吞掉，说明还有一定的休息和情绪恢复空间。',
    suggestion: '建议：继续守住休息时间，别把所有疲惫都解释为“我再忍一下就好”。',
  },
  {
    resultId: 'risk-48',
    sortOrder: 1,
    title: '工作抗拒程度',
    level: '较高',
    description: '你已经不是单纯的累，而是会本能地回避工作消息、会议或任务。',
    suggestion: '建议：先区分是环境问题、边界问题还是阶段性过载，再决定是调整还是继续硬扛。',
  },
  {
    resultId: 'risk-48',
    sortOrder: 2,
    title: '情绪抽离',
    level: '中等',
    description: '如果你越来越难从工作里获得反馈和意义感，倦怠会逐渐从情绪蔓延到执行状态。',
    suggestion: '建议：先把最消耗你的 1 到 2 个场景写出来，优先处理最具体的诱因。',
  },
  {
    resultId: 'risk-48',
    sortOrder: 3,
    title: '恢复空间',
    level: '可改善',
    description: '目前还不是完全不可逆的状态，只要及时减压和调整，仍有机会把节奏拉回来。',
    suggestion: '建议：最近先减少不必要内耗，把体感恢复放到和任务完成同样重要的位置。',
  },
] as const

const seedArticles = [
  {
    id: 'guide-1',
    category: '合同与入职',
    title: '公司一直不签劳动合同怎么办',
    summary: '先判断风险，再整理能证明劳动关系的材料，别只等口头承诺。',
    readMinutes: 4,
    featuredHome: 1,
    sortOrder: 1,
    conclusion: '已经实际用工却一直不签合同，风险在于一旦发生工资、辞退或社保争议，你会更被动，但并不代表无法维权。',
    riskTip: '不要只等公司口头说“之后补签”，越晚整理证据，越容易丢失劳动关系证明材料。',
    actions: ['先确认实际入职时间和岗位安排', '立即整理考勤、聊天、工牌、工资流水等材料', '保留催促补签合同的聊天或邮件记录'],
    evidences: ['工牌、工服、工位照片', '工作群记录和任务截图', '考勤打卡记录', '工资流水或转账记录'],
    steps: ['先固定已经实际用工的证据', '再整理与公司关于合同的沟通记录', '最后结合具体情况看是继续沟通还是进入下一步处理'],
    mistakes: ['以为没签合同就没有劳动关系', '只靠口头催促，不留聊天记录', '离职后才想起来找证据'],
    relatedIds: ['guide-5', 'guide-6'],
    updatedAt: '2026-05-14',
  },
  {
    id: 'guide-2',
    category: '工资与加班',
    title: '拖欠工资怎么办，先保留哪些证据',
    summary: '工资条、流水、聊天、考勤和排班记录分别能起什么作用，这篇一次讲清。',
    readMinutes: 5,
    featuredHome: 1,
    sortOrder: 2,
    conclusion: '拖欠工资时最关键的不是先情绪化争论，而是先把金额、周期和证据固定下来。',
    riskTip: '很多人只会口头催工资，却没有保存工资条、银行流水和催要记录，后续会很吃亏。',
    actions: ['先列清楚被拖欠的月份和金额', '把工资条、流水、考勤和聊天统一整理', '继续沟通时尽量留书面记录'],
    evidences: ['工资条或工资明细截图', '银行流水和转账记录', '考勤记录、排班表', '催要工资的聊天记录'],
    steps: ['先固定工资发放异常事实', '再补齐金额和周期对应关系', '最后决定继续协商还是进入投诉处理路径'],
    mistakes: ['只说“没发工资”却讲不清具体金额', '删除聊天记录', '只信口头承诺不继续留证'],
    relatedIds: ['guide-4', 'guide-6'],
    updatedAt: '2026-05-14',
  },
  {
    id: 'guide-3',
    category: '离职与辞退',
    title: '被突然辞退怎么办，第一步先别急着签字',
    summary: '先确认辞退原因和表达方式，再判断是否需要留证和继续沟通。',
    readMinutes: 6,
    featuredHome: 1,
    sortOrder: 3,
    conclusion: '被突然辞退时，第一反应不是马上签字，而是先搞清楚是谁提出解除、理由是什么、有没有书面材料。',
    riskTip: '如果你在高压下直接签了“自愿离职”或空白文件，后面会非常被动。',
    actions: ['先确认辞退原因、时间点和表达方式', '保留通知截图、聊天、录音或会议纪要', '不要在没看清内容前仓促签字'],
    evidences: ['辞退通知或聊天截图', '录音或会议纪要', '劳动合同和工资流水', '考勤、工作任务记录'],
    steps: ['先固定辞退发生的事实', '再分清是辞退、协商解除还是诱导离职', '最后根据具体情况决定后续处理顺序'],
    mistakes: ['把协商解除和主动离职混为一谈', '只听口头表达不留证', '为尽快离开先签字后再后悔'],
    relatedIds: ['guide-5', 'guide-1'],
    updatedAt: '2026-05-14',
  },
  {
    id: 'guide-4',
    category: '工资与加班',
    title: '加班不给钱怎么办，不是只有打卡才算证据',
    summary: '加班通知、工作记录、审批信息和工资发放情况都可能成为关键材料。',
    readMinutes: 3,
    featuredHome: 0,
    sortOrder: 4,
    conclusion: '加班争议里，证据不只是一张考勤表，任务通知、工作痕迹和工资发放情况同样重要。',
    riskTip: '如果只会说“我每天都很晚走”，但没有任何留痕，后续很难准确还原加班事实。',
    actions: ['保留加班通知、任务来源和工作完成时间', '把考勤、排班、聊天和工资条对应起来', '优先整理高频、长期加班场景'],
    evidences: ['加班通知或任务聊天', '考勤打卡或定位记录', '工作提交时间和文件修改记录', '工资条与发薪记录'],
    steps: ['先收集加班发生的痕迹', '再整理工时和工资发放对应关系', '最后判断是短期异常还是长期争议'],
    mistakes: ['只保存考勤，不保存任务通知', '只靠记忆回忆加班时长', '工资异常后不对照发薪明细'],
    relatedIds: ['guide-2', 'guide-5'],
    updatedAt: '2026-05-14',
  },
  {
    id: 'guide-5',
    category: '离职与辞退',
    title: '公司逼你主动离职怎么办',
    summary: '别把“协商”“优化”“主动提离职”混为一谈，先分清是谁在提出解除。',
    readMinutes: 4,
    featuredHome: 0,
    sortOrder: 5,
    conclusion: '如果是公司通过施压、诱导或制造条件让你自己提离职，处理逻辑和普通自愿离职并不一样。',
    riskTip: '一旦你自己写了离职申请，很多关键事实都会被模糊掉，所以更要先分清对方真实意思。',
    actions: ['先确认对方是否明确要求你离开', '保留对方表述和相关沟通记录', '不要急着写离职申请或签不明文件'],
    evidences: ['聊天记录、会议纪要、录音', '绩效、调岗、考核相关通知', '劳动合同和工资流水', '工作安排变化记录'],
    steps: ['先判断是不是逼迫式离职', '再固定施压过程和表达方式', '最后结合具体情况决定后续处理顺序'],
    mistakes: ['把“你自己提一下吧”当成正常流程', '先写离职申请再回头补证据', '没有记录调岗降薪等前置过程'],
    relatedIds: ['guide-3', 'guide-1'],
    updatedAt: '2026-05-14',
  },
  {
    id: 'guide-6',
    category: '社保与福利',
    title: '社保没交、少交怎么办',
    summary: '先核对缴纳情况，再看补缴情形和可能的处理路径。',
    readMinutes: 5,
    featuredHome: 0,
    sortOrder: 6,
    conclusion: '发现社保没交或少交时，先别只问一句“为什么没交”，要先核对实际缴纳情况和持续时间。',
    riskTip: '如果只靠对方口头解释，不保存查询结果和聊天记录，后面会很难还原问题持续了多久。',
    actions: ['先核对实际缴纳月份和基数', '保存社保查询截图和沟通记录', '结合劳动关系证据一起整理'],
    evidences: ['社保查询截图', '工资条和工资流水', '劳动合同或入职记录', '与公司沟通的聊天或邮件'],
    steps: ['先确认问题是否真实存在', '再明确未交或少交的时间范围', '最后决定继续沟通还是进入下一步处理'],
    mistakes: ['只听公司说“系统问题”就不再跟进', '不保存社保查询记录', '不知道要把社保问题和劳动关系证据一起整理'],
    relatedIds: ['guide-1', 'guide-2'],
    updatedAt: '2026-05-14',
  },
] as const

const seedTools = [
  {
    id: 'tool-1',
    title: '未签合同留证清单',
    description: '整理工牌、考勤、聊天记录、工资流水和工作截图，证明劳动关系。',
    action: '导出清单',
    featuredHome: 1,
    sortOrder: 1,
  },
  {
    id: 'tool-2',
    title: '被辞退应对清单',
    description: '确认辞退原因、表达方式、时间点和书面材料，避免仓促签字。',
    action: '立即查看',
    featuredHome: 1,
    sortOrder: 2,
  },
  {
    id: 'tool-3',
    title: '拖欠工资证据清单',
    description: '工资条、银行流水、考勤、排班和催要聊天记录要如何一起保存。',
    action: '查看清单',
    featuredHome: 0,
    sortOrder: 3,
  },
  {
    id: 'tool-4',
    title: '加班取证提醒卡',
    description: '把加班通知、任务来源、完成时间和工资发放情况对应整理。',
    action: '立即查看',
    featuredHome: 0,
    sortOrder: 4,
  },
  {
    id: 'tool-5',
    title: '入职避坑核对单',
    description: '用一张清单核对 offer、合同、试用期、薪资结构和社保约定。',
    action: '开始核对',
    featuredHome: 0,
    sortOrder: 5,
  },
] as const

const seedRankings = [
  { id: 'r-1', name: '摸鱼研究员', score: 1380, badge: '摸鱼宗师', sortOrder: 1 },
  { id: 'r-2', name: 'PPT 整理师', score: 1320, badge: '复盘达人', sortOrder: 2 },
  { id: 'r-3', name: '日报终结者', score: 1288, badge: '效率怪', sortOrder: 3 },
] as const

const seedPosts = [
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

const seedDailyCheckins = [
  {
    checkinDate: '2026-05-07',
    moodState: 'steady',
    busyLevel: 'normal',
    avoidTopic: 'meeting',
    moyuAction: 'pretend-busy',
    score: 72,
    tag: '表演型忙碌',
    summary: '今天整体能稳住节奏，但一遇到会就容易精神掉线，适合把输出做成看起来很完整的样子。',
    suggestion: '建议先完成一件最容易被追问的任务，再给自己留 20 分钟安静处理碎事。',
    recommendedTestId: 'worker-level',
    recommendedArticleId: 'guide-6',
    awardedPoints: 20,
  },
  {
    checkinDate: '2026-05-08',
    moodState: 'drained',
    busyLevel: 'overloaded',
    avoidTopic: 'leader',
    moyuAction: 'staring',
    score: 88,
    tag: '高压潜水型',
    summary: '今天更像在高压里低调潜行，外表稳定，内心已经想把消息提醒都关掉。',
    suggestion: '建议减少新承诺，只做收尾和同步，重点留下沟通记录避免晚些时候再返工。',
    recommendedTestId: 'risk-check',
    recommendedArticleId: 'guide-5',
    awardedPoints: 20,
  },
  {
    checkinDate: '2026-05-09',
    moodState: 'slacking',
    busyLevel: 'chill',
    avoidTopic: 'document',
    moyuAction: 'scrolling',
    score: 81,
    tag: '佛系续命型',
    summary: '今天更适合低消耗工作和安静续命，不适合硬开复杂任务。',
    suggestion: '建议先做 1 个低难度动作找回启动感，再安排一个可以快速完成的小输出。',
    recommendedTestId: 'fish-index',
    recommendedArticleId: 'guide-4',
    awardedPoints: 20,
  },
  {
    checkinDate: '2026-05-10',
    moodState: 'energetic',
    busyLevel: 'busy',
    avoidTopic: 'report',
    moyuAction: 'fake-learning',
    score: 64,
    tag: '认真摸鱼型',
    summary: '你今天其实状态不错，只是对正式汇报有点抗拒，更愿意把时间花在能增长能力的事情上。',
    suggestion: '建议把汇报先写结论，再补 3 条数据，不要因为想一次做到完美而拖延。',
    recommendedTestId: 'salary-sim',
    recommendedArticleId: 'guide-3',
    awardedPoints: 20,
  },
  {
    checkinDate: '2026-05-11',
    moodState: 'steady',
    busyLevel: 'normal',
    avoidTopic: 'communication',
    moyuAction: 'no-slack',
    score: 49,
    tag: '稳定输出型',
    summary: '今天是偏正常打工的一天，摸鱼值不高，但对沟通消耗会有明显厌烦。',
    suggestion: '建议提前把沟通要点写出来，减少来回解释的次数，把精力留给真正的执行。',
    recommendedTestId: 'worker-level',
    recommendedArticleId: 'guide-5',
    awardedPoints: 20,
  },
  {
    checkinDate: '2026-05-12',
    moodState: 'slacking',
    busyLevel: 'normal',
    avoidTopic: 'meeting',
    moyuAction: 'pretend-busy',
    score: 77,
    tag: '低调摸鱼型',
    summary: '今天的你更适合看起来在线、实际上控制节奏，低调保住自己的续航。',
    suggestion: '建议上午先搞定一个能交差的动作，下午留时间给自己做复盘或整理模板。',
    recommendedTestId: 'fish-index',
    recommendedArticleId: 'guide-6',
    awardedPoints: 20,
  },
] as const

const insertHome = db.prepare(`
  INSERT OR IGNORE INTO home_content (
    id,
    today_task_title,
    today_task_description,
    today_tip_title,
    today_tip_description,
    hero_score,
    hero_title,
    hero_summary,
    hero_emoji,
    hero_link
  ) VALUES (1, ?, ?, ?, ?, ?, ?, ?, ?, ?)
`)

insertHome.run(
  '今日任务',
  '用 10 分钟整理明天汇报的 3 个要点，完成后可得 20 积分。',
  '今日技巧',
  '汇报先说结论，再补数据和风险，能让领导更快抓重点。',
  82,
  '摸鱼达人',
  '超过 80% 的打工人，懂节奏、会藏锋、还能把事情做完。',
  '🦥',
  '/tests/fish-index',
)

const insertQuickAction = db.prepare(`
  INSERT INTO quick_actions (id, title, subtitle, icon_key, link, accent, sort_order)
  VALUES (?, ?, ?, ?, ?, ?, ?)
  ON CONFLICT(id) DO UPDATE SET
    title = excluded.title,
    subtitle = excluded.subtitle,
    icon_key = excluded.icon_key,
    link = excluded.link,
    accent = excluded.accent,
    sort_order = excluded.sort_order
`)

for (const item of seedQuickActions) {
  insertQuickAction.run(item.id, item.title, item.subtitle, item.iconKey, item.link, item.accent, item.sortOrder)
}

const insertTest = db.prepare(`
  INSERT INTO tests (id, title, subtitle, participants, emoji, link, result_id, result_kind)
  VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  ON CONFLICT(id) DO UPDATE SET
    title = excluded.title,
    subtitle = excluded.subtitle,
    participants = MAX(tests.participants, excluded.participants),
    emoji = excluded.emoji,
    link = excluded.link,
    result_id = excluded.result_id,
    result_kind = excluded.result_kind
`)

for (const item of seedTests) {
  insertTest.run(item.id, item.title, item.subtitle, item.participants, item.emoji, item.link, item.resultId, item.resultKind)
}

const insertQuestion = db.prepare(`
  INSERT INTO questions (id, test_id, progress, step, total_steps, title, caption, options_json)
  VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  ON CONFLICT(id) DO UPDATE SET
    test_id = excluded.test_id,
    progress = excluded.progress,
    step = excluded.step,
    total_steps = excluded.total_steps,
    title = excluded.title,
    caption = excluded.caption,
    options_json = excluded.options_json
`)

for (const item of seedQuestions) {
  insertQuestion.run(
    item.id,
    item.testId,
    item.progress,
    item.step,
    item.totalSteps,
    item.title,
    item.caption,
    JSON.stringify(item.options),
  )
}

const insertResult = db.prepare(`
  INSERT INTO results (id, kind, title, score, share_title, summary, portrait, metrics_json, items_json)
  VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  ON CONFLICT(id) DO UPDATE SET
    kind = excluded.kind,
    title = excluded.title,
    score = excluded.score,
    share_title = excluded.share_title,
    summary = excluded.summary,
    portrait = excluded.portrait,
    metrics_json = excluded.metrics_json,
    items_json = excluded.items_json
`)

for (const item of seedResults) {
  insertResult.run(
    item.id,
    item.kind,
    item.title,
    item.score,
    item.shareTitle,
    item.summary,
    item.portrait,
    item.metrics ? JSON.stringify(item.metrics) : null,
    item.items ? JSON.stringify(item.items) : null,
  )
}

db.prepare(`DELETE FROM result_details WHERE result_id IN ('risk-62', 'fish-82', 'fish-74', 'risk-48')`).run()

const insertDetail = db.prepare(`
  INSERT INTO result_details (result_id, sort_order, title, level, description, suggestion)
  VALUES (?, ?, ?, ?, ?, ?)
`)

for (const item of seedDetails) {
  insertDetail.run(item.resultId, item.sortOrder, item.title, item.level, item.description, item.suggestion)
}

db.prepare(`
  INSERT INTO badges (id, level, title, score, description, reward_points, skills_json)
  VALUES (?, ?, ?, ?, ?, ?, ?)
  ON CONFLICT(id) DO UPDATE SET
    level = excluded.level,
    title = excluded.title,
    score = excluded.score,
    description = excluded.description,
    reward_points = excluded.reward_points,
    skills_json = excluded.skills_json
`).run(
  'ace-worker',
  'S+',
  '王牌打工人',
  93,
  '你能在效率、协作与成长之间找到平衡，是团队里非常稳的核心输出。',
  320,
  JSON.stringify(['执行力强', '抗压在线', '学习力高', '边界感稳']),
)

const insertArticle = db.prepare(`
  INSERT INTO knowledge_articles (
    id, category, title, summary, read_minutes, featured_home, sort_order,
    conclusion, risk_tip, actions_json, evidences_json, steps_json, mistakes_json, related_ids_json, updated_at
  )
  VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  ON CONFLICT(id) DO UPDATE SET
    category = excluded.category,
    title = excluded.title,
    summary = excluded.summary,
    read_minutes = excluded.read_minutes,
    featured_home = excluded.featured_home,
    sort_order = excluded.sort_order,
    conclusion = excluded.conclusion,
    risk_tip = excluded.risk_tip,
    actions_json = excluded.actions_json,
    evidences_json = excluded.evidences_json,
    steps_json = excluded.steps_json,
    mistakes_json = excluded.mistakes_json,
    related_ids_json = excluded.related_ids_json,
    updated_at = excluded.updated_at
`)

for (const item of seedArticles) {
  insertArticle.run(
    item.id,
    item.category,
    item.title,
    item.summary,
    item.readMinutes,
    item.featuredHome,
    item.sortOrder,
    item.conclusion,
    item.riskTip,
    JSON.stringify(item.actions),
    JSON.stringify(item.evidences),
    JSON.stringify(item.steps),
    JSON.stringify(item.mistakes),
    JSON.stringify(item.relatedIds),
    item.updatedAt,
  )
}

const insertTool = db.prepare(`
  INSERT INTO tool_templates (id, title, description, action, featured_home, sort_order)
  VALUES (?, ?, ?, ?, ?, ?)
  ON CONFLICT(id) DO UPDATE SET
    title = excluded.title,
    description = excluded.description,
    action = excluded.action,
    featured_home = excluded.featured_home,
    sort_order = excluded.sort_order
`)

for (const item of seedTools) {
  insertTool.run(item.id, item.title, item.description, item.action, item.featuredHome, item.sortOrder)
}

const insertRanking = db.prepare(`
  INSERT INTO rankings (id, name, score, badge, sort_order)
  VALUES (?, ?, ?, ?, ?)
  ON CONFLICT(id) DO UPDATE SET
    name = excluded.name,
    score = excluded.score,
    badge = excluded.badge,
    sort_order = excluded.sort_order
`)

for (const item of seedRankings) {
  insertRanking.run(item.id, item.name, item.score, item.badge, item.sortOrder)
}

const insertPost = db.prepare(`
  INSERT OR IGNORE INTO community_posts (id, author, title, content, likes, comments, favorites, topic, cover)
  VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
`)

for (const item of seedPosts) {
  insertPost.run(item.id, item.author, item.title, item.content, item.likes, item.comments, item.favorites, item.topic, item.cover)
}

const insertDailyCheckin = db.prepare(`
  INSERT INTO daily_checkins (
    checkin_date,
    mood_state,
    busy_level,
    avoid_topic,
    moyu_action,
    score,
    tag,
    summary,
    suggestion,
    recommended_test_id,
    recommended_article_id,
    awarded_points
  ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  ON CONFLICT(checkin_date) DO UPDATE SET
    mood_state = excluded.mood_state,
    busy_level = excluded.busy_level,
    avoid_topic = excluded.avoid_topic,
    moyu_action = excluded.moyu_action,
    score = excluded.score,
    tag = excluded.tag,
    summary = excluded.summary,
    suggestion = excluded.suggestion,
    recommended_test_id = excluded.recommended_test_id,
    recommended_article_id = excluded.recommended_article_id,
    awarded_points = excluded.awarded_points
`)

for (const item of seedDailyCheckins) {
  insertDailyCheckin.run(
    item.checkinDate,
    item.moodState,
    item.busyLevel,
    item.avoidTopic,
    item.moyuAction,
    item.score,
    item.tag,
    item.summary,
    item.suggestion,
    item.recommendedTestId,
    item.recommendedArticleId,
    item.awardedPoints,
  )
}

db.prepare(`
  INSERT OR IGNORE INTO profile (id, name, member_id, points, streak_days, badges, reports, favorites, notifications)
  VALUES (1, ?, ?, ?, ?, ?, ?, ?, ?)
`).run('职场小海豹', 'ID 12345678', 1280, 9, 6, 12, 18, 3)
