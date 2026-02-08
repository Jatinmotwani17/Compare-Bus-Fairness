import Link from 'next/link'
import routesData from '@/data/routes.json'
import PriceComparisonTable from '@/components/PriceComparisonTable'
import VerdictCard from '@/components/VerdictCard'
import PlatformButtons from '@/components/PlatformButtons'

export default async function ResultsPage({ 
  params,
  searchParams 
}: { 
  params: Promise<{ routeId: string }>
  searchParams: Promise<{ date: string }>
}) {
  const { routeId } = await params
  const { date } = await searchParams

  const route = routesData.routes.find(r => r.id === routeId)

  if (!route) {
    return (
      <main className="min-h-screen bg-gray-50">
        <div className="container mx-auto px-4 py-16 max-w-2xl text-center">
          <div className="bg-white rounded-2xl shadow-xl p-12">
            <div className="text-6xl mb-6">🗺️</div>
            <h1 className="text-3xl font-bold text-gray-900 mb-4">Route Not Available</h1>
            <p className="text-gray-600 mb-6">
              We don't have price data for <strong>{routeId?.split('-').join(' → ') || 'this route'}</strong> yet.
            </p>
            <Link 
              href="/"
              className="inline-block bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3 px-8 rounded-lg transition duration-200"
            >
              Try Another Route
            </Link>
          </div>
        </div>
      </main>
    )
  }

  const formattedDate = new Date(date).toLocaleDateString('en-US', {
    weekday: 'short',
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  })

  return (
    <main className="min-h-screen bg-gray-50">
      <div className="bg-white border-b border-gray-200 py-4">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Link href="/" className="hover:text-purple-600">Home</Link>
            <span>/</span>
            <span>Search Results</span>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 max-w-7xl">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Sidebar - Filters */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 sticky top-4">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-lg font-bold text-gray-900">Filters</h2>
                <button className="text-sm text-purple-600 hover:text-purple-700 font-medium">
                  Reset All
                </button>
              </div>

              <div className="space-y-6">
                {/* Sort By */}
                <div>
                  <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide mb-3">
                    Sort By
                  </h3>
                  <div className="space-y-2">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="radio" name="sort" className="text-purple-600" defaultChecked />
                      <span className="text-sm text-gray-700">Best Match</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="radio" name="sort" className="text-purple-600" />
                      <span className="text-sm text-gray-700">Price: Low to High</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="radio" name="sort" className="text-purple-600" />
                      <span className="text-sm text-gray-700">Departure Time</span>
                    </label>
                  </div>
                </div>

                {/* Bus Type */}
                <div>
                  <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide mb-3">
                    Bus Type
                  </h3>
                  <div className="space-y-2">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" className="text-purple-600" defaultChecked />
                      <span className="text-sm text-gray-700">AC Sleeper</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" className="text-purple-600" />
                      <span className="text-sm text-gray-700">Non-AC Seater</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" className="text-purple-600" />
                      <span className="text-sm text-gray-700">Luxury / Volvo</span>
                    </label>
                  </div>
                </div>

                {/* Price Range */}
                <div>
                  <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide mb-3">
                    Price Range
                  </h3>
                  <div className="space-y-3">
                    <input type="range" min="0" max="2500" className="w-full" />
                    <div className="flex justify-between text-xs text-gray-600">
                      <span>₹450</span>
                      <span>₹2500</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Route Header */}
            <div className="mb-6">
              <div className="flex items-center justify-between mb-2">
                <h1 className="text-3xl font-bold text-gray-900">
                  {route.fromName} to {route.toName}
                </h1>
                <button className="text-purple-600 hover:text-purple-700">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
                  </svg>
                </button>
              </div>
              <div className="flex items-center gap-4 text-sm text-purple-600">
                <span>{formattedDate}</span>
                <span>•</span>
                <span>1 Adult</span>
                <span>•</span>
                <span>Direct Buses</span>
              </div>
              <div className="mt-2 flex items-center gap-2 text-xs text-gray-500">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span>Last Updated: 7 mins ago</span>
                <button className="text-purple-600 hover:text-purple-700 font-medium ml-2">
                  Modify Search
                </button>
              </div>
            </div>

            {/* Verdict Card */}
            <VerdictCard platforms={route.platforms} />

            {/* Price Comparison */}
            <div className="mb-6">
              <PriceComparisonTable platforms={route.platforms} />
            </div>

            {/* Route Map Section */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="p-6 border-b border-gray-200">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-bold text-gray-900">Route Map</h2>
                  <button className="text-purple-600 hover:text-purple-700 font-medium text-sm flex items-center gap-1">
                    View Live Tracking
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </button>
                </div>
                <p className="text-sm text-gray-600 mt-1">268 km (Approx. 5h 30m)</p>
              </div>
              <div className="bg-gray-100 h-64 flex items-center justify-center text-gray-400">
                <div className="text-center">
                  <svg className="w-16 h-16 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                  </svg>
                  <p className="text-sm">Interactive map view</p>
                </div>
              </div>
            </div>

            {/* Platform Buttons */}
            <div className="mt-6">
              <PlatformButtons platforms={route.platforms} date={date} />
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}