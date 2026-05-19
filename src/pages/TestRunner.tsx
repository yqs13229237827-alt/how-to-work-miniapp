import { useState } from 'react'
import { ChevronLeft } from 'lucide-react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import PhoneFrame from '@/components/PhoneFrame'
import { ErrorState, LoadingState } from '@/components/RequestState'
import { QuestionOptionCard } from '@/components/miniapp-primitives'
import { useApiResource } from '@/hooks/useApiResource'
import { api } from '@/lib/api'
import { useMiniappStore } from '@/store/useMiniappStore'

export default function TestRunner() {
  const { testId = '' } = useParams()
  const navigate = useNavigate()
  const { data, loading, error, reload } = useApiResource(() => api.getTestQuestion(testId), [testId])
  const selected = useMiniappStore((state) => (data ? state.answers[data.id] : undefined))
  const setAnswer = useMiniappStore((state) => state.setAnswer)
  const resetAnswers = useMiniappStore((state) => state.resetAnswers)
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)

  async function handleSubmit() {
    if (!data || !selected) {
      return
    }

    setSubmitting(true)
    setSubmitError(null)

    try {
      const result = await api.submitTest(testId, {
        [data.id]: selected,
      })

      resetAnswers()
      navigate(result.resultKind === 'risk' ? `/results/risk/${result.resultId}` : `/results/fish/${result.resultId}`)
    } catch (nextError) {
      setSubmitError(nextError instanceof Error ? nextError.message : '提交失败')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <PhoneFrame showTabBar={false}>
      {loading && !data ? <LoadingState text="正在加载题目..." /> : null}
      {error && !data ? <ErrorState message={error} onRetry={reload} /> : null}

      {data ? (
        <>
          <div className="flex items-center justify-between pt-2">
            <Link to="/tests" className="flex h-9 w-9 items-center justify-center rounded-full bg-white shadow-sm">
              <ChevronLeft className="h-4 w-4 text-[#1E2235]" />
            </Link>
            <div className="mx-4 flex h-2 flex-1 items-center rounded-full bg-[#EAECF7]">
              <div className="h-full rounded-full bg-gradient-to-r from-[#7B61FF] to-[#A89CFF]" style={{ width: `${data.progress * 100}%` }} />
            </div>
            <span className="text-[11px] text-[#8A90A8]">
              {data.step} / {data.totalSteps}
            </span>
          </div>

          <div className="mt-6 rounded-[30px] bg-white p-5 shadow-[0_24px_40px_rgba(16,24,70,0.06)]">
            <p className="text-[12px] text-[#8A90A8]">{data.caption}</p>
            <h1 className="mt-3 text-[26px] font-semibold leading-9 text-[#1E2235]">{data.title}</h1>
          </div>

          <div className="mt-4 space-y-3">
            {data.options.map((option) => (
              <QuestionOptionCard
                key={option.id}
                label={option.label}
                text={option.text}
                emoji={option.emoji}
                selected={selected === option.id}
                onClick={() => setAnswer(data.id, option.id)}
              />
            ))}
          </div>

          {submitError ? <p className="mt-4 text-[12px] text-[#D14343]">{submitError}</p> : null}

          <div className="mt-6 flex items-center justify-between gap-3">
            <Link to="/tests" className="flex-1 rounded-full border border-[#E5E7F2] bg-white px-4 py-3 text-center text-[13px] font-semibold text-[#1E2235]">
              上一题
            </Link>
            <div className="flex-1 text-right">
              <button
                type="button"
                onClick={handleSubmit}
                disabled={!selected || submitting}
                className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-[#7B61FF] to-[#8F79FF] px-4 py-2 text-[12px] font-semibold text-white shadow-[0_14px_28px_rgba(123,97,255,0.28)] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {submitting ? '提交中...' : '下一题'}
              </button>
            </div>
          </div>
        </>
      ) : null}
    </PhoneFrame>
  )
}
