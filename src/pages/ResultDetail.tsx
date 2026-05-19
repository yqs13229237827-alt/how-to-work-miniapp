import { ChevronLeft } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import PhoneFrame from '@/components/PhoneFrame'
import { ErrorState, LoadingState } from '@/components/RequestState'
import { DetailRow } from '@/components/miniapp-primitives'
import { useApiResource } from '@/hooks/useApiResource'
import { api } from '@/lib/api'

export default function ResultDetail() {
  const { resultId = '' } = useParams()
  const { data, loading, error, reload } = useApiResource(() => api.getResultDetail(resultId), [resultId])
  const backLink = resultId.startsWith('risk') ? `/results/risk/${resultId}` : `/results/fish/${resultId}`

  return (
    <PhoneFrame showTabBar={false}>
      <div className="flex items-center gap-3 pt-2">
        <Link to={backLink} className="flex h-9 w-9 items-center justify-center rounded-full bg-white shadow-sm">
          <ChevronLeft className="h-4 w-4 text-[#1E2235]" />
        </Link>
        <div>
          <h1 className="text-[22px] font-semibold text-[#1E2235]">结果详情</h1>
          <p className="text-[12px] text-[#8A90A8]">逐项建议与解释</p>
        </div>
      </div>

      {loading && !data ? <div className="mt-4"><LoadingState text="正在加载详情..." /></div> : null}
      {error && !data ? <div className="mt-4"><ErrorState message={error} onRetry={reload} /></div> : null}

      {data ? (
        <div className="mt-4 space-y-3">
          {data.sections.map((item) => (
            <DetailRow key={item.title} {...item} />
          ))}
        </div>
      ) : null}
    </PhoneFrame>
  )
}
