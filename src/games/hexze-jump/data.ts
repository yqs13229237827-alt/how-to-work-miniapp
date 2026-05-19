import type { ProductVisual } from '@/games/hexze-jump/types'

export const introTexts = ['长按蓄力', '松手起跳', '跳到平台就得分', '偶尔会出现产品台']

export const products: ProductVisual[] = [
  {
    id: 'molan-cushion',
    name: '墨兰气垫',
    image: '/hexze-products/molan-cushion.png',
    accent: '#c9aa59',
    subtitle: '轻拍即匀净，打造柔雾高级底妆',
    category: '底妆明星',
    claim: '主打匀净遮瑕与细腻光泽，适合做游戏中的高光主推单品。',
    tone: '兰金轻奢',
    size: 'large',
    pillarWidth: 86,
    pillarHeight: 96,
  },
  {
    id: 'black-orchid-lipstick',
    name: '黑兰口红',
    image: '/hexze-products/black-orchid-lipstick.png',
    accent: '#1c224f',
    subtitle: '深色外壳与浓郁显白色调，气场更强',
    category: '唇妆主推',
    claim: '作为命中产品台后的奖励展示，视觉辨识度很高。',
    tone: '夜色质感',
    size: 'small',
    pillarWidth: 54,
    pillarHeight: 92,
  },
  {
    id: 'dual-cushion-powder',
    name: '二合一气垫粉饼',
    image: '/hexze-products/dual-cushion-powder.png',
    accent: '#d1b87b',
    subtitle: '底妆补拍一步到位，方便做礼盒感露出',
    category: '便携底妆',
    claim: '适合放在结果页与收集区，承接“实用”“补妆”的心智。',
    tone: '金感精致',
    size: 'large',
    pillarWidth: 82,
    pillarHeight: 92,
  },
  {
    id: 'miracle-foundation',
    name: '奇迹养肤粉底液',
    image: '/hexze-products/miracle-foundation.png',
    accent: '#6f49b7',
    subtitle: '紫黑包装辨识度高，适合做核心视觉点缀',
    category: '养肤粉底',
    claim: '可以强化品牌的高级感与科技感，不再只是纯玩法 demo。',
    tone: '紫曜高阶',
    size: 'medium',
    pillarWidth: 62,
    pillarHeight: 104,
  },
]

export const missionTargets = [
  { id: 'score-6', label: '本局达到 6 分', value: 6, type: 'score' as const },
  { id: 'perfect-2', label: '完成 2 次完美落点', value: 2, type: 'perfect' as const },
  { id: 'unlock-2', label: '解锁 2 个产品台', value: 2, type: 'unlock' as const },
]

export const detailBullets = [
  '舞台里的每个跳台都替换成真实产品柱体，并按大小差异做露出。',
  '妮姐虚拟形象作为跳跃角色，后续可直接替换成正式人物素材。',
  '结算页会回顾本局成绩、命中结果和当前主推产品。',
]
