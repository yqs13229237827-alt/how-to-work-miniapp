import { useCallback, useMemo, useState } from 'react'
import { Button, Text, View } from '@tarojs/components'
import Taro, { useDidShow, useLoad, usePullDownRefresh } from '@tarojs/taro'
import LoadState from '@/components/load-state'
import PageShell from '@/components/page-shell'
import { getKnowledgeArticles, getTests, getToolTemplates } from '@/services/content'
import type { KnowledgeArticle, TestItem, ToolTemplate } from '@/types/content'
import './index.scss'

type ScenarioItem = {
  id: string
  title: string
  heroTitle: string
  heroDesc: string
  riskLevel: string
  firstAction: string
  warning: string
  evidences: string[]
  articleId: string
  toolId: string
  testId: string
}

type PagePayload = {
  articles: KnowledgeArticle[]
  tests: TestItem[]
  tools: ToolTemplate[]
}

const scenarioItems: ScenarioItem[] = [
  {
    id: 'salary',
    title: '拖欠工资',
    heroTitle: '工资发放异常时先做什么',
    heroDesc: '先别只催口头承诺，先把工资条、流水、考勤、排班和催要记录保存好。',
    riskLevel: '较高',
    firstAction: '先确认欠薪周期、金额和发薪约定，再保留工资条、银行流水、考勤和聊天记录。',
    warning: '不要只听“下周补给你”就停止留证，更不要删除工资相关聊天和转账记录。',
    evidences: ['工资条或工资明细截图', '银行流水或转账记录', '考勤记录和排班表', '催要工资的聊天记录'],
    articleId: 'guide-2',
    toolId: 'tool-3',
    testId: 'risk-check',
  },
  {
    id: 'dismiss',
    title: '被辞退',
    heroTitle: '被突然辞退时先别急着签字',
    heroDesc: '先确认对方到底是在口头通知、协商解除，还是要求你自己提离职。',
    riskLevel: '较高',
    firstAction: '先让对方明确辞退原因和时间点，再保存聊天、录音、通知截图和相关文件。',
    warning: '不要因为害怕冲突就先签“自愿离职”或空白文件，也不要只凭记忆回忆对话。',
    evidences: ['辞退通知或聊天截图', '录音或会议纪要', '劳动合同和岗位说明', '工资流水与考勤记录'],
    articleId: 'guide-3',
    toolId: 'tool-2',
    testId: 'worker-level',
  },
  {
    id: 'contract',
    title: '没签合同',
    heroTitle: '没签劳动合同也不代表没办法',
    heroDesc: '关键是尽快证明劳动关系已经成立，越晚整理证据越容易被动。',
    riskLevel: '中等',
    firstAction: '先把工牌、工作群、考勤、入职登记、工作安排截图和工资流水整理出来。',
    warning: '不要只等公司说“之后补签”，如果已经开始工作，先把劳动关系证明材料留在自己手里。',
    evidences: ['工牌或工服照片', '工作群记录和任务截图', '考勤、排班或打卡记录', '工资流水和入职信息'],
    articleId: 'guide-1',
    toolId: 'tool-1',
    testId: 'fish-index',
  },
  {
    id: 'overtime',
    title: '加班争议',
    heroTitle: '加班不给钱时先想怎么取证',
    heroDesc: '不是只有打卡记录才算证据，加班通知、任务记录和工资发放情况都很关键。',
    riskLevel: '中等',
    firstAction: '先把加班通知、工作任务来源、加班时长记录和工资发放明细对应起来。',
    warning: '不要只说“大家都知道我加班”，如果没有记录，后面很难准确还原加班事实。',
    evidences: ['加班通知或任务聊天', '考勤打卡或定位记录', '完成工作的时间痕迹', '工资条与发薪记录'],
    articleId: 'guide-4',
    toolId: 'tool-4',
    testId: 'risk-check',
  },
]

