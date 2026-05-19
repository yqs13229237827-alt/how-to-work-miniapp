export interface ApiSuccess<T> {
  success: true
  data: T
}

export interface ApiFailure {
  success: false
  error: string
}

export type ApiEnvelope<T> = ApiSuccess<T> | ApiFailure
export type CheckinMoodState = 'energetic' | 'steady' | 'slacking' | 'drained'
export type CheckinBusyLevel = 'chill' | 'normal' | 'busy' | 'overloaded'
export type CheckinAvoidTopic = 'meeting' | 'report' | 'communication' | 'document' | 'leader'
export type CheckinMoyuAction = 'scrolling' | 'staring' | 'pretend-busy' | 'fake-learning' | 'no-slack'

export interface HomeCardItem {
  title: string
  description: string
}

export interface HeroResult {
  score: number
  title: string
  summary: string
  emoji: string
  link: string
}

export interface QuickAction {
  key: string
  title: string
  subtitle: string
  iconKey: string
  link: string
  accent: string
}

export interface KnowledgeArticle {
  id: string
  category: string
  title: string
  summary: string
  readMinutes: number
}

export interface KnowledgeArticleDetail extends KnowledgeArticle {
  conclusion: string
  riskTip: string
  actions: string[]
  evidences: string[]
  steps: string[]
  mistakes: string[]
  relatedArticleIds: string[]
  updatedAt: string
}

export interface ToolTemplate {
  id: string
  title: string
  description: string
  action: string
}

export interface HomeOverview {
  todayTask: HomeCardItem
  todayTip: HomeCardItem
  heroResult: HeroResult
  quickActions: QuickAction[]
  featuredArticles: KnowledgeArticle[]
  featuredTools: ToolTemplate[]
}

export interface CheckinHistoryItem {
  date: string
  score: number
  tag: string
}

export interface CheckinRecord {
  date: string
  score: number
  tag: string
  summary: string
  suggestion: string
  moodState: CheckinMoodState
  busyLevel: CheckinBusyLevel
  avoidTopic: CheckinAvoidTopic
  moyuAction: CheckinMoyuAction
  recommendedTestId: string
  recommendedArticleId: string
}

export interface CheckinOverview {
  checkedInToday: boolean
  currentStreak: number
  totalCheckins: number
  weeklyAverageScore: number
  todayStatusTitle: string
  todayStatusSubtitle: string
  rewardProgressText: string
  recommendedTestId: string
  recommendedArticleId: string
  latestRecord: CheckinRecord | null
  history: CheckinHistoryItem[]
}

export interface CheckinCalendarEntry extends CheckinRecord {}

export interface CheckinCalendarData {
  totalDays: number
  averageScore: number
  strongestTag: string
  entries: CheckinCalendarEntry[]
}

export interface CheckinShareDraft {
  title: string
  content: string
  topic: string
  cover: string
  score: number
  tag: string
  summary: string
  suggestion: string
  date: string
}

export interface SubmitCheckinInput {
  moodState: CheckinMoodState
  busyLevel: CheckinBusyLevel
  avoidTopic: CheckinAvoidTopic
  moyuAction: CheckinMoyuAction
}

export interface SubmitCheckinResponse {
  points: number
  streakDays: number
  record: CheckinRecord
}

export interface TestItem {
  id: string
  title: string
  subtitle: string
  participants: number
  emoji: string
  link: string
}

export interface QuestionOption {
  id: string
  label: string
  text: string
  emoji: string
}

export interface TestQuestion {
  id: string
  progress: number
  title: string
  caption: string
  step: number
  totalSteps: number
  options: QuestionOption[]
}

export interface TestSubmitResponse {
  resultId: string
  resultKind: 'fish' | 'risk'
  nextSuggestedTestId?: string
}

export interface FishMetric {
  label: string
  value: number
}

export interface FishResultData {
  id: string
  kind: 'fish'
  title: string
  score: number
  shareTitle: string
  summary: string
  portrait: string
  metrics: FishMetric[]
}

export interface RiskItem {
  title: string
  status: string
  tone: 'warning' | 'danger' | 'safe'
}

export interface RiskResultData {
  id: string
  kind: 'risk'
  title: string
  score: number
  shareTitle: string
  summary: string
  items: RiskItem[]
}

export type ResultData = FishResultData | RiskResultData

export interface DetailSection {
  title: string
  level: string
  description: string
  suggestion: string
}

export interface ResultDetailData {
  resultId: string
  sections: DetailSection[]
}

export interface BadgeInfo {
  id: string
  level: string
  title: string
  score: number
  description: string
  rewardPoints: number
  skills: string[]
}

export interface ProfileSummary {
  name: string
  memberId: string
  points: number
  streakDays: number
  totalCheckins: number
  weeklyAverageScore: number
  currentTag: string
  badges: number
  reports: number
  favorites: number
  notifications: number
}

export interface ToolsCheckInResponse {
  points: number
  streakDays: number
}

export interface RankingUser {
  id: string
  name: string
  score: number
  badge: string
}

export interface CommunityPost {
  id: string
  author: string
  title: string
  content: string
  likes: number
  comments: number
  favorites: number
  topic: string
  cover: string
  createdAt: string
}

export interface CreateCommunityPostInput {
  author: string
  title: string
  content: string
  topic: string
  cover: string
}

export interface LikePostResponse {
  success: true
  postId: string
  likes: number
}
