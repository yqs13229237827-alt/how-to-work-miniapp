import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import PhoneFrame from '@/components/PhoneFrame'
import { ErrorState, LoadingState } from '@/components/RequestState'
import { Pill, PrimaryLink, SectionCard } from '@/components/miniapp-primitives'
import { useApiResource } from '@/hooks/useApiResource'
import { api } from '@/lib/api'
import { buildCheckinShareDraft, saveCheckinShareDraft } from '@/lib/checkin-share'
import type { CheckinAvoidTopic, CheckinBusyLevel, CheckinMoodState, CheckinMoyuAction, SubmitCheckinInput } from '../../shared/types'

const moodOptions: Array<{ value: CheckinMoodState; label: string; emoji: string }> = [
  { value: 'energetic', label: '元气满满', emoji: '⚡' },
  { value: 'steady', label: '正常打工', emoji: '🙂' },
  { value: 'slacking', label: '摸鱼边缘', emoji: '🫠' },
  { value: 'drained', label: '灵魂出走', emoji: '🥲' },
]

const busyOptions: Array<{ value: CheckinBusyLevel; label: string }> = [
  { value: 'chill', label: '很闲' },
  { value: 'normal', label: '正常' },
  { value: 'busy', label: '有点忙' },
  { value: 'overloaded', label: '爆炸忙' },
]

const avoidOptions: Array<{ value: CheckinAvoidTopic; label: string }> = [
  { value: 'meeting', label: '开会' },
  { value: 'report', label: '汇报' },
  { value: 'communication', label: '沟通' },
  { value: 'document', label: '文档/PPT' },
  { value: 'leader', label: '领导消息' },
]

const moyuOptions: Array<{ value: CheckinMoyuAction; label: string }> = [
  { value: 'scrolling', label: '刷手机' },
  { value: 'staring', label: '发呆' },
  { value: 'pretend-busy', label: '假装很忙' },
  { value: 'fake-learning', label: '认真摸鱼式学习' },
  { value: 'no-slack', label: '没摸，纯牛马' },
]

