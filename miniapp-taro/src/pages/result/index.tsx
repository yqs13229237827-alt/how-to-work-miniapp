import { useCallback, useState } from 'react'
import { Button, Text, View } from '@tarojs/components'
import Taro, { useLoad } from '@tarojs/taro'
import LoadState from '@/components/load-state'
import PageShell from '@/components/page-shell'
import { getResult } from '@/services/content'
import type { ResultData } from '@/types/content'
import './index.scss'

export default function ResultPage() {
  const [resultId, setResultId] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [result, setResult] = useState<ResultData | null>(null)

  const loadData = useCallback(async (nextResultId: string) => {
    try {
      setLoading(true)
      setError('')
      setResult(await getResult(nextResultId))
    } catch (err) {
      setError(err instanceof Error ? err.message : '结果加载失败')
    } finally {
      setLoading(false)
    }
  }, [])

  useLoad((options) => {
    const nextResultId = options?.resultId || ''
    setResultId(nextResultId)
    if (nextResultId) {
      void loadData(nextResultId)
    } else {
      setLoading(false)
      setError('缺少结果编号')
    }
  })

  return (
    <PageShell title='测试结果' subtitle='结果已接入真实接口，并统一承接到知识内容与详细分析'>
      <LoadState loading={loading} error={error} onRetry={() => loadData(resultId)} />

      {result ? (
        <>
          <View className='result-hero'>
            <Text className='result-hero__caption'>{result.shareTitle}</Text>
            <View className='result-hero__score'>
              <Text className='result-hero__value'>{result.score}</Text>
              <Text className='result-hero__unit'>分</Text>
            </View>
            <Text className='result-hero__title'>{result.title}</Text>
            <Text className='result-hero__summary'>{result.summary}</Text>
          </View>

          {result.kind === 'fish' ? (
            <View className='section-card'>
              <View className='section-card__header'>
                <Text className='section-card__title'>结果画像</Text>
                <Text className='section-card__extra'>五维评分</Text>
              </View>
              {result.metrics.map((metric) => (
                <View key={metric.label} className='metric-row'>
                  <View className='metric-row__header'>
                    <Text className='metric-row__label'>{metric.label}</Text>
                    <Text className='metric-row__value'>{metric.value}</Text>
                  </View>
                  <View className='metric-row__track'>
                    <View className='metric-row__bar' style={{ width: `${metric.value}%` }} />
                  </View>
                </View>
              ))}
              <View className='result-note'>
                <Text className='result-note__title'>摸鱼特写</Text>
                <Text className='result-note__desc'>{result.portrait}</Text>
              </View>
            </View>
          ) : (
            <View className='section-card'>
              <View className='section-card__header'>
                <Text className='section-card__title'>风险分析</Text>
                <Text className='section-card__extra'>优先处理高风险项</Text>
              </View>
              {result.items.map((item) => (
                <View key={item.title} className='risk-row'>
                  <View>
                    <Text className='risk-row__title'>{item.title}</Text>
                    <Text className='risk-row__status'>{item.status}</Text>
                  </View>
                  <Text className={`risk-pill risk-pill--${item.tone}`}>{item.tone === 'danger' ? '优先处理' : item.tone === 'warning' ? '持续关注' : '状态稳定'}</Text>
                </View>
              ))}
            </View>
          )}

          <View className='result-actions'>
            <Button className='result-actions__ghost' onClick={() => Taro.navigateBack()}>
              返回上一页
            </Button>
            <Button
              className='result-actions__primary'
              onClick={() =>
                void Taro.navigateTo({
                  url: `/pages/result-detail/index?resultId=${result.id}`,
                })
              }
            >
              查看详情
            </Button>
          </View>

          <View className='result-actions'>
            <Button className='result-actions__ghost' onClick={() => Taro.switchTab({ url: '/pages/guide/index' })}>
              去看权益知识
            </Button>
            <Button className='result-actions__primary' onClick={() => Taro.switchTab({ url: '/pages/tests/index' })}>
              再测一个
            </Button>
          </View>
        </>
      ) : null}
    </PageShell>
  )
}
