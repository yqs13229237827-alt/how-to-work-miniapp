import type {
  ApiEnvelope,
  BadgeInfo,
  CheckinCalendarData,
  CheckinOverview,
  CommunityPost,
  CreateCommunityPostInput,
  HomePageData,
  KnowledgeArticle,
  LikePostResponse,
  ProfileData,
  RankingUser,
  ResultData,
  ResultDetailData,
  SubmitCheckinInput,
  SubmitCheckinResponse,
  TestCard,
  TestQuestion,
  TestSubmitResponse,
  ToolTemplate,
  ToolsCheckInResponse,
} from '../../shared/types'

function getEnvelopeError<T>(payload: ApiEnvelope<T>) {
  return 'error' in payload ? payload.error : '请求失败'
}

async function request<T>(input: string, init?: RequestInit): Promise<T> {
  const response = await fetch(input, {
    headers: {
      'Content-Type': 'application/json',
      ...(init?.headers ?? {}),
    },
    ...init,
  })

  const payload = (await response.json()) as ApiEnvelope<T>

  if (!response.ok) {
    throw new Error(getEnvelopeError(payload))
  }

  if (!payload.success) {
    throw new Error(getEnvelopeError(payload))
  }

  return payload.data
}

export const api = {
  getHomePage: () => request<HomePageData>('/api/home'),
  getCheckinOverview: () => request<CheckinOverview>('/api/checkin'),
  getCheckinCalendar: () => request<CheckinCalendarData>('/api/checkin/history'),
  submitCheckin: (input: SubmitCheckinInput) =>
    request<SubmitCheckinResponse>('/api/checkin', {
      method: 'POST',
      body: JSON.stringify(input),
    }),
  getTests: () => request<TestCard[]>('/api/tests'),
  getTestQuestion: (testId: string) => request<TestQuestion>(`/api/tests/${testId}/questions`),
  submitTest: (testId: string, answers: Record<string, string>) =>
    request<TestSubmitResponse>(`/api/tests/${testId}/submit`, {
      method: 'POST',
      body: JSON.stringify({ answers }),
    }),
  getResult: (resultId: string) => request<ResultData>(`/api/results/${resultId}`),
  getResultDetail: (resultId: string) => request<ResultDetailData>(`/api/results/${resultId}/detail`),
  getBadge: (badgeId: string) => request<BadgeInfo>(`/api/badges/${badgeId}`),
  getKnowledgeArticles: () => request<KnowledgeArticle[]>('/api/knowledge/articles'),
  getToolTemplates: () => request<ToolTemplate[]>('/api/tools/templates'),
  checkInTools: () =>
    request<ToolsCheckInResponse>('/api/tools/check-in', {
      method: 'POST',
    }),
  getRankings: () => request<RankingUser[]>('/api/rankings/weekly'),
  getCommunityPosts: () => request<CommunityPost[]>('/api/community/posts'),
  createCommunityPost: (input: CreateCommunityPostInput) =>
    request<CommunityPost>('/api/community/posts', {
      method: 'POST',
      body: JSON.stringify(input),
    }),
  likeCommunityPost: (postId: string) =>
    request<LikePostResponse>(`/api/community/posts/${postId}/like`, {
      method: 'POST',
    }),
  getProfile: () => request<ProfileData>('/api/profile/me'),
}
