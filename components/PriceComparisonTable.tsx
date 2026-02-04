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
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b-2 border-gray-200">
            <th className="text-left py-4 px-4 font-semibold text-gray-700">Platform</th>
            <th className="text-left py-4 px-4 font-semibold text-gray-700">Current Price</th>
            <th className="text-left py-4 px-4 font-semibold text-gray-700">Normal Range</th>
            <th className="text-left py-4 px-4 font-semibold text-gray-700">Status</th>
          </tr>
        </thead>
        <tbody>
          {platforms.map((platform) => {
            const status = analyzePriceStatus(
              platform.currentPrice,
              platform.normalPriceMin,
              platform.normalPriceMax
            )

            return (
              <tr key={platform.name} className="border-b border-gray-100 hover:bg-gray-50 transition">
                <td className="py-4 px-4">
                  <span className="font-medium text-gray-800">{platform.name}</span>
                </td>
                <td className="py-4 px-4">
                  <span className="text-2xl font-bold text-gray-900">
                    ₹{platform.currentPrice.toLocaleString('en-IN')}
                  </span>
                </td>
                <td className="py-4 px-4">
                  <span className="text-gray-600 text-sm">
                    ₹{platform.normalPriceMin.toLocaleString('en-IN')} - ₹{platform.normalPriceMax.toLocaleString('en-IN')}
                  </span>
                </td>
                <td className="py-4 px-4">
                  <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${status.bgColor} ${status.color}`}>
                    {status.label}
                  </span>
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}