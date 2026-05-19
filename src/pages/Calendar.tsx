import { ChevronLeft } from 'lucide-react'
import { Link } from 'react-router-dom'
import PhoneFrame from '@/components/PhoneFrame'
import { ErrorState, LoadingState } from '@/components/RequestState'
import { Pill, SectionCard } from '@/components/miniapp-primitives'
import { useApiResource } from '@/hooks/useApiResource'
import { api } from '@/lib/api'
import type { CheckinAvoidTopic, CheckinBusyLevel, CheckinMoodState } from '../../shared/types'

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

export default function Calendar() {
  const { data, loading, error, reload } = useApiResource(() => api.getCheckinCalendar(), [])

  return (
    <PhoneFrame>
      <div className='flex items-center gap-3 pt-2'>
        <Link to='/profile' className='flex h-9 w-9 items-center justify-center rounded-full bg-white shadow-sm'>
          <ChevronLeft className='h-4 w-4 text-[#1E2235]' />
        </Link>
        <div>
          <h1 className='text-[22px] font-semibold text-[#1E2235]'>摸鱼日历</h1>
          <p className='text-[12px] text-[#8A90A8]'>把连续打卡变成可回看的状态资产</p>
        </div>
      </div>

      {loading && !data ? <div className='mt-4'><LoadingState text='正在加载摸鱼日历...' /></div> : null}
      {error && !data ? <div className='mt-4'><ErrorState message={error} onRetry={reload} /></div> : null}

      {data ? (
        <>
          <div className='mt-4 grid grid-cols-3 gap-3'>
            <div className='rounded-[24px] bg-[#0F1C60] p-4 text-white shadow-[0_24px_48px_rgba(15,28,96,0.18)]'>
              <p className='text-[12px] text-white/65'>累计记录</p>
              <p className='mt-2 text-[28px] font-bold'>{data.totalDays} 天</p>
            </div>
            <div className='rounded-[24px] bg-white p-4 shadow-[0_20px_40px_rgba(16,24,70,0.06)]'>
              <p className='text-[12px] text-[#8A90A8]'>平均摸鱼值</p>
              <p className='mt-2 text-[28px] font-bold text-[#1E2235]'>{data.averageScore}</p>
            </div>
            <div className='rounded-[24px] bg-white p-4 shadow-[0_20px_40px_rgba(16,24,70,0.06)]'>
              <p className='text-[12px] text-[#8A90A8]'>最高频标签</p>
              <p className='mt-2 text-[18px] font-bold text-[#1E2235]'>{data.strongestTag}</p>
            </div>
          </div>

          <SectionCard title='最近 30 天分布' extra='越高越想摸'>
            <div className='grid grid-cols-5 gap-2'>
              {data.entries.map((entry) => (
                <div key={entry.date} className='rounded-[18px] bg-[#F7F8FD] p-2 text-center'>
                  <p className='text-[10px] text-[#8A90A8]'>{entry.date.slice(5)}</p>
                  <p className='mt-2 text-[15px] font-semibold text-[#1E2235]'>{entry.score}</p>
                  <p className='mt-1 text-[9px] leading-4 text-[#7B61FF]'>{entry.tag}</p>
                </div>
              ))}
            </div>
          </SectionCard>

          <SectionCard title='状态时间线' extra='按日回看'>
            <div className='space-y-3'>
              {data.entries.map((entry) => (
                <div key={entry.date} className='rounded-[24px] bg-white p-4 shadow-[0_18px_36px_rgba(16,24,70,0.06)]'>
                  <div className='flex items-start justify-between gap-3'>
                    <div>
                      <p className='text-[13px] font-semibold text-[#1E2235]'>{entry.tag}</p>
                      <p className='mt-1 text-[11px] text-[#8A90A8]'>{entry.date}</p>
                    </div>
                    <Pill>{entry.score} 分</Pill>
                  </div>
                  <div className='mt-3 flex flex-wrap gap-2'>
                    <Pill tone='warning'>{moodLabel[entry.moodState]}</Pill>
                    <Pill>{busyLabel[entry.busyLevel]}</Pill>
                    <Pill>{avoidLabel[entry.avoidTopic]}</Pill>
                  </div>
                  <p className='mt-3 text-[12px] leading-6 text-[#69708A]'>{entry.summary}</p>
                  <div className='mt-3 rounded-[18px] bg-[#F7F8FD] p-3'>
                    <p className='text-[11px] font-semibold text-[#1E2235]'>当天建议</p>
                    <p className='mt-1 text-[12px] leading-6 text-[#69708A]'>{entry.suggestion}</p>
                  </div>
                </div>
              ))}
            </div>
          </SectionCard>
        </>
      ) : null}
    </PhoneFrame>
  )
}
