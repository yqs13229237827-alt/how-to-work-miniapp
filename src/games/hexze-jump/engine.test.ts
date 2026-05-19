import assert from 'node:assert/strict'
import { createInitialPlatforms, createNextPlatform, getDistance, resolveJump } from '@/games/hexze-jump/engine'

const platforms = createInitialPlatforms()

assert.equal(platforms.length, 6, '初始平台数量应为 6')
assert.ok(platforms[1].x > platforms[0].x, '后续平台应继续向右生成')

const next = createNextPlatform(platforms[5], 6)
assert.ok(next.x > platforms[5].x, '新平台生成位置应正确')

const ratio = (platforms[1].x - platforms[0].x - 86) / (208 - 86)
const success = resolveJump(platforms[0], platforms[1], ratio)
assert.equal(success.success, true, '合理蓄力应命中平台')

const fail = resolveJump(platforms[0], platforms[1], 0)
assert.equal(fail.success, false, '过短蓄力应失败')

assert.equal(getDistance(0), 86, '最小距离应正确')
assert.equal(getDistance(1), 208, '最大距离应正确')

console.log('hexze standalone engine tests passed')
