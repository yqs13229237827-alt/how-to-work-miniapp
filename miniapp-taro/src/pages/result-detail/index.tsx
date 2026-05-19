import { useCallback, useState } from 'react'
import { Button, Text, View } from '@tarojs/components'
import Taro, { useLoad } from '@tarojs/taro'
import LoadState from '@/components/load-state'
import PageShell from '@/components/page-shell'
import { getResultDetail } from '@/services/content'
import type { ResultDetailData } from '@/types/content'
import './index.scss'

export default function ResultDetailPage() {
  const [resultId, setResultId] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [detail, setDetail] = useState<ResultDetailData | null>(null)

  const loadData = useCallback(async (nextResultId: string) => {
    try {
      setLoading(true)
      setError('')
      setDetail(await getResultDetail(nextResultId))
    } catch (err) {
      setError(err instanceof Error ? err.message : '详情加载失败')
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
    <PageShell title='结果详情' subtitle='逐项解释、原因和建议都来自真实接口'>
      <LoadState loading={loading} error={error} onRetry={() => loadData(resultId)} />

      {detail ? (
        <>
          {detail.sections.map((section) => (
            <View key={section.title} className='detail-card'>
              <View className='detail-card__header'>
                <Text className='detail-card__title'>{section.title}</Text>
                <Text className='detail-card__level'>{section.level}</Text>
              </View>
              <Text className='detail-card__desc'>{section.description}</Text>
              <View className='detail-card__suggestion'>
                <Text className='detail-card__suggestion-title'>建议动作</Text>
                <Text className='detail-card__suggestion-text'>{section.suggestion}</Text>
              </View>
            </View>
          ))}

          <View className='detail-actions'>
            <Button className='detail-actions__ghost' onClick={() => Taro.navigateBack()}>
              返回结果页
            </Button>
            <Button className='detail-actions__primary' onClick={() => Taro.switchTab({ url: '/pages/guide/index' })}>
              去看指南
            </Button>
          </View>
        </>
      ) : null}
    </PageShell>
  )
}
