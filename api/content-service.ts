import './db.js'
import { db } from './db.js'
import type {
  BadgeInfo,
  CheckinCalendarData,
  CheckinAvoidTopic,
  CheckinBusyLevel,
  CheckinMoodState,
  CheckinMoyuAction,
  CheckinOverview,
  CheckinRecord,
  CommunityPost,
  CreateCommunityPostInput,
  DetailSection,
  FishMetric,
  FishResultData,
  HomePageData,
  KnowledgeArticle,
  KnowledgeArticleDetail,
  LikePostResponse,
  ProfileData,
  QuickAction,
  RankingUser,
  ResultData,
  ResultDetailData,
  RiskItem,
  RiskResultData,
  SubmitCheckinInput,
  SubmitCheckinResponse,
  TestCard,
  TestQuestion,
  TestSubmitResponse,
  ToolTemplate,
  ToolsCheckInResponse,
} from '../shared/types.js'

type HomeRow = {
  today_task_title: string
  today_task_description: string
  today_tip_title: string
  today_tip_description: string
  hero_score: number
  hero_title: string
  hero_summary: string
  hero_emoji: string
  hero_link: string
}

type TestRow = {
  id: string
  title: string
  subtitle: string
  participants: number
  emoji: string
  link: string
  result_id: string
  result_kind: 'fish' | 'risk'
}

type QuestionRow = {
  id: string
  progress: number
  step: number
  total_steps: number
  title: string
  caption: string
  options_json: string
}

type ResultRow = {
  id: string
  kind: 'fish' | 'risk'
  title: string
  score: number
  share_title: string
  summary: string
  portrait: string | null
  metrics_json: string | null
  items_json: string | null
}

type DetailRow = {
  title: string
  level: string
  description: string
  suggestion: string
}

type BadgeRow = {
  id: string
  level: string
  title: string
  score: number
  description: string
  reward_points: number
  skills_json: string
}

type ArticleRow = {
  id: string
  category: string
  title: string
  summary: string
  read_minutes: number
  conclusion: string
  risk_tip: string
  actions_json: string
  evidences_json: string
  steps_json: string
  mistakes_json: string
  related_ids_json: string
  updated_at: string
}

type ToolRow = {
  id: string
  title: string
  description: string
  action: string
}

type RankingRow = {
  id: string
  name: string
  score: number
  badge: string
}

type CommunityPostRow = {
  id: string
  author: string
  title: string
  content: string
  likes: number
  comments: number
  favorites: number
  topic: string
  cover: string
  created_at: string
}

type ProfileRow = {
  name: string
  member_id: string
  points: number
  streak_days: number
  badges: number
  reports: number
  favorites: number
  notifications: number
}

type CheckinRow = {
  checkin_date: string
  mood_state: CheckinMoodState
  busy_level: CheckinBusyLevel
  avoid_topic: CheckinAvoidTopic
  moyu_action: CheckinMoyuAction
  score: number
  tag: string
  summary: string
  suggestion: string
  recommended_test_id: string
  recommended_article_id: string
  awarded_points: number
}

function parseJson<T>(value: string | null | undefined, fallback: T): T {
  if (!value) {
    return fallback
  }

  return JSON.parse(value) as T
}

function mapArticle(row: ArticleRow): KnowledgeArticle {
  return {
    id: row.id,
    category: row.category,
    title: row.title,
    summary: row.summary,
    readMinutes: row.read_minutes,
  }
}

function mapArticleDetail(row: ArticleRow): KnowledgeArticleDetail {
  return {
    ...mapArticle(row),
    conclusion: row.conclusion,
    riskTip: row.risk_tip,
    actions: parseJson(row.actions_json, []),
    evidences: parseJson(row.evidences_json, []),
    steps: parseJson(row.steps_json, []),
    mistakes: parseJson(row.mistakes_json, []),
    relatedArticleIds: parseJson(row.related_ids_json, []),
    updatedAt: row.updated_at,
  }
}

