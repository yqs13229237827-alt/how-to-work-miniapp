import { products } from '@/games/hexze-jump/data'
import type { JumpResult, SimplePlatform } from '@/games/hexze-jump/types'

export const PLAYER_X = 92
export const MIN_DISTANCE = 86
export const MAX_DISTANCE = 208

const SHIFT_PATTERN = [-8, 10, -6, 12, -4]

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value))
}

export function getDistance(ratio: number) {
  return MIN_DISTANCE + (MAX_DISTANCE - MIN_DISTANCE) * clamp(ratio, 0, 1)
}

export function createInitialPlatforms() {
  const firstProduct = products[0]
  const platforms: SimplePlatform[] = [
    {
      id: 'p-0',
      x: 96,
      y: 214,
      width: firstProduct.pillarWidth,
      type: 'product',
      label: firstProduct.name,
      productId: firstProduct.id,
    },
  ]

  for (let i = 1; i < 6; i += 1) {
    platforms.push(createNextPlatform(platforms[platforms.length - 1], i))
  }

  return platforms
}

export function createNextPlatform(previous: SimplePlatform, seed: number): SimplePlatform {
  const product = products[seed % products.length]
  const width = product.pillarWidth
  const gap = 94 + ((seed * 21) % 46)

  return {
    id: `p-${seed}`,
    x: previous.x + previous.width / 2 + gap + width / 2,
    y: clamp(previous.y + SHIFT_PATTERN[seed % SHIFT_PATTERN.length], 172, 226),
    width,
    type: 'product',
    label: product.name,
    productId: product.id,
  }
}

export function resolveJump(current: SimplePlatform, next: SimplePlatform, ratio: number): JumpResult {
  const targetX = current.x + getDistance(ratio)
  const left = next.x - next.width / 2
  const right = next.x + next.width / 2
  const hit = targetX >= left && targetX <= right

  if (!hit) {
    return {
      success: false,
      points: 0,
      title: '跳空了',
      targetX,
    }
  }

  const centerDiff = Math.abs(targetX - next.x)
  const perfect = centerDiff <= 16
  const points = perfect ? 2 : 1

  return {
    success: true,
    points,
    title: perfect ? '完美落点' : '成功落台',
    perfect,
    productId: next.productId,
    productName: next.label,
    targetX,
  }
}
