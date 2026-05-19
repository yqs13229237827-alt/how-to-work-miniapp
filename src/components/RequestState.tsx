type LoadingStateProps = {
  text?: string
}

type ErrorStateProps = {
  message: string
  onRetry?: () => void
}

export function LoadingState({ text = '加载中...' }: LoadingStateProps) {
  return (
    <div className="rounded-[24px] bg-white p-6 text-center text-[13px] text-[#69708A] shadow-[0_18px_36px_rgba(16,24,70,0.06)]">
      {text}
    </div>
  )
}

export function ErrorState({ message, onRetry }: ErrorStateProps) {
  return (
    <div className="rounded-[24px] bg-white p-6 text-center shadow-[0_18px_36px_rgba(16,24,70,0.06)]">
      <p className="text-[14px] font-semibold text-[#1E2235]">数据加载失败</p>
      <p className="mt-2 text-[12px] leading-5 text-[#7D849E]">{message}</p>
      {onRetry ? (
        <button
          type="button"
          onClick={onRetry}
          className="mt-4 rounded-full bg-[#7B61FF] px-4 py-2 text-[12px] font-semibold text-white"
        >
          重新加载
        </button>
      ) : null}
    </div>
  )
}
