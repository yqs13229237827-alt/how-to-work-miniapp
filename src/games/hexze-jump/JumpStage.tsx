import { products } from '@/games/hexze-jump/data'
import type { SimplePlatform } from '@/games/hexze-jump/types'
import { PLAYER_X } from '@/games/hexze-jump/engine'

type JumpStageProps = {
  platforms: SimplePlatform[]
  charging: boolean
  chargeRatio?: number
  score: number
  phase: 'intro' | 'playing' | 'result'
  featuredProductId?: string
  jumpCount?: number
  perfectCount?: number
  onPointerDown?: () => void
  onPointerUp?: () => void
}

function ProductPillar({ platform, isCurrent }: { platform: SimplePlatform; isCurrent: boolean }) {
  const product = platform.productId ? products.find((item) => item.id === platform.productId) : undefined
  const pillarHeight = product?.pillarHeight ?? 86
  const padWidth = Math.max(platform.width - 8, 42)

  return (
    <div className="relative">
      <div
        className="absolute left-1/2 top-0 -translate-x-1/2 rounded-full border border-white/70 bg-white/90 shadow-[0_8px_18px_rgba(53,64,61,0.12)]"
        style={{ width: padWidth, height: 14 }}
      />
      <div
        className="absolute left-1/2 top-2 -translate-x-1/2 rounded-[22px] bg-[linear-gradient(180deg,#f7f9fb,#edf0f4)] p-2 shadow-[0_18px_28px_rgba(55,67,62,0.14)]"
        style={{ width: platform.width, height: pillarHeight }}
      >
        {product ? <img src={product.image} alt={product.name} className="h-full w-full object-contain drop-shadow-[0_10px_20px_rgba(0,0,0,0.16)]" /> : null}
      </div>
      <div
        className="absolute left-1/2 -translate-x-1/2 rounded-b-[18px] bg-[linear-gradient(180deg,rgba(27,45,103,0.26),rgba(12,18,42,0.14))]"
        style={{ top: pillarHeight - 2, width: Math.max(platform.width - 10, 34), height: 18 }}
      />
      <div
        className="absolute left-1/2 -translate-x-1/2 rounded-full bg-black/10 blur-md"
        style={{ top: pillarHeight + 20, width: Math.max(platform.width + 10, 56), height: 12 }}
      />
      {isCurrent ? <div className="absolute left-1/2 top-[6px] h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-[#d2b06a]" /> : null}
    </div>
  )
}

function NiejieAvatar({ charging }: { charging: boolean }) {
  return (
    <div className={`relative ${charging ? 'translate-y-2 scale-y-[0.88]' : ''}`}>
      <div className="absolute left-1/2 top-[66px] h-4 w-16 -translate-x-1/2 rounded-full bg-black/12 blur-md" />
      <div className="absolute left-1/2 top-0 h-8 w-8 -translate-x-1/2 rounded-full bg-[linear-gradient(180deg,#f7d2c8,#eab7a6)] shadow-[0_8px_14px_rgba(0,0,0,0.10)]" />
      <div className="absolute left-1/2 top-[-2px] h-7 w-9 -translate-x-1/2 rounded-t-full rounded-b-[12px] bg-[linear-gradient(180deg,#1b1a32,#342d5a)]" />
      <div className="absolute left-1/2 top-5 h-6 w-10 -translate-x-1/2 rounded-[10px] bg-[linear-gradient(180deg,#1d295f,#2b3e8d)]" />
      <div className="absolute left-[2px] top-8 h-5 w-2.5 rounded-full bg-[linear-gradient(180deg,#1d295f,#2b3e8d)] rotate-[18deg]" />
      <div className="absolute right-[2px] top-8 h-5 w-2.5 rounded-full bg-[linear-gradient(180deg,#1d295f,#2b3e8d)] -rotate-[18deg]" />
      <div className="absolute left-[10px] top-[46px] h-6 w-2.5 rounded-full bg-[linear-gradient(180deg,#1a224d,#14203d)] rotate-[8deg]" />
      <div className="absolute right-[10px] top-[46px] h-6 w-2.5 rounded-full bg-[linear-gradient(180deg,#1a224d,#14203d)] -rotate-[8deg]" />
      <div className="absolute left-1/2 top-[25px] -translate-x-1/2 rounded-full bg-[#d2b06a] px-1.5 py-0.5 text-[8px] font-semibold tracking-[0.12em] text-[#1b224a]">
        妮姐
      </div>
    </div>
  )
}

