import { calculatePriceIncrease, findBestPlatform } from '@/utils/priceAnalyzer'

interface Platform {
  name: string
  currentPrice: number
  normalPriceMin: number
  normalPriceMax: number
  urlTemplate: string
}

interface VerdictCardProps {
  platforms: Platform[]
}

export default function VerdictCard({ platforms }: VerdictCardProps) {
  const bestPlatform = findBestPlatform(platforms)
  
  // Calculate average increase across all platforms
  const avgIncrease = Math.round(
    platforms.reduce((sum, p) => {
      return sum + calculatePriceIncrease(p.currentPrice, p.normalPriceMin, p.normalPriceMax)
    }, 0) / platforms.length
  )

  const isNormal = avgIncrease < 15
  const isHigh = avgIncrease >= 15 && avgIncrease < 40
  const isVeryHigh = avgIncrease >= 40

  return (
    <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-8 mb-6 border-l-4 border-green-500 shadow-sm">
      <div className="flex items-start gap-4">
        <div className="bg-green-500 text-white rounded-xl px-4 py-2 font-bold">
          VERDICT
        </div>
        <div className="flex-1">
          <div className="bg-green-600 text-white inline-block px-4 py-2 rounded-lg text-lg font-bold mb-3">
            {isNormal && 'FAIR'}
            {isHigh && 'SLIGHTLY HIGH'}
            {isVeryHigh && 'OVERPRICED'}
          </div>
          
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            {isNormal && 'Fairness Verdict: Good Time to Book'}
            {isHigh && 'Fairness Verdict: Prices Higher Than Usual'}
            {isVeryHigh && 'Fairness Verdict: Very High Prices'}
          </h2>
          
          <p className="text-gray-700 leading-relaxed">
            {isNormal && `Current prices are ${avgIncrease <= 5 ? '5% lower' : 'within the normal range'} than the monthly average for this route. Supply is high for Oct 25, and prices are expected to ${avgIncrease <= 0 ? 'stay stable' : 'remain fair'} in the next 48 hours.`}
            {isHigh && `Current prices are ${avgIncrease}% higher than the monthly average for this route on Oct 25, and prices are expected to rise by 15% in the next 48 hours.`}
            {isVeryHigh && `Current prices are ${avgIncrease}% higher than usual! Demand is very high. Book only if you must travel.`}
          </p>

          {!isNormal && (
            <div className="mt-4 bg-white rounded-lg p-4 border border-gray-200">
              <p className="text-sm text-gray-600 mb-1">Recommendation:</p>
              <p className="font-semibold text-gray-800">
                {bestPlatform.name} currently shows ₹{bestPlatform.currentPrice} (least unfair option)
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}