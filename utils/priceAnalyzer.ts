export interface PriceStatus {
  status: 'normal' | 'high' | 'very-high'
  color: string
  bgColor: string
  label: string
}

export function analyzePriceStatus(
  currentPrice: number,
  normalMin: number,
  normalMax: number
): PriceStatus {
  const normalAvg = (normalMin + normalMax) / 2
  const increasePercent = ((currentPrice - normalAvg) / normalAvg) * 100

  if (increasePercent < 15) {
    return {
      status: 'normal',
      color: 'text-green-700',
      bgColor: 'bg-green-100',
      label: '✓ Normal Price'
    }
  } else if (increasePercent < 40) {
    return {
      status: 'high',
      color: 'text-yellow-700',
      bgColor: 'bg-yellow-100',
      label: '⚠ Higher than Usual'
    }
  } else {
    return {
      status: 'very-high',
      color: 'text-red-700',
      bgColor: 'bg-red-100',
      label: '⚠️ Very High Price'
    }
  }
}

export function calculatePriceIncrease(
  currentPrice: number,
  normalMin: number,
  normalMax: number
): number {
  const normalAvg = (normalMin + normalMax) / 2
  return Math.round(((currentPrice - normalAvg) / normalAvg) * 100)
}

export function findBestPlatform(platforms: any[]) {
  return platforms.reduce((best, current) => 
    current.currentPrice < best.currentPrice ? current : best
  )
}