export default function JumpStage({
  platforms,
  charging,
  chargeRatio = 0,
  score,
  phase,
  featuredProductId,
  jumpCount = 0,
  perfectCount = 0,
  onPointerDown,
  onPointerUp,
}: JumpStageProps) {
  const current = platforms[0]
  const offset = current.x - PLAYER_X
  const featuredProduct = featuredProductId ? products.find((item) => item.id === featuredProductId) : products[0]

  return (
    <div
      className={`relative h-full min-h-[420px] overflow-hidden rounded-[28px] bg-[linear-gradient(180deg,#c9d9cf_0%,#e7efe9_26%,#edf0eb_100%)] shadow-[0_28px_70px_rgba(80,96,88,0.18)] ${
        phase === 'playing' ? 'select-none touch-none' : ''
      }`}
      onPointerDown={phase === 'playing' ? onPointerDown : undefined}
      onPointerUp={phase === 'playing' ? onPointerUp : undefined}
      onPointerLeave={phase === 'playing' ? onPointerUp : undefined}
      onPointerCancel={phase === 'playing' ? onPointerUp : undefined}
    >
      <div className="absolute inset-x-0 top-0 h-44 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.38),rgba(255,255,255,0))]" />
      <div className="absolute left-5 top-5 z-30 rounded-full bg-white/55 px-3 py-1 text-[11px] font-medium tracking-[0.18em] text-[#546159] backdrop-blur">
        HEXZE JUMP
      </div>
      <div className="absolute right-5 top-5 z-30 rounded-[18px] bg-white/60 px-3 py-2 text-right backdrop-blur">
        <p className="text-[10px] uppercase tracking-[0.18em] text-[#68766e]">当前主推</p>
        <p className="mt-1 text-[12px] font-semibold text-[#465149]">{featuredProduct?.name}</p>
      </div>
      <div className="absolute left-1/2 top-10 z-30 -translate-x-1/2 text-center text-[#4b5650]">
        <p className="text-[42px] font-semibold leading-none">{score}</p>
      </div>
      <div className="absolute left-5 top-20 z-30 flex gap-2">
        <div className="rounded-[18px] bg-white/55 px-3 py-2 backdrop-blur">
          <p className="text-[10px] text-[#6b7770]">跳跃</p>
          <p className="mt-1 text-[15px] font-semibold text-[#465149]">{jumpCount}</p>
        </div>
        <div className="rounded-[18px] bg-white/55 px-3 py-2 backdrop-blur">
          <p className="text-[10px] text-[#6b7770]">完美</p>
          <p className="mt-1 text-[15px] font-semibold text-[#465149]">{perfectCount}</p>
        </div>
      </div>
      <div className="absolute inset-x-0 bottom-0 h-40 bg-[linear-gradient(180deg,rgba(130,145,136,0),rgba(130,145,136,0.08))]" />
      <div className="absolute inset-x-10 bottom-16 h-20 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.18),rgba(255,255,255,0))]" />

      {platforms.map((platform, index) => {
        const left = platform.x - platform.width / 2 - offset
        const product = platform.productId ? products.find((item) => item.id === platform.productId) : undefined
        const pillarHeight = product?.pillarHeight ?? 86
        return (
          <div
            key={platform.id}
            className="absolute transition-transform duration-200"
            style={{ left, top: platform.y, width: platform.width, height: pillarHeight + 36 }}
          >
            <ProductPillar platform={platform} isCurrent={index === 0} />
          </div>
        )
      })}

      <div className="absolute z-20 transition-all duration-75" style={{ left: PLAYER_X - 24, top: current.y - 74 + (charging ? 8 : 0) }}>
        <div className="relative h-[78px] w-12">
          <NiejieAvatar charging={charging} />
        </div>
      </div>

      {phase === 'playing' ? (
        <div className="absolute inset-x-0 bottom-8 z-30 text-center text-[12px] text-[#6f7a73]">
          {charging ? '松手起跳' : '按住屏幕蓄力'}
        </div>
      ) : null}

      {phase === 'intro' ? (
        <div className="absolute inset-x-0 bottom-8 z-30 text-center text-[12px] text-[#6f7a73]">开始后按住屏幕任意区域蓄力</div>
      ) : null}

      {charging ? (
        <div className="absolute inset-x-10 bottom-14 z-30 h-1.5 overflow-hidden rounded-full bg-white/35">
          <div
            className="h-full rounded-full bg-[linear-gradient(90deg,#20326f,#d3b16b)]"
            style={{ width: `${Math.max(chargeRatio * 100, 10)}%` }}
          />
        </div>
      ) : null}
    </div>
  )
}