function mapTool(row: ToolRow): ToolTemplate {
  return {
    id: row.id,
    title: row.title,
    description: row.description,
    action: row.action,
  }
}

function mapCommunityPost(row: CommunityPostRow): CommunityPost {
  return {
    id: row.id,
    author: row.author,
    title: row.title,
    content: row.content,
    likes: row.likes,
    comments: row.comments,
    favorites: row.favorites,
    topic: row.topic,
    cover: row.cover,
    createdAt: row.created_at,
  }
}

function mapCheckin(row: CheckinRow): CheckinRecord {
  return {
    date: row.checkin_date,
    score: row.score,
    tag: row.tag,
    summary: row.summary,
    suggestion: row.suggestion,
    moodState: row.mood_state,
    busyLevel: row.busy_level,
    avoidTopic: row.avoid_topic,
    moyuAction: row.moyu_action,
    recommendedTestId: row.recommended_test_id,
    recommendedArticleId: row.recommended_article_id,
  }
}

function getTodayDate() {
  return new Date().toISOString().slice(0, 10)
}

function scoreByInput(input: SubmitCheckinInput) {
  const moodScore: Record<CheckinMoodState, number> = {
    energetic: 42,
    steady: 58,
    slacking: 74,
    drained: 88,
  }
  const busyScore: Record<CheckinBusyLevel, number> = {
    chill: 20,
    normal: 12,
    busy: 4,
    overloaded: 10,
  }
  const actionScore: Record<CheckinMoyuAction, number> = {
    scrolling: 12,
    staring: 10,
    'pretend-busy': 8,
    'fake-learning': 5,
    'no-slack': -8,
  }

  return Math.max(12, Math.min(96, moodScore[input.moodState] + busyScore[input.busyLevel] + actionScore[input.moyuAction]))
}

function tagByScore(score: number) {
  if (score >= 85) return '高压潜水型'
  if (score >= 74) return '佛系续命型'
  if (score >= 62) return '低调摸鱼型'
  if (score >= 50) return '表演型忙碌'
  return '稳定输出型'
}

function summaryByInput(input: SubmitCheckinInput, score: number) {
  const moodLabel: Record<CheckinMoodState, string> = {
    energetic: '状态还在线',
    steady: '整体节奏比较稳',
    slacking: '已经明显想摸一会儿',
    drained: '精神电量已经偏低',
  }
  const busyLabel: Record<CheckinBusyLevel, string> = {
    chill: '事情不算多',
    normal: '任务量正常',
    busy: '手头事情有点挤',
    overloaded: '今天负荷偏高',
  }

  return `今天你属于${tagByScore(score)}，${moodLabel[input.moodState]}，${busyLabel[input.busyLevel]}，最想逃开的还是${topicLabel[input.avoidTopic]}。`
}

const topicLabel: Record<CheckinAvoidTopic, string> = {
  meeting: '开会',
  report: '汇报',
  communication: '沟通',
  document: '文档/PPT',
  leader: '领导消息',
}

function suggestionByInput(input: SubmitCheckinInput, score: number) {
  if (score >= 80) {
    return '今天建议少开新坑，优先收尾和留痕，把高风险沟通改成文字确认。'
  }

  if (input.avoidTopic === 'report') {
    return '今天建议先把结论写出来，再补 3 条数据，不要因为抗拒汇报而拖慢整个节奏。'
  }

  if (input.avoidTopic === 'communication') {
    return '今天建议把沟通要点提前列出来，减少来回解释，把精力留给真正的执行。'
  }

  return '今天建议先做一件最烦但最容易交差的事，再给自己留 20 分钟可控摸鱼时间。'
}

function recommendedTestIdByInput(input: SubmitCheckinInput, score: number) {
  if (score >= 80) return 'risk-check'
  if (input.moyuAction === 'fake-learning') return 'salary-sim'
  if (input.busyLevel === 'busy' || input.busyLevel === 'overloaded') return 'worker-level'
  return 'fish-index'
}

