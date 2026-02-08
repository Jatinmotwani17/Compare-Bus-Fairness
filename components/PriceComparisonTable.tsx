import { analyzePriceStatus } from '@/utils/priceAnalyzer'

interface Platform {
  name: string
  currentPrice: number
  normalPriceMin: number
  normalPriceMax: number
  urlTemplate: string
}

interface PriceComparisonTableProps {
  platforms: Platform[]
}

export default function PriceComparisonTable({ platforms }: PriceComparisonTableProps) {
  return (
    <div className="space-y-4">
      {platforms.map((platform) => {
        const status = analyzePriceStatus(
          platform.currentPrice,
          platform.normalPriceMin,
          platform.normalPriceMax
        )

        const increase = ((platform.currentPrice - platform.normalPriceMax) / platform.normalPriceMax * 100).toFixed(0)

        return (
          <div key={platform.name} className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-4 mb-2">
                  <h3 className="text-2xl font-bold text-gray-900">{platform.name}</h3>
                  <div className="flex items-center gap-2">
                    <span className="text-yellow-500">★</span>
                    <span className="text-sm text-gray-600">{(4.5 + Math.random() * 0.5).toFixed(1)} (2.1k)</span>
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  <div>
                    <div className="text-sm text-gray-500 mb-1">Current</div>
                    <div className="text-3xl font-bold text-gray-900">₹{platform.currentPrice}</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-500 mb-1">
                      {status.label === 'Fair' ? 'Fair Price' : status.label}
                    </div>
                    <div className="text-sm text-gray-600">
                      Market Avg: ₹{platform.normalPriceMin} - ₹{platform.normalPriceMax}
                    </div>
                  </div>
                </div>
              </div>
              <div className="text-right">
                <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg font-semibold ${
                  status.label === 'Fair' ? 'bg-green-100 text-green-700' :
                  status.label === 'Slightly High' ? 'bg-orange-100 text-orange-700' :
                  'bg-red-100 text-red-700'
                }`}>
                  {status.label === 'Fair' ? (
                    <>✓ {status.label}</>
                  ) : (
                    <>{status.label}</>
                  )}
                </div>
                <div className="flex items-center gap-2 mt-3">
                  <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <button className="mt-3 bg-purple-600 hover:bg-purple-700 text-white px-6 py-2 rounded-lg font-semibold transition">
                  Book on {platform.name}
                </button>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}