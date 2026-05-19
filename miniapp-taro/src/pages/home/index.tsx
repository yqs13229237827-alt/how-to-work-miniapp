import { useCallback, useState } from 'react'
import { Button, Text, View } from '@tarojs/components'
import Taro, { useDidShow, usePullDownRefresh } from '@tarojs/taro'
import LoadState from '@/components/load-state'
import PageShell from '@/components/page-shell'
import { getKnowledgeArticles, getTests, getToolTemplates } from '@/services/content'
import type { KnowledgeArticle, TestItem, ToolTemplate } from '@/types/content'
import './index.scss'

type HomePayload = {
  articles: KnowledgeArticle[]
  tests: TestItem[]
  tools: ToolTemplate[]
}

const quickEntries = [
  {
    key: 'salary',
    title: '拖欠工资',
    subtitle: '先留证再判断',
    url: '/pages/checkin/index?scene=salary',
  },
  {
    key: 'dismiss',
    title: '被辞退',
    subtitle: '先别急着签字',
    url: '/pages/checkin/index?scene=dismiss',
  },
  {
    key: 'contract',
    title: '没签合同',
    subtitle: '先证明劳动关系',
    url: '/pages/checkin/index?scene=contract',
  },
  {
    key: 'overtime',
    title: '加班争议',
    subtitle: '先看如何取证',
    url: '/pages/checkin/index?scene=overtime',
  },
] as const

const stageEntries = [
  { title: '入职前', desc: '先看合同、offer、试用期和社保约定' },
  { title: '在职中', desc: '重点看工资、加班、调岗、边界和留证' },
  { title: '离职前后', desc: '重点看辞退、协商解除、离职证明和赔偿' },
] as const

const remindEntries = [
  '试用期不是“随时都能开除你”',
  '没签合同不代表没有劳动关系',
  '被口头辞退时，第一反应不是争论，而是先留证',
] as const