export default function CheckinPage() {
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [payload, setPayload] = useState<PagePayload | null>(null)
  const [activeScenarioId, setActiveScenarioId] = useState(scenarioItems[0].id)

  useLoad((options) => {
    const scene = options?.scene
    if (scene && scenarioItems.some((item) => item.id === scene)) {
      setActiveScenarioId(scene)
    }
  })

  const loadData = useCallback(async () => {
    try {
      setLoading(true)
      setError('')
      const [articles, tools, tests] = await Promise.all([getKnowledgeArticles(), getToolTemplates(), getTests()])
      setPayload({ articles, tools, tests })
    } catch (err) {
      setError(err instanceof Error ? err.message : '摸鱼打卡页加载失败')
    } finally {
      setLoading(false)
      Taro.stopPullDownRefresh()
    }
  }, [])

  useDidShow(() => {
    void loadData()
  })

  usePullDownRefresh(() => {
    void loadData()
  })

  const activeScenario = useMemo(
    () => scenarioItems.find((item) => item.id === activeScenarioId) ?? scenarioItems[0],
    [activeScenarioId],
  )
  const article = payload?.articles.find((item) => item.id === activeScenario.articleId) ?? null
  const tool = payload?.tools.find((item) => item.id === activeScenario.toolId) ?? null
  const test = payload?.tests.find((item) => item.id === activeScenario.testId) ?? null
  const openArticle = (targetArticleId: string) => {
    void Taro.navigateTo({ url: `/pages/article-detail/index?articleId=${targetArticleId}` })
  }

  return (
    <PageShell title='遇事怎么办' subtitle='先判断问题，再留证据，再决定协商、投诉还是继续取证'>
      <LoadState loading={loading} error={error} onRetry={loadData} />

      {payload ? (
        <>
          <View className='checkin-hero'>
            <Text className='checkin-hero__caption'>场景判断</Text>
            <Text className='checkin-hero__title'>{activeScenario.heroTitle}</Text>
            <Text className='checkin-hero__desc'>{activeScenario.heroDesc}</Text>
            <View className='checkin-hero__row'>
              <Text className='checkin-pill'>风险等级 {activeScenario.riskLevel}</Text>
              <Text className='checkin-pill'>优先级 先留证</Text>
            </View>
            <Text className='checkin-hero__progress'>先把问题类型分清，再按证据清单做动作，后面才不会乱。</Text>
          </View>

          <View className='section-card'>
            <Text className='section-card__title'>你遇到的是哪类问题</Text>
            <View className='choice-group'>
              {scenarioItems.map((item) => (
                <Button
                  key={item.id}
                  className={`choice-chip ${activeScenarioId === item.id ? 'choice-chip--active' : ''}`}
                  onClick={() => setActiveScenarioId(item.id)}
                >
                  {item.title}
                </Button>
              ))}
            </View>
          </View>

          <View className='section-card'>
            <View className='section-card__header'>
              <Text className='section-card__title'>第一步先做什么</Text>
              <Text className='section-card__extra'>先别慌</Text>
            </View>
            <View className='result-card'>
              <Text className='result-card__title'>优先动作</Text>
              <Text className='result-card__desc'>{activeScenario.firstAction}</Text>
            </View>
            <View className='result-card result-card--warm'>
              <Text className='result-card__title'>先别这样做</Text>
              <Text className='result-card__desc'>{activeScenario.warning}</Text>
            </View>
          </View>

          <View className='section-card'>
            <View className='section-card__header'>
              <Text className='section-card__title'>证据清单</Text>
              <Text className='section-card__extra'>越早整理越稳</Text>
            </View>
            {activeScenario.evidences.map((item) => (
              <View key={item} className='result-card result-card--share'>
                <Text className='result-card__title'>建议保留</Text>
                <Text className='result-card__desc'>{item}</Text>
              </View>
            ))}
          </View>

          {article ? (
            <View className='section-card'>
              <View className='section-card__header'>
                <Text className='section-card__title'>对应知识解读</Text>
                <Text className='section-card__extra'>先看这篇</Text>
              </View>
              <View className='result-card' onClick={() => openArticle(article.id)}>
                <Text className='result-card__title'>{article.title}</Text>
                <Text className='result-card__desc'>{article.summary}</Text>
                <Text className='checkin-message'>{article.category} · {article.readMinutes} 分钟</Text>
              </View>
            </View>
          ) : null}

          {tool ? (
            <View className='section-card'>
              <View className='section-card__header'>
                <Text className='section-card__title'>推荐清单</Text>
                <Text className='section-card__extra'>直接照着整理</Text>
              </View>
              <View className='result-card'>
                <Text className='result-card__title'>{tool.title}</Text>
                <Text className='result-card__desc'>{tool.description}</Text>
                <Text className='checkin-message'>{tool.action}</Text>
              </View>
            </View>
          ) : null}

          <View className='section-card'>
            <View className='section-card__header'>
              <Text className='section-card__title'>下一步建议</Text>
              <Text className='section-card__extra'>继续承接</Text>
            </View>
            <View className='action-row'>
              <Button
                className='action-row__primary'
                onClick={() => {
                  void Taro.switchTab({ url: '/pages/guide/index' })
                }}
              >
                去看权益知识
              </Button>
              <Button
                className='action-row__ghost'
                onClick={() => {
                  void Taro.switchTab({ url: '/pages/tests/index' })
                }}
              >
                去做趣味测试
              </Button>
            </View>
            {test ? (
              <View className='result-card'>
                <Text className='result-card__title'>推荐测试</Text>
                <Text className='result-card__desc'>{test.title}</Text>
              </View>
            ) : null}
          </View>

          <View className='section-card'>
            <View className='section-card__header'>
              <Text className='section-card__title'>标准处理顺序</Text>
              <Text className='section-card__extra'>先后别乱</Text>
            </View>
            <View className='history-grid'>
              {['先确认问题', '再留证据', '看详细文章', '决定路径'].map((item, index) => (
                <View key={item} className='history-card'>
                  <Text className='history-card__date'>步骤 {index + 1}</Text>
                  <Text className='history-card__score'>{index + 1}</Text>
                  <Text className='history-card__tag'>{item}</Text>
                </View>
              ))}
            </View>
          </View>
        </>
      ) : null}
    </PageShell>
  )
}
