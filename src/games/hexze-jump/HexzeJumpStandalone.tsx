import { Package, Play, RotateCcw, Sparkles, Target } from 'lucide-react'
import { missionTargets, products } from '@/games/hexze-jump/data'
import JumpStage from '@/games/hexze-jump/JumpStage'
import { useJumpGame } from '@/games/hexze-jump/useJumpGame'

export default function HexzeJumpStandalone() {
  const {
    phase,
    score,
    jumpCount,
    perfectCount,
    chargeRatio,
    charging,
    busy,
    tip,
    featuredProductId,
    unlockedProductIds,
    platforms,
    startGame,
    reset,
    startCharge,
    stopCharge,
  } = useJumpGame()
  const featuredProduct = products.find((item) => item.id === featuredProductId) ?? products[0]
  const unlockedProducts = products.filter((item) => unlockedProductIds.includes(item.id))
  const missionProgress = {
    score: score,
    perfect: perfectCount,
    unlock: unlockedProducts.length,
  }
  const completedMissionCount = missionTargets.filter((mission) => {
    const currentValue =
      mission.type === 'score' ? missionProgress.score : mission.type === 'perfect' ? missionProgress.perfect : missionProgress.unlock
    return currentValue >= mission.value
  }).length
  const resultLevel =
    score >= 10 ? '爆品驾驭者' : score >= 7 ? '高光陈列手' : score >= 4 ? '产品探索中' : '刚刚入场'
  const resultSummary =
    completedMissionCount === missionTargets.length
      ? '本局目标全部完成，品牌露出、玩法反馈和收集节奏都跑通了。'
      : completedMissionCount >= 1
        ? '本局已经形成基本收获，继续玩能把更多产品推到舞台中央。'
        : '当前更像第一次试跳，再来一局会更容易感受到产品露出的节奏。'

  return (
    <div className="h-screen overflow-hidden bg-[linear-gradient(180deg,#dde6e0_0%,#eef2ed_32%,#f8f5f4_100%)] px-3 py-3 text-[#334038]">
      <div className="mx-auto flex h-full max-w-[430px] flex-col gap-3">
        <div className="rounded-[28px] bg-[linear-gradient(135deg,#111935,#1e2d69_58%,#cfb06d_136%)] px-4 py-4 text-white shadow-[0_24px_54px_rgba(19,28,61,0.24)]">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-[10px] uppercase tracking-[0.28em] text-white/66">HEXZE EVENT GAME</p>
              <h1 className="mt-1 text-[24px] font-semibold">韩熙贞跳一跳</h1>
              <p className="mt-1 text-[12px] text-white/76">产品做跳台，妮姐来跳，首屏即主玩法。</p>
            </div>
            <div className="flex h-[72px] w-[72px] shrink-0 items-center justify-center rounded-[18px] bg-white/10 p-2">
              <img src={featuredProduct.image} alt={featuredProduct.name} className="max-h-full max-w-full object-contain drop-shadow-[0_12px_20px_rgba(0,0,0,0.25)]" />
            </div>
          </div>
          <div className="mt-3 grid grid-cols-3 gap-2">
            <div className="rounded-[18px] bg-white/10 px-3 py-2.5">
              <p className="text-[10px] text-white/62">分数</p>
              <p className="mt-1 text-[20px] font-semibold">{score}</p>
            </div>
            <div className="rounded-[18px] bg-white/10 px-3 py-2.5">
              <p className="text-[10px] text-white/62">解锁</p>
              <p className="mt-1 text-[20px] font-semibold">{unlockedProducts.length}</p>
            </div>
            <div className="rounded-[18px] bg-white/10 px-3 py-2.5">
              <p className="text-[10px] text-white/62">任务</p>
              <p className="mt-1 text-[20px] font-semibold">{completedMissionCount}/{missionTargets.length}</p>
            </div>
          </div>
        </div>

        <div className="min-h-0 flex-1 rounded-[30px] bg-white/70 p-3 shadow-[0_20px_48px_rgba(73,89,78,0.10)] backdrop-blur">
          <JumpStage
            platforms={platforms}
            charging={charging}
            chargeRatio={chargeRatio}
            score={score}
            phase={phase}
            featuredProductId={featuredProductId}
            jumpCount={jumpCount}
            perfectCount={perfectCount}
            onPointerDown={busy ? undefined : startCharge}
            onPointerUp={busy ? undefined : stopCharge}
          />
        </div>

        <div className="rounded-[28px] bg-white/86 p-3 shadow-[0_18px_40px_rgba(73,89,78,0.10)] backdrop-blur">
          <div className="grid grid-cols-[76px,1fr] gap-3">
            <div className="flex h-[76px] items-center justify-center rounded-[18px] bg-[linear-gradient(135deg,#f8f9fb,#edf0f4)] p-2">
              <img src={featuredProduct.image} alt={featuredProduct.name} className="max-h-full max-w-full object-contain" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <p className="truncate text-[15px] font-semibold text-[#314038]">{featuredProduct.name}</p>
                  <p className="mt-0.5 truncate text-[11px] text-[#758279]">{featuredProduct.category}</p>
                </div>
                <div className="flex items-center gap-1 text-[#56635b]">
                  <Target className="h-4 w-4" />
                  <span className="text-[12px] font-medium">{completedMissionCount}/{missionTargets.length}</span>
                </div>
              </div>
              <p className="mt-2 line-clamp-2 text-[12px] leading-5 text-[#647168]">{phase === 'result' ? resultSummary : tip}</p>
            </div>
          </div>

          <div className="mt-3 flex items-center justify-between gap-2">
            <div className="flex min-w-0 gap-2 overflow-hidden">
              {products.map((item) => {
                const unlocked = unlockedProductIds.includes(item.id)
                return (
                  <div key={item.id} className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-[14px] p-1.5 ${unlocked ? 'bg-[#f5f7f8]' : 'bg-[#f0f2f2]'}`}>
                    <img
                      src={item.image}
                      alt={item.name}
                      className={`max-h-full max-w-full object-contain ${unlocked ? 'opacity-100' : 'opacity-35 grayscale'}`}
                    />
                  </div>
                )
              })}
            </div>
            {phase === 'intro' ? (
              <button
                type="button"
                onClick={startGame}
                className="inline-flex shrink-0 items-center gap-2 rounded-[16px] bg-[#314038] px-4 py-3 text-[13px] font-semibold text-white"
              >
                <Play className="h-4 w-4" />
                开始
              </button>
            ) : null}
            {phase === 'result' ? (
              <button
                type="button"
                onClick={reset}
                className="inline-flex shrink-0 items-center gap-2 rounded-[16px] bg-[#314038] px-4 py-3 text-[13px] font-semibold text-white"
              >
                <RotateCcw className="h-4 w-4" />
                再来一局
              </button>
            ) : null}
          </div>

          <div className="mt-3 grid grid-cols-3 gap-2">
            <div className="rounded-[16px] bg-[#f6f8f7] px-3 py-2.5">
              <div className="flex items-center gap-1 text-[#5c6961]">
                <Package className="h-3.5 w-3.5" />
                <span className="text-[10px]">产品柱体</span>
              </div>
              <p className="mt-1 text-[12px] font-medium text-[#3d4a43]">{featuredProduct.size === 'large' ? '大件更稳' : featuredProduct.size === 'medium' ? '中型节奏' : '小件更难'}</p>
            </div>
            <div className="rounded-[16px] bg-[#f6f8f7] px-3 py-2.5">
              <div className="flex items-center gap-1 text-[#5c6961]">
                <Sparkles className="h-3.5 w-3.5" />
                <span className="text-[10px]">完美落点</span>
              </div>
              <p className="mt-1 text-[12px] font-medium text-[#3d4a43]">{perfectCount} 次</p>
            </div>
            <div className="rounded-[16px] bg-[#f6f8f7] px-3 py-2.5">
              <div className="flex items-center gap-1 text-[#5c6961]">
                <Target className="h-3.5 w-3.5" />
                <span className="text-[10px]">本局评级</span>
              </div>
              <p className="mt-1 truncate text-[12px] font-medium text-[#3d4a43]">{phase === 'result' ? resultLevel : '进行中'}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
