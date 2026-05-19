import { ChevronLeft, TriangleAlert } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import PhoneFrame from '@/components/PhoneFrame'
import { ErrorState, LoadingState } from '@/components/RequestState'
import { GaugeChart, Pill, PrimaryLink, SectionCard } from '@/components/miniapp-primitives'
import { useApiResource } from '@/hooks/useApiResource'
import { api } from '@/lib/api'

export default function RiskResult() {
  const { resultId = '' } = useParams()
  const { data, loading, error, reload } = useApiResource(() => api.getResult(resultId), [resultId])
  const riskResult = data?.kind === 'risk' ? data : null

  return (
    <PhoneFrame showTabBar={false}>
      {loading && !riskResult ? <LoadingState text="正在加载风险结果..." /> : null}
      {error && !riskResult ? <ErrorState message={error} onRetry={reload} /> : null}
      {!loading && !error && !riskResult ? <ErrorState message="结果类型不匹配" onRetry={reload} /> : null}

      {riskResult ? (
        <>
          <div className="flex items-center justify-between pt-2">
            <Link to="/tests" className="flex h-9 w-9 items-center justify-center rounded-full bg-white shadow-sm">
              <ChevronLeft className="h-4 w-4 text-[#1E2235]" />
            </Link>
            <span className="text-[12px] font-medium text-[#8A90A8]">风险结果</span>
            <span className="w-9" />
          </div>

          <div className="mt-5 rounded-[32px] bg-white p-5 shadow-[0_24px_40px_rgba(16,24,70,0.06)]">
            <div className="flex items-center justify-center gap-2">
              <TriangleAlert className="h-5 w-5 text-[#F5A623]" />
              <h1 className="text-[20px] font-semibold text-[#1E2235]">你的打工风险等级</h1>
            </div>
            <div className="mt-3 flex items-center justify-center gap-2">
              <span className="text-[42px] font-bold text-[#111B53]">{riskResult.title}</span>
              <Pill tone="warning">风险分 {riskResult.score}</Pill>
            </div>
          </div>

          <div className="mt-4">
            <GaugeChart value={riskResult.score} />
          </div>

          <SectionCard title="风险分析" className="mt-4">
            <div className="space-y-3">
              {riskResult.items.map((item) => (
                <div key={item.title} className="flex items-center justify-between rounded-[20px] bg-[#F8F9FD] px-4 py-3">
                  <span className="text-[13px] font-medium text-[#1E2235]">{item.title}</span>
                  <Pill tone={item.tone === 'safe' ? 'light' : 'warning'}>{item.status}</Pill>
                </div>
              ))}
            </div>
          </SectionCard>

          <p className="mt-4 text-[12px] leading-5 text-[#7D849E]">{riskResult.summary}</p>

          <div className="mt-5 flex gap-3">
            <Link to={`/results/${riskResult.id}/detail`} className="flex-1 rounded-full border border-[#DADDF0] bg-white px-4 py-3 text-center text-[13px] font-semibold text-[#1E2235]">
              查看详情
            </Link>
            <div className="flex-1 text-right">
              <PrimaryLink to="/community">分享结果</PrimaryLink>
            </div>
          </div>
        </>
      ) : null}
    </PhoneFrame>
  )
}