export default function Checkin() {
  const { data, loading, error, reload } = useApiResource(() => api.getCheckinOverview(), [])
  const [form, setForm] = useState<SubmitCheckinInput>({
    moodState: 'steady',
    busyLevel: 'normal',
    avoidTopic: 'meeting',
    moyuAction: 'pretend-busy',
  })
  const [submitting, setSubmitting] = useState(false)
  const [submitMessage, setSubmitMessage] = useState<string | null>(null)
  const [shareMessage, setShareMessage] = useState<string | null>(null)

  const activeRecord = useMemo(() => data?.latestRecord ?? null, [data])
  const shareDraft = useMemo(() => (activeRecord ? buildCheckinShareDraft(activeRecord) : null), [activeRecord])

  useEffect(() => {
    if (shareDraft) {
      saveCheckinShareDraft(shareDraft)
    }
  }, [shareDraft])

  async function handleCopyShare() {
    if (!shareDraft) {
      return
    }

    try {
      await navigator.clipboard.writeText(`${shareDraft.title}\n${shareDraft.content}\n${shareDraft.topic}`)
      setShareMessage('分享文案已复制，可以直接发到群聊或广场。')
    } catch {
      setShareMessage('当前环境不支持自动复制，请手动截图或复制。')
    }
  }

  async function handleSubmit() {
    setSubmitting(true)
    setSubmitMessage(null)

    try {
      const result = await api.submitCheckin(form)
      setSubmitMessage(`打卡完成，连续 ${result.streakDays} 天，累计积分 ${result.points}`)
      reload()
    } catch (nextError) {
      setSubmitMessage(nextError instanceof Error ? nextError.message : '摸鱼打卡失败')
    } finally {
      setSubmitting(false)
    }
  }

  function renderChoiceGroup<T extends string>(
    title: string,
    options: Array<{ value: T; label: string; emoji?: string }>,
    selected: T,
    onSelect: (value: T) => void,
  ) {
    return (
      <SectionCard title={title}>
        <div className='flex flex-wrap gap-2'>
          {options.map((option) => {
            const active = option.value === selected

            return (
              <button
                key={option.value}
                type='button'
                onClick={() => onSelect(option.value)}
                className={`rounded-full px-4 py-2 text-[12px] font-semibold transition ${
                  active ? 'bg-[#7B61FF] text-white shadow-[0_14px_28px_rgba(123,97,255,0.22)]' : 'bg-[#F3F5FC] text-[#4E5674]'
                }`}
              >
                {option.emoji ? `${option.emoji} ` : ''}
                {option.label}
              </button>
            )
          })}
        </div>
      </SectionCard>
    )
  }

  return (
    <PhoneFrame>
      {loading && !data ? <LoadingState text='正在加载摸鱼打卡...' /> : null}
      {error && !data ? <ErrorState message={error} onRetry={reload} /> : null}

      {data ? (
        <>
          <div className='rounded-[30px] bg-[radial-gradient(circle_at_top_left,#4A5DE0_0%,#1A2C88_48%,#0D1B59_100%)] p-5 text-white shadow-[0_24px_48px_rgba(16,29,97,0.22)]'>
            <p className='text-[12px] text-white/70'>摸鱼打卡</p>
            <h1 className='mt-2 text-[26px] font-semibold'>今天适合怎么打工？</h1>
            <p className='mt-2 text-[12px] leading-6 text-white/75'>{data.todayStatusSubtitle}</p>
            <div className='mt-4 flex flex-wrap gap-2'>
              <Pill tone='dark'>连续 {data.currentStreak} 天</Pill>
              <Pill tone='dark'>周均 {data.weeklyAverageScore} 分</Pill>
              <Pill tone='dark'>{data.todayStatusTitle}</Pill>
            </div>
            <p className='mt-4 text-[12px] text-white/70'>{data.rewardProgressText}</p>
          </div>

          {!data.checkedInToday ? (
            <>
              {renderChoiceGroup('今天的工作状态', moodOptions, form.moodState, (value) =>
                setForm((current) => ({ ...current, moodState: value })),
              )}
              {renderChoiceGroup('今天的忙碌程度', busyOptions, form.busyLevel, (value) =>
                setForm((current) => ({ ...current, busyLevel: value })),
              )}
              {renderChoiceGroup('今天最想逃避的事', avoidOptions, form.avoidTopic, (value) =>
                setForm((current) => ({ ...current, avoidTopic: value })),
              )}
              {renderChoiceGroup('今天的摸鱼动作', moyuOptions, form.moyuAction, (value) =>
                setForm((current) => ({ ...current, moyuAction: value })),
              )}

              {submitMessage ? <p className='text-[12px] text-[#3E9966]'>{submitMessage}</p> : null}

              <button
                type='button'
                onClick={handleSubmit}
                disabled={submitting}
                className='w-full rounded-full bg-gradient-to-r from-[#7B61FF] to-[#8F79FF] px-5 py-3 text-[14px] font-semibold text-white shadow-[0_18px_36px_rgba(123,97,255,0.28)] disabled:opacity-60'
              >
                {submitting ? '打卡中...' : '完成今日摸鱼打卡'}
              </button>
            </>
          ) : null}

          {activeRecord && shareDraft ? (
            <>
              <SectionCard title='今日结果' extra={`${activeRecord.score} 分`}>
                <div className='space-y-3'>
                  <div className='rounded-[22px] bg-[#F7F8FD] p-4'>
                    <p className='text-[13px] font-semibold text-[#1E2235]'>{activeRecord.tag}</p>
                    <p className='mt-2 text-[12px] leading-6 text-[#69708A]'>{activeRecord.summary}</p>
                  </div>
                  <div className='rounded-[22px] bg-[#FFF9F2] p-4'>
                    <p className='text-[13px] font-semibold text-[#1E2235]'>今天建议</p>
                    <p className='mt-2 text-[12px] leading-6 text-[#69708A]'>{activeRecord.suggestion}</p>
                  </div>
                </div>
              </SectionCard>

              <SectionCard title='下一步建议' extra='继续承接'>
                <div className='flex gap-3'>
                  <PrimaryLink to={`/tests/${activeRecord.recommendedTestId}`}>去做趣味测试</PrimaryLink>
                  <PrimaryLink to='/tools' inverted>
                    去看打工指南
                  </PrimaryLink>
                </div>
              </SectionCard>

              <SectionCard title='今日分享卡' extra='适合截图发广场'>
                <div className='space-y-3'>
                  <div className='overflow-hidden rounded-[28px] bg-[linear-gradient(135deg,#7B61FF_0%,#4A5DE0_52%,#111F65_100%)] p-5 text-white shadow-[0_24px_48px_rgba(41,51,134,0.22)]'>
                    <div className='flex items-start justify-between gap-4'>
                      <div>
                        <p className='text-[12px] text-white/70'>摸鱼打卡日签</p>
                        <p className='mt-2 text-[24px] font-semibold'>{shareDraft.tag}</p>
                      </div>
                      <div className='rounded-[20px] bg-white/12 px-4 py-3 text-right'>
                        <p className='text-[11px] text-white/65'>今日摸鱼值</p>
                        <p className='mt-1 text-[24px] font-semibold'>{shareDraft.score}</p>
                      </div>
                    </div>
                    <div className='mt-4 rounded-[22px] bg-white/10 p-4'>
                      <p className='text-[12px] font-semibold text-white/90'>状态摘要</p>
                      <p className='mt-2 text-[12px] leading-6 text-white/78'>{shareDraft.summary}</p>
                    </div>
                    <div className='mt-3 rounded-[22px] bg-white/10 p-4'>
                      <p className='text-[12px] font-semibold text-white/90'>今日建议</p>
                      <p className='mt-2 text-[12px] leading-6 text-white/78'>{shareDraft.suggestion}</p>
                    </div>
                    <div className='mt-4 flex items-center justify-between'>
                      <span className='rounded-full bg-white/12 px-3 py-1 text-[11px] font-semibold text-white'>{shareDraft.topic}</span>
                      <span className='text-[24px]'>{shareDraft.cover}</span>
                    </div>
                  </div>
                  <div className='rounded-[22px] bg-[#F7F8FD] p-4'>
                    <p className='text-[12px] font-semibold text-[#1E2235]'>推荐文案</p>
                    <p className='mt-2 text-[12px] leading-6 text-[#69708A]'>{shareDraft.content}</p>
                  </div>
                  {shareMessage ? <p className='text-[12px] text-[#3E9966]'>{shareMessage}</p> : null}
                  <div className='flex gap-3'>
                    <button
                      type='button'
                      onClick={handleCopyShare}
                      className='inline-flex items-center justify-center rounded-full border border-[#D8DDF5] bg-white px-4 py-2 text-[12px] font-semibold text-[#4A56A8]'
                    >
                      复制文案
                    </button>
                    <PrimaryLink to='/community'>去摸鱼广场</PrimaryLink>
                    <PrimaryLink to='/calendar' inverted>
                      去看摸鱼日历
                    </PrimaryLink>
                  </div>
                  <div className='flex gap-3'>
                    <PrimaryLink to='/profile' inverted>
                      去看我的资产
                    </PrimaryLink>
                  </div>
                </div>
              </SectionCard>
            </>
          ) : null}

          <SectionCard title='最近 7 天' extra='摸鱼趋势'>
            <div className='grid grid-cols-7 gap-2'>
              {data.history.map((item) => (
                <div key={item.date} className='rounded-[18px] bg-white p-2 text-center shadow-[0_12px_24px_rgba(16,24,70,0.06)]'>
                  <p className='text-[10px] text-[#8A90A8]'>{item.date}</p>
                  <p className='mt-2 text-[14px] font-semibold text-[#1E2235]'>{item.score}</p>
                  <p className='mt-1 text-[9px] leading-4 text-[#7B61FF]'>{item.tag}</p>
                </div>
              ))}
            </div>
          </SectionCard>

          <Link to='/tools' className='block rounded-[24px] bg-white p-4 shadow-[0_18px_36px_rgba(16,24,70,0.06)]'>
            <p className='text-[14px] font-semibold text-[#1E2235]'>打工指南承接</p>
            <p className='mt-2 text-[12px] leading-6 text-[#69708A]'>根据今天的打卡结果，看对应文章、模板和建议动作。</p>
          </Link>
        </>
      ) : null}
    </PhoneFrame>
  )
}
