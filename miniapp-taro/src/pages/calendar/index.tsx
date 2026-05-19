import { useCallback, useState } from 'react'
import { Text, View } from '@tarojs/components'
import Taro, { useDidShow, usePullDownRefresh } from '@tarojs/taro'
import LoadState from '@/components/load-state'
import PageShell from '@/components/page-shell'
import { getCheckinCalendar } from '@/services/content'
import type { CheckinAvoidTopic, CheckinBusyLevel, CheckinCalendarData, CheckinMoodState } from '@/types/content'
import './index.scss'

const moodLabel: Record<CheckinMoodState, string> = {
  energetic: '元气满满',
  steady: '正常打工',
  slacking: '摸鱼边缘',
  drained: '灵魂出走',
}

const busyLabel: Record<CheckinBusyLevel, string> = {
  chill: '很闲',
  normal: '正常',
  busy: '有点忙',
  overloaded: '爆炸忙',
}

const avoidLabel: Record<CheckinAvoidTopic, string> = {
  meeting: '开会',
  report: '汇报',
  communication: '沟通',
  document: '文档/PPT',
  leader: '领导消息',
}

export default function CalendarPage() {
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [payload, setPayload] = useState<CheckinCalendarData | null>(null)

  const loadData = useCallback(async () => {
    try {
      setLoading(true)
      setError('')
      setPayload(await getCheckinCalendar())
    } catch (err) {
      setError(err instanceof Error ? err.message : '摸鱼日历加载失败')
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

  return (
    <PageShell title='摸鱼日历' subtitle='把连续打卡变成可回看的状态资产'>
      <LoadState loading={loading} error={error} onRetry={loadData} />

      {payload ? (
        <>
          <View className='calendar-top-grid'>
            <View className='calendar-metric calendar-metric--dark'>
              <Text className='calendar-metric__label'>累计记录</Text>
              <Text className='calendar-metric__value'>{payload.totalDays} 天</Text>
            </View>
            <View className='calendar-metric'>
              <Text className='calendar-metric__label'>平均摸鱼值</Text>
              <Text className='calendar-metric__value calendar-metric__value--dark'>{payload.averageScore}</Text>
            </View>
            <View className='calendar-metric'>
              <Text className='calendar-metric__label'>最高频标签</Text>
              <Text className='calendar-metric__value calendar-metric__value--small'>{payload.strongestTag}</Text>
            </View>
          </View>

          <View className='section-card'>
            <View className='section-card__header'>
              <Text className='section-card__title'>最近 30 天分布</Text>
              <Text className='section-card__extra'>越高越想摸</Text>
            </View>
            <View className='calendar-grid'>
              {payload.entries.map((entry) => (
                <View key={entry.date} className='calendar-day'>
                  <Text className='calendar-day__date'>{entry.date.slice(5)}</Text>
                  <Text className='calendar-day__score'>{entry.score}</Text>
                  <Text className='calendar-day__tag'>{entry.tag}</Text>
                </View>
              ))}
            </View>
          </View>

          <View className='section-card'>
            <View className='section-card__header'>
              <Text className='section-card__title'>状态时间线</Text>
              <Text className='section-card__extra'>按日回看</Text>
            </View>
            {payload.entries.map((entry) => (
              <View key={entry.date} className='timeline-card'>
                <View className='timeline-card__header'>
                  <View>
                    <Text className='timeline-card__title'>{entry.tag}</Text>
                    <Text className='timeline-card__meta'>{entry.date}</Text>
                  </View>
                  <Text className='timeline-card__score'>{entry.score} 分</Text>
                </View>
                <View className='timeline-card__tags'>
                  <Text className='timeline-chip timeline-chip--warning'>{moodLabel[entry.moodState]}</Text>
                  <Text className='timeline-chip'>{busyLabel[entry.busyLevel]}</Text>
                  <Text className='timeline-chip'>{avoidLabel[entry.avoidTopic]}</Text>
                </View>
                <Text className='timeline-card__desc'>{entry.summary}</Text>
                <View className='timeline-card__suggestion'>
                  <Text className='timeline-card__suggestion-title'>当天建议</Text>
                  <Text className='timeline-card__suggestion-desc'>{entry.suggestion}</Text>
                </View>
              </View>
            ))}
          </View>
        </>
      ) : null}
    </PageShell>
  )
}