function recommendedArticleIdByInput(input: SubmitCheckinInput) {
  if (input.avoidTopic === 'meeting' || input.avoidTopic === 'communication') return 'guide-5'
  if (input.avoidTopic === 'report' || input.avoidTopic === 'document') return 'guide-3'
  if (input.busyLevel === 'overloaded') return 'guide-6'
  return 'guide-4'
}

export function getHomePageData(): HomePageData {
  const home = db.prepare(`
    SELECT today_task_title, today_task_description, today_tip_title, today_tip_description, hero_score, hero_title, hero_summary, hero_emoji, hero_link
    FROM home_content
    WHERE id = 1
  `).get() as HomeRow | undefined

  if (!home) {
    throw new Error('首页数据不存在')
  }

  const quickActions = (db.prepare(`
    SELECT id AS key, title, subtitle, icon_key AS iconKey, link, accent
    FROM quick_actions
    ORDER BY sort_order ASC
  `).all() as QuickAction[]).map((item) =>
    item.key === 'checkin'
      ? {
          ...item,
          title: '摸鱼打卡',
          subtitle: '今日状态',
        }
      : item.key === 'tools'
      ? {
          ...item,
          title: '打工指南',
          subtitle: '路线与模板',
        }
      : item,
  )

  return {
    todayTask: {
      title: home.today_task_title,
      description: home.today_task_description,
    },
    todayTip: {
      title: home.today_tip_title,
      description: home.today_tip_description,
    },
    heroResult: {
      score: home.hero_score,
      title: home.hero_title,
      summary: home.hero_summary,
      emoji: home.hero_emoji,
      link: home.hero_link,
    },
    quickActions,
    featuredArticles: getKnowledgeArticles(2),
    featuredTools: getToolTemplates(2),
  }
}

export function getCheckinOverview(): CheckinOverview {
  const today = getTodayDate()
  const profile = getProfile()
  const latestRow = db.prepare(`
    SELECT checkin_date, mood_state, busy_level, avoid_topic, moyu_action, score, tag, summary, suggestion, recommended_test_id, recommended_article_id, awarded_points
    FROM daily_checkins
    ORDER BY checkin_date DESC
    LIMIT 1
  `).get() as CheckinRow | undefined

  const todayRow = db.prepare(`
    SELECT checkin_date, mood_state, busy_level, avoid_topic, moyu_action, score, tag, summary, suggestion, recommended_test_id, recommended_article_id, awarded_points
    FROM daily_checkins
    WHERE checkin_date = ?
  `).get(today) as CheckinRow | undefined

  const historyRows = db.prepare(`
    SELECT checkin_date, mood_state, busy_level, avoid_topic, moyu_action, score, tag, summary, suggestion, recommended_test_id, recommended_article_id, awarded_points
    FROM daily_checkins
    ORDER BY checkin_date DESC
    LIMIT 7
  `).all() as CheckinRow[]

  const stats = db.prepare(`
    SELECT COALESCE(ROUND(AVG(score)), 0) AS weekly_average
    FROM (
      SELECT score
      FROM daily_checkins
      ORDER BY checkin_date DESC
      LIMIT 7
    )
  `).get() as { total: number; weekly_average: number }

  const latestRecord = latestRow ? mapCheckin(latestRow) : null
  const todayRecord = todayRow ? mapCheckin(todayRow) : latestRecord

  return {
    checkedInToday: Boolean(todayRow),
    currentStreak: profile.streakDays,
    totalCheckins: (db.prepare('SELECT COUNT(*) AS count FROM daily_checkins').get() as { count: number }).count,
    weeklyAverageScore: Number(stats.weekly_average ?? 0),
    todayStatusTitle: todayRecord ? todayRecord.tag : '今天还没打卡',
    todayStatusSubtitle: todayRecord ? todayRecord.summary : '花 10 秒记录一下今天的打工状态和摸鱼倾向。',
    rewardProgressText: `连续打卡 ${profile.streakDays} 天，再坚持 ${Math.max(1, 7 - (profile.streakDays % 7 || 7))} 天可解锁新徽章`,
    recommendedTestId: todayRecord?.recommendedTestId ?? 'fish-index',
    recommendedArticleId: todayRecord?.recommendedArticleId ?? 'guide-4',
    latestRecord: todayRecord,
    history: historyRows.reverse().map((item) => ({
      date: item.checkin_date.slice(5),
      score: item.score,
      tag: item.tag,
    })),
  }
}

