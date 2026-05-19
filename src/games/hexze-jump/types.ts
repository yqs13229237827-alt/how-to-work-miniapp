export type JumpPhase = 'intro' | 'playing' | 'result'

export type SimplePlatformType = 'normal' | 'product'

export interface ProductVisual {
  id: string
  name: string
  image: string
  accent: string
  subtitle: string
  category: string
  claim: string
  tone: string
  size: 'small' | 'medium' | 'large'
  pillarWidth: number
  pillarHeight: number
}

export interface SimplePlatform {
  id: string
  x: number
  y: number
  width: number
  type: SimplePlatformType
  label: string
  productId?: string
}

export interface JumpResult {
  success: boolean
  points: number
  title: string
  perfect?: boolean
  productId?: string
  productName?: string
  targetX: number
}
