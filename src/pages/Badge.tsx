import { ChevronLeft, Sparkles } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import PhoneFrame from '@/components/PhoneFrame'
import { ErrorState, LoadingState } from '@/components/RequestState'
import { Pill, PrimaryLink } from '@/components/miniapp-primitives'
import { useApiResource } from '@/hooks/useApiResource'
import { api } from '@/lib/api'

export default function Badge() {
  const { badgeId = '' } = useParams()
  const { data, loading, error, reload } = useApiResource(() => api.getBadge(badgeId), [badgeId])

  return (
    <PhoneFrame showTabBar={false} dark>
      {loading && !data ? <LoadingState text="正在加载勋章信息..." /> : null}
      {error && !data ? <ErrorState message={error} onRetry={reload} /> : null}

      {data ? (
        <div className="pt-2 text-white">
          <div className="flex items-center justify-between">
            <Link to="/results/fish/fish-82" className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10">
              <ChevronLeft className="h-4 w-4 text-white" />
            </Link>
            <Sparkles className="h-5 w-5 text-[#FFD66B]" />
          </div>

          <div className="mt-8 text-center">
            <p className="text-[13px] text-white/65">你的工作等级</p>
            <h1 className="mt-2 text-[38px] font-bold">
              {data.level} {data.title}
            </h1>
            <p className="mt-3 text-[13px] leading-6 text-white/75">{data.description}</p>
          </div>

          <div className="mx-auto mt-8 flex h-56 w-56 items-center justify-center rounded-full bg-[radial-gradient(circle,#FFDE73_0%,#F6B93B_40%,#6D4AF7_75%,rgba(255,255,255,0.08)_100%)] shadow-[0_30px_60px_rgba(0,0,0,0.28)]">
            <div className="flex h-40 w-40 items-center justify-center rounded-full border border-white/25 bg-[#111D69] text-[84px]">⭐</div>
          </div>

          <div className="mt-7 rounded-[28px] bg-white/8 p-4 backdrop-blur">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[12px] text-white/60">综合得分</p>
                <p className="mt-1 text-[22px] font-semibold">{data.score} / 100</p>
              </div>
              <Pill tone="dark">奖励 {data.rewardPoints} 积分</Pill>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {data.skills.map((skill) => (
                <Pill key={skill} tone="dark">{skill}</Pill>
              ))}
            </div>
          </div>

          <div className="mt-6 flex gap-3">
            <div className="flex-1 rounded-full border border-white/20 px-4 py-3 text-center text-[13px] font-semibold text-white">分享朋友</div>
            <div className="flex-1 text-right">
              <PrimaryLink to="/community" inverted>
                查看晋升建议
              </PrimaryLink>
            </div>
          </div>
        </div>
      ) : null}
    </PhoneFrame>
  )
}
