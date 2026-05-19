import { ChevronLeft } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import PhoneFrame from '@/components/PhoneFrame'
import { ErrorState, LoadingState } from '@/components/RequestState'
import { Pill, PrimaryLink, RadarChart, SectionCard } from '@/components/miniapp-primitives'
import { useApiResource } from '@/hooks/useApiResource'
import { api } from '@/lib/api'

export default function FishResult() {
  const { resultId = '' } = useParams()
  const { data, loading, error, reload } = useApiResource(() => api.getResult(resultId), [resultId])
  const fishResult = data?.kind === 'fish' ? data : null

  return (
    <PhoneFrame showTabBar={false}>
      {loading && !fishResult ? <LoadingState text="正在加载测试结果..." /> : null}
      {error && !fishResult ? <ErrorState message={error} onRetry={reload} /> : null}
      {!loading && !error && !fishResult ? <ErrorState message="结果类型不匹配" onRetry={reload} /> : null}

      {fishResult ? (
        <>
          <div className="flex items-center justify-between pt-2">
            <Link to="/tests/fish-index" className="flex h-9 w-9 items-center justify-center rounded-full bg-white shadow-sm">
              <ChevronLeft className="h-4 w-4 text-[#1E2235]" />
            </Link>
            <span className="text-[12px] font-medium text-[#8A90A8]">测试结果</span>
            <span className="w-9" />
          </div>

          <div className="mt-5 rounded-[32px] bg-white p-5 text-center shadow-[0_24px_40px_rgba(16,24,70,0.06)]">
            <h1 className="text-[18px] font-semibold text-[#1E2235]">你的摸鱼指数</h1>
            <div className="mt-3 flex items-end justify-center gap-1 text-[#111B53]">
              <span className="text-6xl font-bold leading-none">{fishResult.score}</span>
              <span className="pb-1 text-[22px]">分</span>
            </div>
            <div className="mt-3 flex items-center justify-center gap-2">
              <Pill>{fishResult.title}</Pill>
              <span className="text-[12px] text-[#8A90A8]">{fishResult.summary}</span>
            </div>
          </div>

          <SectionCard className="mt-4">
            <RadarChart metrics={[...fishResult.metrics]} />
          </SectionCard>

          <SectionCard title="你的摸鱼特写" className="mt-4">
            <p className="text-[13px] leading-6 text-[#69708A]">{fishResult.portrait}</p>
          </SectionCard>

          <div className="mt-5 flex gap-3">
            <Link to={`/results/${fishResult.id}/detail`} className="flex-1 rounded-full border border-[#DADDF0] bg-white px-4 py-3 text-center text-[13px] font-semibold text-[#1E2235]">
              保存图片
            </Link>
            <div className="flex-1 text-right">
              <PrimaryLink to="/community">分享好友</PrimaryLink>
            </div>
          </div>
        </>
      ) : null}
    </PhoneFrame>
  )
}
