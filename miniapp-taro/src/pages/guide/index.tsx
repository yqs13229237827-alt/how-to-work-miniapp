import { useCallback, useState } from 'react'
import { Text, View } from '@tarojs/components'
import Taro, { useDidShow, usePullDownRefresh } from '@tarojs/taro'
import LoadState from '@/components/load-state'
import PageShell from '@/components/page-shell'
import { getKnowledgeArticles, getToolTemplates } from '@/services/content'
import type { KnowledgeArticle, ToolTemplate } from '@/types/content'
import './index.scss'

type GuidePageData = {
  articles: KnowledgeArticle[]
  tools: ToolTemplate[]
}

export default function GuidePage() {
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [payload, setPayload] = useState<GuidePageData | null>(null)

  const loadData = useCallback(async () => {
    try {
      setLoading(true)
      setError('')
      const [articles, tools] = await Promise.all([getKnowledgeArticles(), getToolTemplates()])
      setPayload({ articles, tools })
    } catch (err) {
      setError(err instanceof Error ? err.message : '权益知识页加载失败')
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

  const categories = payload ? [...new Set(payload.articles.map((article) => article.category))] : []

  return (
    <PageShell title='权益知识' subtitle='按问题找解法，先看结论，再看留证和处理步骤'>
      <LoadState loading={loading} error={error} onRetry={loadData} />

      {payload ? (
        <>
          <View className='guide-hero'>
            <View className='guide-hero__stats'>
              <View className='guide-metric guide-metric--dark'>
                <Text className='guide-metric__label'>知识主题</Text>
                <Text className='guide-metric__value'>{payload.articles.length}</Text>
              </View>
              <View className='guide-metric'>
                <Text className='guide-metric__label'>证据清单</Text>
                <Text className='guide-metric__value guide-metric__value--dark'>{payload.tools.length}</Text>
              </View>
            </View>
            <View className='guide-metric guide-metric--wide'>
              <Text className='guide-metric__label'>内容主轴</Text>
              <Text className='guide-metric__desc'>这里现在是整个小程序的内容中心。用户遇到问题后，应该先来这里找对应场景的解释、证据清单和处理步骤。</Text>
            </View>
          </View>

          <View className='section-card'>
            <View className='section-card__header'>
              <Text className='section-card__title'>推荐使用路径</Text>
              <Text className='section-card__extra'>先判断再行动</Text>
            </View>
            <View className='guide-usage-list'>
              <View className='guide-usage-card guide-usage-card--purple'>
                <Text className='guide-usage-card__tag'>第 1 步</Text>
                <Text className='guide-usage-card__title'>先分清是什么问题</Text>
                <Text className='guide-usage-card__desc'>先判断是合同、工资、离职、社保还是工伤问题，别一上来就乱搜一堆不相关内容。</Text>
              </View>
              <View className='guide-usage-card guide-usage-card--orange'>
                <Text className='guide-usage-card__tag'>第 2 步</Text>
                <Text className='guide-usage-card__title'>再看结论和证据</Text>
                <Text className='guide-usage-card__desc'>先看这件事通常合不合理，再整理聊天、工资、考勤、排班或合同等关键材料。</Text>
              </View>
              <View className='guide-usage-card guide-usage-card--green'>
                <Text className='guide-usage-card__tag'>第 3 步</Text>
                <Text className='guide-usage-card__title'>最后再决定处理路径</Text>
                <Text className='guide-usage-card__desc'>是先继续留证、先协商，还是考虑投诉、监察或仲裁，顺序要清楚，不要先把自己放被动。</Text>
              </View>
            </View>
          </View>

          <View className='section-card'>
            <View className='section-card__header'>
              <Text className='section-card__title'>高频问题专题</Text>
              <Text className='section-card__extra'>优先看这些</Text>
            </View>
            <View className='guide-focus-list'>
              <View className='guide-focus-card'>
                <Text className='guide-focus-card__title'>入职与合同</Text>
                <Text className='guide-focus-card__desc'>适合刚入职、准备签约、合同模糊或长期没签合同的人先看，重点是先证明劳动关系。</Text>
              </View>
              <View className='guide-focus-card'>
                <Text className='guide-focus-card__title'>工资与加班</Text>
                <Text className='guide-focus-card__desc'>适合工资异常、长期加班、没有补偿或想知道工时证据怎么整理的人先看。</Text>
              </View>
              <View className='guide-focus-card'>
                <Text className='guide-focus-card__title'>离职与辞退</Text>
                <Text className='guide-focus-card__desc'>适合被口头辞退、被逼离职、被要求签字或不知道下一步该怎么处理的人先看。</Text>
              </View>
            </View>
          </View>

          <View className='section-card'>
            <View className='section-card__header'>
              <Text className='section-card__title'>常见误区提醒</Text>
              <Text className='section-card__extra'>先避坑</Text>
            </View>
            <View className='guide-focus-list'>
              <View className='guide-focus-card'>
                <Text className='guide-focus-card__title'>口头承诺不等于落实</Text>
                <Text className='guide-focus-card__desc'>不管是补签合同、补发工资还是口头辞退，只要没有记录，你后面都会更被动。</Text>
              </View>
              <View className='guide-focus-card'>
                <Text className='guide-focus-card__title'>不是所有“主动离职”都算你自愿</Text>
                <Text className='guide-focus-card__desc'>如果是对方施压、诱导、逼迫或制造条件让你走，处理逻辑和普通离职并不一样。</Text>
              </View>
              <View className='guide-focus-card'>
                <Text className='guide-focus-card__title'>遇到争议先别忙着争辩</Text>
                <Text className='guide-focus-card__desc'>先把时间点、聊天、工资、考勤和对方说法固定下来，往往比当场争一口气更重要。</Text>
              </View>
            </View>
          </View>

          <View className='section-card'>
            <View className='section-card__header'>
              <Text className='section-card__title'>分类速览</Text>
              <Text className='section-card__extra'>按问题找内容</Text>
            </View>
            <View className='guide-tags'>
              {categories.map((category) => (
                <Text key={category} className='guide-tag'>
                  {category}
                </Text>
              ))}
              <Text className='guide-tag guide-tag--warning'>证据清单</Text>
              <Text className='guide-tag guide-tag--warning'>处理步骤</Text>
            </View>
          </View>

          <View className='section-card'>
            <View className='section-card__header'>
              <Text className='section-card__title'>先从这 3 篇开始</Text>
              <Text className='section-card__extra'>新用户必看</Text>
            </View>
            <View className='guide-steps'>
              {payload.articles.slice(0, 3).map((article, index) => (
                <View key={article.id} className='guide-step' onClick={() => openArticle(article.id)}>
                  <Text className='guide-step__index'>{index + 1}</Text>
                  <View className='guide-step__body'>
                    <Text className='guide-step__title'>{article.title}</Text>
                    <Text className='guide-step__desc'>{article.summary}</Text>
                    <Text className='guide-step__meta'>
                      {article.category} · {article.readMinutes} 分钟
                    </Text>
                  </View>
                </View>
              ))}
            </View>
          </View>

          <View className='section-card'>
            <View className='section-card__header'>
              <Text className='section-card__title'>证据清单与工具</Text>
              <Text className='section-card__extra'>能直接用</Text>
            </View>
            {payload.tools.map((tool) => (
              <View key={tool.id} className='guide-tool'>
                <View>
                  <Text className='guide-tool__title'>{tool.title}</Text>
                  <Text className='guide-tool__desc'>{tool.description}</Text>
                </View>
                <Text className='guide-tool__action'>{tool.action}</Text>
              </View>
            ))}
          </View>

          <View className='section-card'>
            <View className='section-card__header'>
              <Text className='section-card__title'>全部权益知识</Text>
              <Text className='section-card__extra'>按顺序阅读</Text>
            </View>
            {payload.articles.map((article) => (
              <View key={article.id} className='guide-row' onClick={() => openArticle(article.id)}>
                <Text className='guide-row__title'>{article.title}</Text>
                <Text className='guide-row__desc'>{article.summary}</Text>
                <Text className='guide-row__meta'>
                  {article.category} · {article.readMinutes} 分钟
                </Text>
              </View>
            ))}
          </View>
        </>
      ) : null}
    </PageShell>
  )
}
