import { ChevronLeft } from 'lucide-react'
import { Link } from 'react-router-dom'
import PhoneFrame from '@/components/PhoneFrame'
import { ErrorState, LoadingState } from '@/components/RequestState'
import { Pill, SectionCard } from '@/components/miniapp-primitives'
import { useApiResource } from '@/hooks/useApiResource'
import { api } from '@/lib/api'

const testMeta: Record<string, { badge: string; scenario: string; nextStep: string }> = {
  'fish-index': {
    badge: '推荐先做',
    scenario: '适合想先快速判断当前工作状态、节奏和边界感时使用。',
    nextStep: '测完先去打工指南看节奏管理和复盘方法，更容易把结果转成动作。',
  },
  'worker-level': {
    badge: '了解风格',
    scenario: '适合想知道自己更偏执行型、协作型还是成长型的打工路径。',
    nextStep: '做完去看沟通协作和成长思维内容，能更快补齐短板。',
  },
  'risk-check': {
    badge: '排查风险',
    scenario: '适合入职前、换岗期或最近频繁返工时，做一次系统排查。',
    nextStep: '测完优先去看合同条款、流程留痕和劳动权益相关指南。',
  },
  'salary-sim': {
    badge: '找增值点',
    scenario: '适合想提升汇报、效率和机会把握，找到自己更值钱的能力点。',
    nextStep: '做完直接套用周报模板和复盘动作，把优势沉淀下来。',
  },
}

export default function Tests() {
  const { data, loading, error, reload } = useApiResource(() => api.getTests(), [])

  return (
    <PhoneFrame>
      <div className="flex items-center gap-3 pt-2">
        <Link to="/" className="flex h-9 w-9 items-center justify-center rounded-full bg-white shadow-sm">
          <ChevronLeft className="h-4 w-4 text-[#1E2235]" />
        </Link>
        <div>
          <h1 className="text-[22px] font-semibold text-[#1E2235]">趣味测试</h1>
          <p className="text-[12px] text-[#8A90A8]">先用测试定位状态，再去打工指南找解法</p>
        </div>
      </div>

      <div className="mt-4 flex gap-2">
        <Pill>热门测试</Pill>
        <Pill tone="warning">真实结果</Pill>
        <Pill>先测后学</Pill>
      </div>

      {loading && !data ? <div className="mt-4"><LoadingState text="正在加载测试列表..." /></div> : null}
      {error && !data ? <div className="mt-4"><ErrorState message={error} onRetry={reload} /></div> : null}

      {data ? (
        <>
          <SectionCard title="怎么使用更合理" extra="建议 5 分钟内完成" className="mt-4">
            <div className="space-y-3">
              <div className="rounded-[22px] bg-[#F7F8FD] p-4">
                <p className="text-[13px] font-semibold text-[#1E2235]">1. 先做状态测试</p>
                <p className="mt-2 text-[12px] leading-5 text-[#69708A]">优先做摸鱼指数，最快知道你现在是节奏稳、边界弱，还是已经开始低效内耗。</p>
              </div>
              <div className="rounded-[22px] bg-[#F7F8FD] p-4">
                <p className="text-[13px] font-semibold text-[#1E2235]">2. 再补风险判断</p>
                <p className="mt-2 text-[12px] leading-5 text-[#69708A]">如果你正处在换工作、频繁返工或沟通混乱阶段，再做打工风险测试更有针对性。</p>
              </div>
              <div className="rounded-[22px] bg-[#F7F8FD] p-4">
                <p className="text-[13px] font-semibold text-[#1E2235]">3. 最后去打工指南落地</p>
                <p className="mt-2 text-[12px] leading-5 text-[#69708A]">测试负责定位问题，打工指南负责给你文章、模板和行动建议，避免只测不改。</p>
              </div>
            </div>
          </SectionCard>

          <SectionCard title="推荐测试顺序" extra="按目标选择" className="mt-4">
            <div className="space-y-3">
              <div className="rounded-[22px] border border-[#EEEAFE] bg-[#FAF8FF] p-4">
                <p className="text-[12px] font-semibold text-[#7B61FF]">路线 01</p>
                <h3 className="mt-2 text-[14px] font-semibold text-[#1E2235]">想先快速热身</h3>
                <p className="mt-2 text-[12px] leading-5 text-[#69708A]">摸鱼指数 → 打工人设 → 去看成长思维与效率方法。</p>
              </div>
              <div className="rounded-[22px] border border-[#FCE6C8] bg-[#FFF9F2] p-4">
                <p className="text-[12px] font-semibold text-[#F39A2D]">路线 02</p>
                <h3 className="mt-2 text-[14px] font-semibold text-[#1E2235]">最近事情很乱</h3>
                <p className="mt-2 text-[12px] leading-5 text-[#69708A]">打工风险 → 需求留痕话术卡 → 合同与劳动权益指南。</p>
              </div>
              <div className="rounded-[22px] border border-[#DFF2E6] bg-[#F5FBF7] p-4">
                <p className="text-[12px] font-semibold text-[#3E9966]">路线 03</p>
                <h3 className="mt-2 text-[14px] font-semibold text-[#1E2235]">想提升含金量</h3>
                <p className="mt-2 text-[12px] leading-5 text-[#69708A]">升值潜力 → 周报模板 → 复盘动作，形成可持续积累。</p>
              </div>
            </div>
          </SectionCard>

          <SectionCard title="全部测试" extra={`${data.length} 个可做`} className="mt-4">
            <div className="space-y-3">
              {data.map((item) => {
                const meta = testMeta[item.id]

                return (
                  <Link
                    key={item.id}
                    to={item.link}
                    className="block rounded-[24px] border border-[#ECEEFA] bg-white p-4 shadow-[0_18px_36px_rgba(16,24,70,0.06)]"
                  >
                    <div className="flex gap-3">
                      <div className="flex h-16 w-16 items-center justify-center rounded-[20px] bg-[#F1EEFF] text-4xl">{item.emoji}</div>
                      <div className="flex-1">
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <h3 className="text-[14px] font-semibold text-[#1E2235]">{item.title}</h3>
                            <p className="mt-1 text-[11px] leading-5 text-[#8A90A8]">{item.subtitle}</p>
                          </div>
                          {meta ? (
                            <span className="inline-flex rounded-full bg-[#EEF2FF] px-3 py-1 text-[10px] font-semibold text-[#2746CF]">
                              {meta.badge}
                            </span>
                          ) : null}
                        </div>

                        {meta ? (
                          <div className="mt-3 space-y-2">
                            <div className="rounded-[18px] bg-[#F7F8FD] px-3 py-2">
                              <p className="text-[10px] font-semibold text-[#1E2235]">适合什么时候做</p>
                              <p className="mt-1 text-[11px] leading-5 text-[#69708A]">{meta.scenario}</p>
                            </div>
                            <div className="rounded-[18px] bg-[#F7F8FD] px-3 py-2">
                              <p className="text-[10px] font-semibold text-[#1E2235]">做完下一步</p>
                              <p className="mt-1 text-[11px] leading-5 text-[#69708A]">{meta.nextStep}</p>
                            </div>
                          </div>
                        ) : null}

                        <div className="mt-3 flex items-center justify-between">
                          <p className="text-[10px] text-[#AFB4C9]">已有 {item.participants.toLocaleString()} 人参与</p>
                          <span className="inline-flex rounded-full bg-[#7B61FF] px-3 py-2 text-[11px] font-semibold text-white">立即测试</span>
                        </div>
                      </div>
                    </div>
                  </Link>
                )
              })}
            </div>
          </SectionCard>
        </>
      ) : null}
    </PhoneFrame>
  )
}
