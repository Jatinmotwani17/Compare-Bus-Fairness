import SearchForm from "@/components/SearchForm";
import citiesData from "@/data/cities.json";
import routesData from "@/data/routes.json";
import Link from "next/link";

export default function Home() {
  const cities = citiesData.cities;
  const popularRoutes = routesData.routes.slice(0, 3);
  const nextWeek = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);
  const defaultDate = nextWeek.toISOString().split("T")[0];

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-gray-50 to-purple-50 py-20">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="text-center mb-12">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              Stop Overpaying for{" "}
              <span className="text-purple-600">Bus Tickets</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Compare prices across 50+ carriers and find the fairest deals in
              seconds. Transparency in every mile.
            </p>
          </div>

          {/* Search Form */}
          <div className="max-w-4xl mx-auto">
            <SearchForm cities={cities} />
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="py-12 bg-white border-y border-gray-200">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-purple-600 mb-2">
                50+
              </div>
              <div className="text-sm text-gray-600 uppercase tracking-wide">
                Carriers
              </div>
            </div>
            <div>
              <div className="text-4xl font-bold text-purple-600 mb-2">
                10k+
              </div>
              <div className="text-sm text-gray-600 uppercase tracking-wide">
                Daily Routes
              </div>
            </div>
            <div>
              <div className="text-4xl font-bold text-purple-600 mb-2">0$</div>
              <div className="text-sm text-gray-600 uppercase tracking-wide">
                Booking Fees
              </div>
            </div>
            <div>
              <div className="text-4xl font-bold text-purple-600 mb-2">
                24/7
              </div>
              <div className="text-sm text-gray-600 uppercase tracking-wide">
                Support
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Popular Routes */}
      <div className="py-16">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold text-gray-900">Popular Routes</h2>
            <Link
              href="#all"
              className="text-purple-600 hover:text-purple-700 font-medium flex items-center gap-2"
            >
              View all
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </Link>
          </div>
          <p className="text-gray-600 mb-8">
            The most traveled paths at the fairest prices.
          </p>

          <div className="grid md:grid-cols-3 gap-6">
            {popularRoutes.map((route) => {
              const minPrice = Math.min(
                ...route.platforms.map((p) => p.currentPrice)
              );
              const fairnessScore =
                route.platforms[0].currentPrice <=
                route.platforms[0].normalPriceMax
                  ? 9.8
                  : 8.5;

              return (
                <Link
                  key={route.id}
                  href={`/results/${route.id}?date=${defaultDate}`}
                  className="group bg-white rounded-xl p-6 shadow-sm hover:shadow-lg transition-all duration-200 border border-gray-100"
                >
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 text-lg font-semibold text-gray-900 mb-1">
                        <span>{route.fromName}</span>
                        <svg
                          className="w-5 h-5 text-gray-400"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M17 8l4 4m0 0l-4 4m4-4H3"
                          />
                        </svg>
                        <span>{route.toName}</span>
                      </div>
                      <p className="text-sm text-gray-500">
                        4h 15m average duration
                      </p>
                    </div>
                    <span className="bg-green-100 text-green-700 text-xs font-semibold px-2 py-1 rounded uppercase">
                      Great Deal
                    </span>
                  </div>

                  <div className="flex justify-between items-end">
                    <div>
                      <div className="text-sm text-gray-500 mb-1">From</div>
                      <div className="text-2xl font-bold text-gray-900">
                        ₹{minPrice}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm text-gray-500 mb-1">
                        Fairness Score
                      </div>
                      <div className="flex items-center gap-1">
                        <span className="text-xl font-bold text-green-600">
                          ● {fairnessScore}/10
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="py-16">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="bg-gradient-to-br from-purple-600 to-purple-700 rounded-3xl p-12 text-center text-white shadow-2xl">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to find your next adventure?
            </h2>
            <p className="text-lg mb-8 text-purple-100">
              Join 200,000+ travelers who use FairBus to save up to 40% on every
              trip.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-6 py-3 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white"
              />
              <button className="px-8 py-3 bg-white text-purple-600 font-semibold rounded-lg hover:bg-gray-100 transition">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
