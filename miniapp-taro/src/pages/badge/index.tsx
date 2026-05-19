import { useCallback, useState } from 'react'
import { Button, Text, View } from '@tarojs/components'
import Taro, { useLoad } from '@tarojs/taro'
import LoadState from '@/components/load-state'
import PageShell from '@/components/page-shell'
import { getBadge } from '@/services/content'
import type { BadgeInfo } from '@/types/content'
import './index.scss'

export default function BadgePage() {
  const [badgeId, setBadgeId] = useState('ace-worker')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [badge, setBadge] = useState<BadgeInfo | null>(null)

  const loadData = useCallback(async (nextBadgeId: string) => {
    try {
      setLoading(true)
      setError('')
      setBadge(await getBadge(nextBadgeId))
    } catch (err) {
      setError(err instanceof Error ? err.message : '勋章加载失败')
    } finally {
      setLoading(false)
    }
  }, [])

  useLoad((options) => {
    const nextBadgeId = options?.badgeId || 'ace-worker'
    setBadgeId(nextBadgeId)
    void loadData(nextBadgeId)
  })

  return (
    <PageShell title='工作勋章' subtitle='你的等级、积分与能力标签都已经迁到小程序'>
      <LoadState loading={loading} error={error} onRetry={() => loadData(badgeId)} />

      {badge ? (
        <>
          <View className='badge-hero'>
            <Text className='badge-hero__caption'>你的工作等级</Text>
            <Text className='badge-hero__title'>
              {badge.level} {badge.title}
            </Text>
            <Text className='badge-hero__desc'>{badge.description}</Text>
            <View className='badge-hero__medal'>⭐</View>
          </View>

          <View className='badge-panel'>
            <View className='badge-panel__row'>
              <View>
                <Text className='badge-panel__label'>综合得分</Text>
                <Text className='badge-panel__value'>{badge.score} / 100</Text>
              </View>
              <Text className='badge-chip'>奖励 {badge.rewardPoints} 积分</Text>
            </View>

            <View className='badge-skills'>
              {badge.skills.map((skill) => (
                <Text key={skill} className='badge-chip badge-chip--dark'>
                  {skill}
                </Text>
              ))}
            </View>
          </View>

          <View className='badge-actions'>
            <Button className='badge-actions__ghost' onClick={() => Taro.navigateTo({ url: '/pages/community/index' })}>
              去社区分享
            </Button>
            <Button className='badge-actions__primary' onClick={() => Taro.switchTab({ url: '/pages/guide/index' })}>
              查看晋升建议
            </Button>
          </View>
        </>
      ) : null}
    </PageShell>
  )
}
