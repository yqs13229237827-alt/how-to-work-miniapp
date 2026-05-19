import { useCallback, useEffect, useRef, useState } from 'react'
import { products } from '@/games/hexze-jump/data'
import { createInitialPlatforms, createNextPlatform, resolveJump } from '@/games/hexze-jump/engine'
import type { JumpPhase, SimplePlatform } from '@/games/hexze-jump/types'

const CHARGE_MS = 1200

export function useJumpGame() {
  const [phase, setPhase] = useState<JumpPhase>('intro')
  const [platforms, setPlatforms] = useState<SimplePlatform[]>(() => createInitialPlatforms())
  const [seed, setSeed] = useState(6)
  const [score, setScore] = useState(0)
  const [bestScore, setBestScore] = useState(0)
  const [jumpCount, setJumpCount] = useState(0)
  const [perfectCount, setPerfectCount] = useState(0)
  const [chargeRatio, setChargeRatio] = useState(0)
  const [charging, setCharging] = useState(false)
  const [busy, setBusy] = useState(false)
  const [tip, setTip] = useState('按住屏幕蓄力，松手起跳。')
  const [lastReward, setLastReward] = useState<string | null>(null)
  const [featuredProductId, setFeaturedProductId] = useState<string>(products[0].id)
  const [unlockedProductIds, setUnlockedProductIds] = useState<string[]>([])

  const holdStartRef = useRef<number | null>(null)
  const rafRef = useRef<number | null>(null)
  const timeoutRef = useRef<number | null>(null)

  const current = platforms[0]
  const next = platforms[1]

  const clearTimers = () => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current)
    if (timeoutRef.current) window.clearTimeout(timeoutRef.current)
    rafRef.current = null
    timeoutRef.current = null
  }

  useEffect(() => clearTimers, [])

  const reset = useCallback(() => {
    clearTimers()
    setPhase('intro')
    setPlatforms(createInitialPlatforms())
    setSeed(6)
    setScore(0)
    setJumpCount(0)
    setPerfectCount(0)
    setChargeRatio(0)
    setCharging(false)
    setBusy(false)
    setTip('按住屏幕蓄力，松手起跳。')
    setLastReward(null)
    setFeaturedProductId(products[0].id)
    setUnlockedProductIds([])
  }, [])

  const startGame = useCallback(() => {
    setPhase('playing')
    setTip('先短按试第一跳，更接近原版节奏。')
  }, [])

  const startCharge = useCallback(() => {
    if (phase !== 'playing' || charging || busy) return

    setCharging(true)
    holdStartRef.current = performance.now()

    const tick = (now: number) => {
      const start = holdStartRef.current ?? now
      setChargeRatio(Math.min((now - start) / CHARGE_MS, 1))
      rafRef.current = requestAnimationFrame(tick)
    }

    rafRef.current = requestAnimationFrame(tick)
  }, [busy, charging, phase])

  const stopCharge = useCallback(() => {
    if (!charging || phase !== 'playing') return

    if (rafRef.current) cancelAnimationFrame(rafRef.current)
    rafRef.current = null
    setCharging(false)
    setBusy(true)

    const result = resolveJump(current, next, chargeRatio)

    if (!result.success) {
      setTip('没有落到平台上。')
      timeoutRef.current = window.setTimeout(() => {
        setBestScore((best) => Math.max(best, score))
        setPhase('result')
        setBusy(false)
      }, 320)
      return
    }

    setScore((prev) => prev + result.points)
    setJumpCount((prev) => prev + 1)
    if (result.perfect) {
      setPerfectCount((prev) => prev + 1)
    }
    setLastReward(result.productName ?? null)
    setTip(result.productName ? '命中产品台。' : result.title)
    if (result.productId) {
      setFeaturedProductId(result.productId)
      setUnlockedProductIds((prev) => (prev.includes(result.productId!) ? prev : [...prev, result.productId!]))
    }

    timeoutRef.current = window.setTimeout(() => {
      setPlatforms((prev) => {
        const rest = prev.slice(1)
        return [...rest, createNextPlatform(rest[rest.length - 1], seed)]
      })
      setSeed((prev) => prev + 1)
      setChargeRatio(0)
      setBusy(false)
    }, 260)
  }, [chargeRatio, charging, current, next, phase, score, seed])

  return {
    phase,
    score,
    bestScore,
    jumpCount,
    perfectCount,
    chargeRatio,
    charging,
    busy,
    tip,
    lastReward,
    featuredProductId,
    unlockedProductIds,
    platforms,
    startGame,
    reset,
    startCharge,
    stopCharge,
  }
}
