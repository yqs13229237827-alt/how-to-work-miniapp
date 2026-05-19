import { Router, type Request, type Response } from 'express'
import type { ApiEnvelope, CreateCommunityPostInput } from '../../shared/types.js'
import {
  checkInTools,
  createCommunityPost,
  getBadge,
  getCheckinCalendar,
  getCheckinOverview,
  getCommunityPosts,
  getHomePageData,
  getKnowledgeArticleDetail,
  getKnowledgeArticles,
  getProfile,
  getRankings,
  getResult,
  getResultDetail,
  getTestQuestion,
  getTests,
  getToolTemplates,
  likeCommunityPost,
  submitCheckin,
  submitTest,
} from '../content-service.js'

const router = Router()

function ok<T>(res: Response, data: T, status = 200) {
  const payload: ApiEnvelope<T> = {
    success: true,
    data,
  }

  res.status(status).json(payload)
}

function fail(res: Response, status: number, error: string) {
  const payload: ApiEnvelope<never> = {
    success: false,
    error,
  }

  res.status(status).json(payload)
}

router.get('/home', (_req: Request, res: Response) => {
  ok(res, getHomePageData())
})

router.get('/checkin', (_req: Request, res: Response) => {
  ok(res, getCheckinOverview())
})

router.get('/checkin/history', (_req: Request, res: Response) => {
  ok(res, getCheckinCalendar())
})

router.post('/checkin', (req: Request, res: Response) => {
  try {
    ok(res, submitCheckin(req.body), 201)
  } catch (error) {
    return fail(res, 400, error instanceof Error ? error.message : '摸鱼打卡失败')
  }
})

router.get('/tests', (_req: Request, res: Response) => {
  ok(res, getTests())
})

router.get('/tests/:testId/questions', (req: Request, res: Response) => {
  const payload = getTestQuestion(req.params.testId)

  if (!payload) {
    return fail(res, 404, '测试题不存在')
  }

  ok(res, payload)
})

router.post('/tests/:testId/submit', (req: Request, res: Response) => {
  const answers = typeof req.body?.answers === 'object' && req.body.answers ? req.body.answers : {}
  const payload = submitTest(req.params.testId, answers)

  if (!payload) {
    return fail(res, 404, '测试不存在')
  }

  ok(res, payload)
})

router.get('/results/:resultId', (req: Request, res: Response) => {
  const payload = getResult(req.params.resultId)

  if (!payload) {
    return fail(res, 404, '结果不存在')
  }

  ok(res, payload)
})

router.get('/results/:resultId/detail', (req: Request, res: Response) => {
  const payload = getResultDetail(req.params.resultId)

  if (!payload) {
    return fail(res, 404, '结果详情不存在')
  }

  ok(res, payload)
})

router.get('/badges/:badgeId', (req: Request, res: Response) => {
  const payload = getBadge(req.params.badgeId)

  if (!payload) {
    return fail(res, 404, '勋章不存在')
  }

  ok(res, payload)
})

router.get('/knowledge/articles', (_req: Request, res: Response) => {
  ok(res, getKnowledgeArticles())
})

router.get('/knowledge/articles/:articleId', (req: Request, res: Response) => {
  try {
    ok(res, getKnowledgeArticleDetail(req.params.articleId))
  } catch (error) {
    return fail(res, 404, error instanceof Error ? error.message : '未找到对应知识内容')
  }
})

router.get('/tools/templates', (_req: Request, res: Response) => {
  ok(res, getToolTemplates())
})

router.post('/tools/check-in', (_req: Request, res: Response) => {
  ok(res, checkInTools())
})

router.get('/rankings/weekly', (_req: Request, res: Response) => {
  ok(res, getRankings())
})

router.get('/profile/me', (_req: Request, res: Response) => {
  ok(res, getProfile())
})

router.get('/community/posts', (_req: Request, res: Response) => {
  ok(res, getCommunityPosts())
})

router.post('/community/posts', (req: Request, res: Response) => {
  const body = req.body as Partial<CreateCommunityPostInput>

  if (!body.author || !body.title || !body.content || !body.topic || !body.cover) {
    return fail(res, 400, '发帖参数不完整')
  }

  ok(
    res,
    createCommunityPost({
      author: body.author,
      title: body.title,
      content: body.content,
      topic: body.topic,
      cover: body.cover,
    }),
    201,
  )
})

router.post('/community/posts/:postId/like', (req: Request, res: Response) => {
  const payload = likeCommunityPost(req.params.postId)

  if (!payload) {
    return fail(res, 404, '帖子不存在')
  }

  ok(res, payload)
})

router.post('/share/track', (_req: Request, res: Response) => {
  ok(res, { success: true, shareId: `share-${Date.now()}` })
})

export default router
