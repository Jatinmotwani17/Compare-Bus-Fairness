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
    <div className={`rounded-lg p-6 mb-8 ${
      isNormal ? 'bg-green-50 border-2 border-green-200' :
      isHigh ? 'bg-yellow-50 border-2 border-yellow-200' :
      'bg-red-50 border-2 border-red-200'
    }`}>
      <div className="flex items-start gap-4">
        <div className="text-4xl">
          {isNormal ? '✅' : isHigh ? '⚠️' : '🚨'}
        </div>
        <div className="flex-1">
          <h2 className={`text-2xl font-bold mb-2 ${
            isNormal ? 'text-green-800' :
            isHigh ? 'text-yellow-800' :
            'text-red-800'
          }`}>
            {isNormal && 'Prices Look Normal'}
            {isHigh && 'Prices Higher Than Usual'}
            {isVeryHigh && 'Prices Very High!'}
          </h2>
          
          <p className={`text-lg mb-4 ${
            isNormal ? 'text-green-700' :
            isHigh ? 'text-yellow-700' :
            'text-red-700'
          }`}>
            {isNormal && 'Current prices are within the normal range. Good time to book!'}
            {isHigh && `Prices are ${avgIncrease}% higher than usual. Consider waiting if you can.`}
            {isVeryHigh && `Prices are ${avgIncrease}% higher than usual! Book only if you must travel.`}
          </p>

          {!isNormal && (
            <div className="bg-white rounded-lg p-4 border border-gray-200">
              <p className="text-sm text-gray-600 mb-2">If you must travel:</p>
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