export function getCheckinCalendar(): CheckinCalendarData {
  const rows = db.prepare(`
    SELECT checkin_date, mood_state, busy_level, avoid_topic, moyu_action, score, tag, summary, suggestion, recommended_test_id, recommended_article_id, awarded_points
    FROM daily_checkins
    ORDER BY checkin_date DESC
    LIMIT 30
  `).all() as CheckinRow[]

  const tagCounter = new Map<string, number>()

  for (const row of rows) {
    tagCounter.set(row.tag, (tagCounter.get(row.tag) ?? 0) + 1)
  }

  const strongestTag =
    [...tagCounter.entries()].sort((left, right) => right[1] - left[1])[0]?.[0] ??
    '今天还没打卡'

  const averageScore =
    rows.length > 0 ? Math.round(rows.reduce((sum, row) => sum + row.score, 0) / rows.length) : 0

  return {
    totalDays: rows.length,
    averageScore,
    strongestTag,
    entries: rows.map(mapCheckin),
  }
}

export function submitCheckin(input: SubmitCheckinInput): SubmitCheckinResponse {
  const today = getTodayDate()
  const existed = db.prepare('SELECT 1 FROM daily_checkins WHERE checkin_date = ?').get(today) as { 1: number } | undefined

  if (existed) {
    throw new Error('今天已经完成摸鱼打卡了')
  }

  const score = scoreByInput(input)
  const tag = tagByScore(score)
  const summary = summaryByInput(input, score)
  const suggestion = suggestionByInput(input, score)
  const recommendedTestId = recommendedTestIdByInput(input, score)
  const recommendedArticleId = recommendedArticleIdByInput(input)
  const awardedPoints = 20

  db.prepare(`
    INSERT INTO daily_checkins (
      checkin_date, mood_state, busy_level, avoid_topic, moyu_action, score, tag, summary, suggestion, recommended_test_id, recommended_article_id, awarded_points
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run(
    today,
    input.moodState,
    input.busyLevel,
    input.avoidTopic,
    input.moyuAction,
    score,
    tag,
    summary,
    suggestion,
    recommendedTestId,
    recommendedArticleId,
    awardedPoints,
  )

  db.prepare('UPDATE profile SET points = points + ?, streak_days = streak_days + 1 WHERE id = 1').run(awardedPoints)

  const profile = getProfile()
  const row = db.prepare(`
    SELECT checkin_date, mood_state, busy_level, avoid_topic, moyu_action, score, tag, summary, suggestion, recommended_test_id, recommended_article_id, awarded_points
    FROM daily_checkins
    WHERE checkin_date = ?
  `).get(today) as CheckinRow

  return {
    points: profile.points,
    streakDays: profile.streakDays,
    record: mapCheckin(row),
  }
}

export function getTests(): TestCard[] {
  const rows = db.prepare(`
    SELECT id, title, subtitle, participants, emoji, link
    FROM tests
    ORDER BY participants DESC
  `).all() as TestRow[]

  return rows.map((row) => ({
    id: row.id,
    title: row.title,
    subtitle: row.subtitle,
    participants: row.participants,
    emoji: row.emoji,
    link: row.link,
  }))
}

export function getTestQuestion(testId: string): TestQuestion | null {
  const row = db.prepare(`
    SELECT id, progress, step, total_steps, title, caption, options_json
    FROM questions
    WHERE test_id = ?
    ORDER BY step ASC
    LIMIT 1
  `).get(testId) as QuestionRow | undefined

  if (!row) {
    return null
  }

  return {
    id: row.id,
    progress: row.progress,
    step: row.step,
    totalSteps: row.total_steps,
    title: row.title,
    caption: row.caption,
    options: parseJson(row.options_json, []),
  }
}

export function submitTest(testId: string, answers: Record<string, string>): TestSubmitResponse | null {
  const row = db.prepare(`
    SELECT id, result_id, result_kind
    FROM tests
    WHERE id = ?
  `).get(testId) as TestRow | undefined

  if (!row) {
    return null
  }

  db.prepare('UPDATE tests SET participants = participants + 1 WHERE id = ?').run(testId)
  db.prepare('INSERT INTO test_submissions (test_id, result_id, answers_json) VALUES (?, ?, ?)').run(testId, row.result_id, JSON.stringify(answers))

  return {
    resultId: row.result_id,
    resultKind: row.result_kind,
    nextSuggestedTestId: row.id === 'fish-index' ? 'worker-level' : 'risk-check',
  }
}

export function getResult(resultId: string): ResultData | null {
  const row = db.prepare(`
    SELECT id, kind, title, score, share_title, summary, portrait, metrics_json, items_json
    FROM results
    WHERE id = ?
  `).get(resultId) as ResultRow | undefined

  if (!row) {
    return null
  }

  if (row.kind === 'fish') {
    const payload: FishResultData = {
      id: row.id,
      kind: 'fish',
      title: row.title,
      score: row.score,
      shareTitle: row.share_title,
      summary: row.summary,
      portrait: row.portrait ?? '',
      metrics: parseJson<FishMetric[]>(row.metrics_json, []),
    }

    return payload
  }

  const payload: RiskResultData = {
    id: row.id,
    kind: 'risk',
    title: row.title,
    score: row.score,
    shareTitle: row.share_title,
    summary: row.summary,
    items: parseJson<RiskItem[]>(row.items_json, []),
  }

  return payload
}

export function getResultDetail(resultId: string): ResultDetailData | null {
  const result = getResult(resultId)

  if (!result) {
    return null
  }

  const rows = db.prepare(`
    SELECT title, level, description, suggestion
    FROM result_details
    WHERE result_id = ?
    ORDER BY sort_order ASC
  `).all(resultId) as DetailRow[]

  return {
    resultId,
    sections: rows.map((row): DetailSection => ({
      title: row.title,
      level: row.level,
      description: row.description,
      suggestion: row.suggestion,
    })),
  }
}

export function getBadge(badgeId: string): BadgeInfo | null {
  const row = db.prepare(`
    SELECT id, level, title, score, description, reward_points, skills_json
    FROM badges
    WHERE id = ?
  `).get(badgeId) as BadgeRow | undefined

  if (!row) {
    return null
  }

  return {
    id: row.id,
    level: row.level,
    title: row.title,
    score: row.score,
    description: row.description,
    rewardPoints: row.reward_points,
    skills: parseJson(row.skills_json, []),
  }
}

export function getKnowledgeArticles(limit?: number): KnowledgeArticle[] {
  const rows = limit
    ? (db.prepare(`
        SELECT id, category, title, summary, read_minutes
        FROM knowledge_articles
        WHERE featured_home = 1
        ORDER BY sort_order ASC
        LIMIT ?
      `).all(limit) as ArticleRow[])
    : (db.prepare(`
        SELECT id, category, title, summary, read_minutes
        FROM knowledge_articles
        ORDER BY sort_order ASC
      `).all() as ArticleRow[])

  return rows.map(mapArticle)
}

export function getKnowledgeArticleDetail(articleId: string): KnowledgeArticleDetail {
  const row = db
    .prepare(`
      SELECT
        id,
        category,
        title,
        summary,
        read_minutes,
        conclusion,
        risk_tip,
        actions_json,
        evidences_json,
        steps_json,
        mistakes_json,
        related_ids_json,
        updated_at
      FROM knowledge_articles
      WHERE id = ?
    `)
    .get(articleId) as ArticleRow | undefined

  if (!row) {
    throw new Error('未找到对应知识内容')
  }

  return mapArticleDetail(row)
}

export function getToolTemplates(limit?: number): ToolTemplate[] {
  const rows = limit
    ? (db.prepare(`
        SELECT id, title, description, action
        FROM tool_templates
        WHERE featured_home = 1
        ORDER BY sort_order ASC
        LIMIT ?
      `).all(limit) as ToolRow[])
    : (db.prepare(`
        SELECT id, title, description, action
        FROM tool_templates
        ORDER BY sort_order ASC
      `).all() as ToolRow[])

  return rows.map(mapTool)
}

export function checkInTools(): ToolsCheckInResponse {
  db.prepare('UPDATE profile SET points = points + 20, streak_days = streak_days + 1 WHERE id = 1').run()
  const profile = getProfile()

  db.prepare('INSERT INTO tool_checkins (awarded_points, streak_days) VALUES (?, ?)').run(20, profile.streakDays)

  return {
    success: true,
    points: profile.points,
    streakDays: profile.streakDays,
  }
}

export function getRankings(): RankingUser[] {
  const rows = db.prepare(`
    SELECT id, name, score, badge
    FROM rankings
    ORDER BY sort_order ASC
  `).all() as RankingRow[]

  return rows.map((row) => ({
    id: row.id,
    name: row.name,
    score: row.score,
    badge: row.badge,
  }))
}

export function getCommunityPosts(): CommunityPost[] {
  const rows = db.prepare(`
    SELECT id, author, title, content, likes, comments, favorites, topic, cover, created_at
    FROM community_posts
    ORDER BY datetime(created_at) DESC, id DESC
  `).all() as CommunityPostRow[]

  return rows.map(mapCommunityPost)
}

export function createCommunityPost(input: CreateCommunityPostInput): CommunityPost {
  const postId = `post-${Date.now()}`

  db.prepare(`
    INSERT INTO community_posts (id, author, title, content, likes, comments, favorites, topic, cover)
    VALUES (?, ?, ?, ?, 0, 0, 0, ?, ?)
  `).run(postId, input.author, input.title, input.content, input.topic, input.cover)

  const row = db.prepare(`
    SELECT id, author, title, content, likes, comments, favorites, topic, cover, created_at
    FROM community_posts
    WHERE id = ?
  `).get(postId) as CommunityPostRow

  return mapCommunityPost(row)
}

export function likeCommunityPost(postId: string): LikePostResponse | null {
  const updated = db.prepare('UPDATE community_posts SET likes = likes + 1 WHERE id = ?').run(postId)

  if (updated.changes === 0) {
    return null
  }

  const row = db.prepare('SELECT likes FROM community_posts WHERE id = ?').get(postId) as { likes: number }

  return {
    success: true,
    postId,
    likes: row.likes,
  }
}

export function getProfile(): ProfileData {
  const row = db.prepare(`
    SELECT name, member_id, points, streak_days, badges, reports, favorites, notifications
    FROM profile
    WHERE id = 1
  `).get() as ProfileRow | undefined

  if (!row) {
    throw new Error('用户档案不存在')
  }

  return {
    name: row.name,
    memberId: row.member_id,
    points: row.points,
    streakDays: row.streak_days,
    totalCheckins: (db.prepare('SELECT COUNT(*) AS count FROM daily_checkins').get() as { count: number }).count,
    weeklyAverageScore: Number(
      (
        db.prepare(`
          SELECT COALESCE(ROUND(AVG(score)), 0) AS average
          FROM (
            SELECT score
            FROM daily_checkins
            ORDER BY checkin_date DESC
            LIMIT 7
          )
        `).get() as { average: number }
      ).average ?? 0,
    ),
    currentTag:
      (
        db.prepare(`
          SELECT tag
          FROM daily_checkins
          ORDER BY checkin_date DESC
          LIMIT 1
        `).get() as { tag: string } | undefined
      )?.tag ?? '今天还没打卡',
    badges: row.badges,
    reports: row.reports,
    favorites: row.favorites,
    notifications: row.notifications,
  }
}
