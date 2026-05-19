import { Bell, Bookmark, Medal, NotebookTabs, Settings } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import PhoneFrame from '@/components/PhoneFrame'
import { ErrorState, LoadingState } from '@/components/RequestState'
import { Pill, RowLink } from '@/components/miniapp-primitives'
import { useApiResource } from '@/hooks/useApiResource'
import { api } from '@/lib/api'

export default function Profile() {
  const navigate = useNavigate()
  const { data, loading, error, reload } = useApiResource(() => api.getProfile(), [])

  const quickCards = data
    ? [
        { label: '累计打卡', value: data.totalCheckins, icon: NotebookTabs, color: 'bg-[#EEF3FF] text-[#4D7DFF]' },
        { label: '我的勋章', value: data.badges, icon: Medal, color: 'bg-[#FFF2E5] text-[#F39A2D]' },
        { label: '我的收藏', value: data.favorites, icon: Bookmark, color: 'bg-[#EEF8EF] text-[#4DA56A]' },
        { label: '消息提醒', value: data.notifications, icon: Bell, color: 'bg-[#F4EEFF] text-[#7B61FF]' },
      ]
    : []

  return (
    <PhoneFrame>
      {loading && !data ? <LoadingState text="正在加载个人信息..." /> : null}
      {error && !data ? <ErrorState message={error} onRetry={reload} /> : null}

      {data ? (
        <>
          <div className="-mx-4 -mt-3 rounded-b-[36px] bg-[radial-gradient(circle_at_top,#394CCB_0%,#182A81_42%,#0D1B59_100%)] px-4 pb-6 pt-3 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[12px] text-white/65">个人中心</p>
                <h1 className="mt-1 text-[24px] font-semibold">{data.name}</h1>
                <p className="text-[12px] text-white/70">{data.memberId}</p>
              </div>
              <div className="flex h-16 w-16 items-center justify-center rounded-[26px] bg-white/12 text-4xl">🦭</div>
            </div>

            <div className="mt-5 flex items-center gap-3">
              <Pill tone="dark">连续打卡 {data.streakDays} 天</Pill>
              <Pill tone="dark">积分 {data.points}</Pill>
              <Pill tone="dark">{data.currentTag}</Pill>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-4 gap-3">
            {quickCards.map((item) => {
              const Icon = item.icon
              return (
                <div key={item.label} className="rounded-[22px] bg-white p-3 text-center shadow-[0_18px_36px_rgba(16,24,70,0.06)]">
                  <div className={`mx-auto flex h-11 w-11 items-center justify-center rounded-[18px] ${item.color}`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <p className="mt-2 text-[13px] font-semibold text-[#1E2235]">{item.value}</p>
                  <p className="mt-1 text-[10px] text-[#8A90A8]">{item.label}</p>
                </div>
              )
            })}
          </div>

          <div className="mt-4 rounded-[24px] bg-white p-4 shadow-[0_18px_36px_rgba(16,24,70,0.06)]">
            <p className="text-[12px] text-[#8A90A8]">本周状态</p>
            <p className="mt-2 text-[24px] font-semibold text-[#1E2235]">周均摸鱼值 {data.weeklyAverageScore} 分</p>
            <p className="mt-2 text-[12px] leading-5 text-[#69708A]">你当前的常驻标签是“{data.currentTag}”，建议继续通过摸鱼打卡维持连续记录，再决定是否去做趣味测试或查看指南。</p>
          </div>

          <div className="mt-4 space-y-3">
            <RowLink title="摸鱼日历" subtitle="查看每日打卡、标签变化和本周曲线" onClick={() => navigate('/calendar')} />
            <RowLink title="积分中心" subtitle="摸鱼打卡、分享与完成测试都可累计奖励" />
            <RowLink title="通知好友" subtitle="转发摸鱼结果或测试卡片，带动新用户进入" />
            <RowLink title="设置" subtitle="页面主题、推送提醒和隐私设置" />
            <RowLink title="帮助与反馈" subtitle="问题收集、建议反馈与常见问题" />
          </div>

          <button type="button" className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#D7DBF0] bg-white px-4 py-3 text-[13px] font-semibold text-[#1E2235] shadow-[0_18px_36px_rgba(16,24,70,0.06)]">
            <Settings className="h-4 w-4 text-[#7B61FF]" /> 管理账号设置
          </button>
        </>
      ) : null}
    </PhoneFrame>
  )
}
