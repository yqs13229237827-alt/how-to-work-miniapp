export type ApiEnvelope<T> =
  | {
      success: true
      data: T
    }
  | {
      success: false
      error: string
    }

export type IconKey = 'sparkles' | 'shield' | 'medal' | 'tools' | 'checkin' | 'guide'
export type RiskTone = 'warning' | 'danger' | 'safe'
export type ResultKind = 'fish' | 'risk'
export type CheckinMoodState = 'energetic' | 'steady' | 'slacking' | 'drained'
export type CheckinBusyLevel = 'chill' | 'normal' | 'busy' | 'overloaded'
export type CheckinAvoidTopic = 'meeting' | 'report' | 'communication' | 'document' | 'leader'
export type CheckinMoyuAction = 'scrolling' | 'staring' | 'pretend-busy' | 'fake-learning' | 'no-slack'

export type TodayCard = {
  title: string
  description: string
}

export type HomeHeroResult = {
  score: number
  title: string
  summary: string
  emoji: string
  link: string
}

export type QuickAction = {
  key: string
  title: string
  subtitle: string
  iconKey: IconKey
  link: string
  accent: string
}

export type HomePageData = {
  todayTask: TodayCard
  todayTip: TodayCard
  heroResult: HomeHeroResult
  quickActions: QuickAction[]
  featuredArticles: KnowledgeArticle[]
  featuredTools: ToolTemplate[]
}

export type CheckinHistoryItem = {
  date: string
  score: number
  tag: string
}

export type CheckinRecord = {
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

export type CheckinOverview = {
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

export type CheckinCalendarEntry = CheckinRecord

export type CheckinCalendarData = {
  totalDays: number
  averageScore: number
  strongestTag: string
  entries: CheckinCalendarEntry[]
}

export type CheckinShareDraft = {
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

export type SubmitCheckinInput = {
  moodState: CheckinMoodState
  busyLevel: CheckinBusyLevel
  avoidTopic: CheckinAvoidTopic
  moyuAction: CheckinMoyuAction
}

export type SubmitCheckinResponse = {
  points: number
  streakDays: number
  record: CheckinRecord
}

export type TestCard = {
  id: string
  title: string
  subtitle: string
  participants: number
  emoji: string
  link: string
}

export type QuestionOption = {
  id: string
  label: string
  text: string
  emoji: string
}

export type TestQuestion = {
  id: string
  progress: number
  title: string
  caption: string
  step: number
  totalSteps: number
  options: QuestionOption[]
}

export type TestSubmitResponse = {
  resultId: string
  resultKind: ResultKind
  nextSuggestedTestId?: string
}

export type FishMetric = {
  label: string
  value: number
}

export type FishResultData = {
  id: string
  kind: 'fish'
  score: number
  title: string
  shareTitle: string
  summary: string
  portrait: string
  metrics: FishMetric[]
}

export type RiskItem = {
  title: string
  status: string
  tone: RiskTone
}

export type RiskResultData = {
  id: string
  kind: 'risk'
  score: number
  title: string
  shareTitle: string
  summary: string
  items: RiskItem[]
}

export type ResultData = FishResultData | RiskResultData

export type DetailSection = {
  title: string
  level: string
  description: string
  suggestion: string
}

export type ResultDetailData = {
  resultId: string
  sections: DetailSection[]
}

export type BadgeInfo = {
  id: string
  level: string
  title: string
  score: number
  description: string
  rewardPoints: number
  skills: string[]
}

export type KnowledgeArticle = {
  id: string
  category: string
  title: string
  summary: string
  readMinutes: number
}

export type KnowledgeArticleDetail = KnowledgeArticle & {
  conclusion: string
  riskTip: string
  actions: string[]
  evidences: string[]
  steps: string[]
  mistakes: string[]
  relatedArticleIds: string[]
  updatedAt: string
}

export type ToolTemplate = {
  id: string
  title: string
  description: string
  action: string
}

export type ToolsCheckInResponse = {
  success: true
  points: number
  streakDays: number
}

export type RankingUser = {
  id: string
  name: string
  score: number
  badge: string
}

export type CommunityPost = {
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

export type CreateCommunityPostInput = {
  author: string
  title: string
  content: string
  topic: string
  cover: string
}

export type LikePostResponse = {
  success: true
  postId: string
  likes: number
}

export type ProfileData = {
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