export default function HomePage() {
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [payload, setPayload] = useState<HomePayload | null>(null)

  const loadData = useCallback(async () => {
    try {
      setLoading(true)
      setError('')
      const [articles, tools, tests] = await Promise.all([getKnowledgeArticles(), getToolTemplates(), getTests()])
      setPayload({ articles, tools, tests })
    } catch (err) {
      setError(err instanceof Error ? err.message : '首页加载失败')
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

  const openArticle = (articleId: string) => {
    void Taro.navigateTo({ url: `/pages/article-detail/index?articleId=${articleId}` })
  }

  return (
    <PageShell title='劳动者权益保护' subtitle='遇到问题先别慌，先判断、先留证、再处理'>
      <LoadState loading={loading} error={error} onRetry={loadData} />

      {payload ? (
        <>
          <View className='hero-card'>
            <View className='hero-card__top'>
              <View className='hero-card__mini'>
                <Text className='hero-card__mini-title'>先判断问题</Text>
                <Text className='hero-card__mini-desc'>拖欠工资、未签合同、被辞退、加班争议，都先看自己遇到的是哪一类问题。</Text>
              </View>
              <View className='hero-card__mini'>
                <Text className='hero-card__mini-title'>先保留证据</Text>
                <Text className='hero-card__mini-desc'>聊天记录、工资流水、考勤、排班、口头通知截图，越早整理越不吃亏。</Text>
              </View>
            </View>
            <View className='hero-card__score'>
              <View>
                <Text className='hero-card__caption'>问题入口</Text>
                <Text className='hero-card__value'>先查</Text>
                <Text className='hero-card__tag'>遇到什么事了怎么办</Text>
                <Text className='hero-card__summary'>先看结论，再看证据清单和处理步骤，不要一上来就慌着签字、删记录或口头答应。</Text>
              </View>
              <Button
                className='hero-card__button'
                onClick={() => {
                  void Taro.navigateTo({ url: '/pages/checkin/index' })
                }}
              >
                立即查看
              </Button>
            </View>
          </View>

          <View className='section-card'>
            <Text className='section-card__title'>高频问题</Text>
            <View className='quick-grid'>
              {quickEntries.map((item) => (
                <Button
                  key={item.key}
                  className='quick-grid__item'
                  onClick={() => {
                    void Taro.navigateTo({ url: item.url })
                  }}
                >
                  <Text className='quick-grid__name'>{item.title}</Text>
                  <Text className='quick-grid__meta'>{item.subtitle}</Text>
                </Button>
              ))}
            </View>
          </View>

          <View className='section-card'>
            <View className='section-card__header'>
              <Text className='section-card__title'>按阶段找内容</Text>
              <Text className='section-card__extra'>更容易对号入座</Text>
            </View>
            <View className='focus-grid'>
              {stageEntries.map((item) => (
                <View key={item.title} className='focus-card'>
                  <Text className='focus-card__title'>{item.title}</Text>
                  <Text className='focus-card__desc'>{item.desc}</Text>
                </View>
              ))}
            </View>
          </View>

          <View className='section-card'>
            <View className='section-card__header'>
              <Text className='section-card__title'>热门知识入口</Text>
              <Text className='section-card__extra'>先看高频问题</Text>
            </View>
            {payload.articles.slice(0, 3).map((article) => (
              <View key={article.id} className='list-row' onClick={() => openArticle(article.id)}>
                <Text className='list-row__title'>{article.title}</Text>
                <Text className='list-row__desc'>{article.summary}</Text>
                <Text className='list-row__meta'>
                  {article.category} · {article.readMinutes} 分钟
                </Text>
              </View>
            ))}
          </View>

          <View className='section-card'>
            <View className='section-card__header'>
              <Text className='section-card__title'>证据清单与处理工具</Text>
              <Text className='section-card__extra'>先把材料整理好</Text>
            </View>
            {payload.tools.slice(0, 3).map((tool) => (
              <View key={tool.id} className='tool-card'>
                <View>
                  <Text className='tool-card__title'>{tool.title}</Text>
                  <Text className='tool-card__desc'>{tool.description}</Text>
                </View>
                <Text className='tool-card__action'>{tool.action}</Text>
              </View>
            ))}
          </View>

          <View className='section-card'>
            <View className='section-card__header'>
              <Text className='section-card__title'>热点提醒</Text>
              <Text className='section-card__extra'>先记住这些</Text>
            </View>
            {remindEntries.map((item) => (
              <View key={item} className='list-row'>
                <Text className='list-row__title'>高频误区</Text>
                <Text className='list-row__desc'>{item}</Text>
                <Text className='list-row__meta'>建议继续点进对应知识页看完整解释和处理顺序</Text>
              </View>
            ))}
          </View>

          <View className='section-card'>
            <View className='section-card__header'>
              <Text className='section-card__title'>趣味测试保留</Text>
              <Text className='section-card__extra'>轻量学权益</Text>
            </View>
            {payload.tests.slice(0, 2).map((test) => (
              <View key={test.id} className='list-row'>
                <Text className='list-row__title'>{test.title}</Text>
                <Text className='list-row__desc'>{test.subtitle}</Text>
                <Text className='list-row__meta'>已有 {test.participants.toLocaleString()} 人参与</Text>
              </View>
            ))}
            <Button
              className='hero-card__button hero-card__button--inline'
              onClick={() => {
                void Taro.switchTab({ url: '/pages/tests/index' })
              }}
            >
              去做测试
            </Button>
          </View>

          <View className='banner-card'>
            <Text className='banner-card__title'>这次的主轴已经切换</Text>
            <Text className='banner-card__desc'>从“状态记录”切到“问题解答”。以后首页的核心不是打卡，而是帮打工人快速找到自己遇到的劳动权益问题。</Text>
          </View>
        </>
      ) : null}
    </PageShell>
  )
}
