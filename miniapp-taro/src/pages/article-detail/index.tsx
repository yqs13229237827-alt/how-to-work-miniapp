import { useCallback, useState } from 'react'
import { Button, Text, View } from '@tarojs/components'
import Taro, { useDidShow, useLoad, usePullDownRefresh } from '@tarojs/taro'
import LoadState from '@/components/load-state'
import PageShell from '@/components/page-shell'
import { getKnowledgeArticleDetail, getKnowledgeArticles } from '@/services/content'
import type { KnowledgeArticle, KnowledgeArticleDetail } from '@/types/content'
import './index.scss'

export default function ArticleDetailPage() {
  const [articleId, setArticleId] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [detail, setDetail] = useState<KnowledgeArticleDetail | null>(null)
  const [relatedArticles, setRelatedArticles] = useState<KnowledgeArticle[]>([])

  const loadData = useCallback(
    async (targetArticleId: string) => {
      if (!targetArticleId) {
        setError('缺少知识内容编号')
        setLoading(false)
        return
      }

      try {
        setLoading(true)
        setError('')
        const [articleDetail, articles] = await Promise.all([
          getKnowledgeArticleDetail(targetArticleId),
          getKnowledgeArticles(),
        ])
        setDetail(articleDetail)
        setRelatedArticles(articles.filter((item) => articleDetail.relatedArticleIds.includes(item.id)))
      } catch (err) {
        setError(err instanceof Error ? err.message : '知识详情加载失败')
      } finally {
        setLoading(false)
        Taro.stopPullDownRefresh()
      }
    },
    [],
  )

  useLoad((options) => {
    const nextArticleId = options?.articleId || ''
    setArticleId(nextArticleId)
    void loadData(nextArticleId)
  })

  useDidShow(() => {
    if (articleId) {
      void loadData(articleId)
    }
  })

  usePullDownRefresh(() => {
    void loadData(articleId)
  })

  return (
    <PageShell title='知识详情' subtitle='把结论、证据、步骤和误区拆清楚，遇到具体问题时更容易照着处理'>
      <LoadState loading={loading} error={error} onRetry={() => loadData(articleId)} />

      {detail ? (
        <>
          <View className='article-hero'>
            <Text className='article-hero__category'>{detail.category}</Text>
            <Text className='article-hero__title'>{detail.title}</Text>
            <Text className='article-hero__summary'>{detail.summary}</Text>
            <View className='article-meta'>
              <View className='article-meta__item'>
                <Text className='article-meta__label'>阅读时长</Text>
                <Text className='article-meta__value'>{detail.readMinutes} 分钟</Text>
              </View>
              <View className='article-meta__item'>
                <Text className='article-meta__label'>内容更新</Text>
                <Text className='article-meta__value'>{detail.updatedAt}</Text>
              </View>
            </View>
          </View>

          <View className='article-section'>
            <Text className='article-section__title'>一句话结论</Text>
            <Text className='article-section__desc'>{detail.conclusion}</Text>
          </View>

          <View className='article-section'>
            <Text className='article-section__title'>风险提醒</Text>
            <Text className='article-section__desc'>{detail.riskTip}</Text>
          </View>

          <View className='article-section'>
            <Text className='article-section__title'>你现在最该做什么</Text>
            <View className='article-list'>
              {detail.actions.map((item) => (
                <Text key={item} className='article-chip'>
                  {item}
                </Text>
              ))}
            </View>
          </View>

          <View className='article-section'>
            <Text className='article-section__title'>需要保留哪些证据</Text>
            <View className='article-list'>
              {detail.evidences.map((item) => (
                <Text key={item} className='article-chip'>
                  {item}
                </Text>
              ))}
            </View>
          </View>

          <View className='article-section'>
            <Text className='article-section__title'>处理步骤</Text>
            <View className='article-list'>
              {detail.steps.map((item, index) => (
                <Text key={item} className='article-chip'>
                  第 {index + 1} 步：{item}
                </Text>
              ))}
            </View>
          </View>

          <View className='article-section'>
            <Text className='article-section__title'>常见误区</Text>
            <View className='article-list'>
              {detail.mistakes.map((item) => (
                <Text key={item} className='article-chip article-chip--warning'>
                  {item}
                </Text>
              ))}
            </View>
          </View>

          {relatedArticles.length ? (
            <View className='article-section'>
              <Text className='article-section__title'>延伸阅读</Text>
              {relatedArticles.map((item) => (
                <View
                  key={item.id}
                  className='article-related'
                  onClick={() => {
                    setArticleId(item.id)
                    void loadData(item.id)
                  }}
                >
                  <Text className='article-related__title'>{item.title}</Text>
                  <Text className='article-related__desc'>{item.summary}</Text>
                  <Text className='article-related__meta'>
                    {item.category} · {item.readMinutes} 分钟
                  </Text>
                </View>
              ))}
            </View>
          ) : null}

          <View className='result-actions'>
            <Button className='result-actions__ghost' onClick={() => Taro.navigateBack()}>
              返回上一页
            </Button>
            <Button className='result-actions__primary' onClick={() => Taro.switchTab({ url: '/pages/guide/index' })}>
              去看权益知识
            </Button>
          </View>
        </>
      ) : null}
    </PageShell>
  )
}
