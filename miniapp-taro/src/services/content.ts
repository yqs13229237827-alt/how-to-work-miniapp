import { request } from './request'
import type {
  BadgeInfo,
  CheckinCalendarData,
  CheckinOverview,
  CommunityPost,
  CreateCommunityPostInput,
  HomeOverview,
  KnowledgeArticle,
  KnowledgeArticleDetail,
  LikePostResponse,
  ProfileSummary,
  RankingUser,
  ResultData,
  ResultDetailData,
  SubmitCheckinInput,
  SubmitCheckinResponse,
  TestItem,
  TestQuestion,
  TestSubmitResponse,
  ToolTemplate,
  ToolsCheckInResponse,
} from '@/types/content'

export async function getHomePayload() {
  return request<HomeOverview>({ url: '/home' })
}

export function getCheckinOverview() {
  return request<CheckinOverview>({ url: '/checkin' })
}

export function getCheckinCalendar() {
  return request<CheckinCalendarData>({ url: '/checkin/history' })
}

export function submitCheckin(payload: SubmitCheckinInput) {
  return request<SubmitCheckinResponse>({ url: '/checkin', method: 'POST', data: payload })
}

export function getTests() {
  return request<TestItem[]>({ url: '/tests' })
}

export function getTestQuestion(testId: string) {
  return request<TestQuestion>({ url: `/tests/${testId}/questions` })
}

export function submitTest(testId: string, answers: Record<string, string>) {
  return request<TestSubmitResponse>({ url: `/tests/${testId}/submit`, method: 'POST', data: { answers } })
}

export function getResult(resultId: string) {
  return request<ResultData>({ url: `/results/${resultId}` })
}

export function getResultDetail(resultId: string) {
  return request<ResultDetailData>({ url: `/results/${resultId}/detail` })
}

export function getBadge(badgeId: string) {
  return request<BadgeInfo>({ url: `/badges/${badgeId}` })
}

export function getKnowledgeArticles() {
  return request<KnowledgeArticle[]>({ url: '/knowledge/articles' })
}

export function getKnowledgeArticleDetail(articleId: string) {
  return request<KnowledgeArticleDetail>({ url: `/knowledge/articles/${articleId}` })
}

export function getToolTemplates() {
  return request<ToolTemplate[]>({ url: '/tools/templates' })
}

export function checkInTools() {
  return request<ToolsCheckInResponse>({ url: '/tools/check-in', method: 'POST' })
}

export function getRankings() {
  return request<RankingUser[]>({ url: '/rankings/weekly' })
}

export function getCommunityPosts() {
  return request<CommunityPost[]>({ url: '/community/posts' })
}

export function createCommunityPost(payload: CreateCommunityPostInput) {
  return request<CommunityPost>({ url: '/community/posts', method: 'POST', data: payload })
}

export function likeCommunityPost(postId: string) {
  return request<LikePostResponse>({ url: `/community/posts/${postId}/like`, method: 'POST' })
}

export function getProfile() {
  return request<ProfileSummary>({ url: '/profile/me' })
}
