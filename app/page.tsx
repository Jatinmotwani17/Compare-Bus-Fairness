import SearchForm from "@/components/SearchForm";
import citiesData from "@/data/cities.json";
import Link from "next/link";
import routesData from '@/data/routes.json'

export default function Home() {
  const cities = citiesData.cities;

  return (
    <main className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-800 mb-3">
            🚌 Bus Price Fairness
          </h1>
          <p className="text-xl text-gray-600 mb-2">
            Are you overpaying for your bus ticket?
          </p>
          <p className="text-sm text-gray-500">
            Compare prices across platforms and see if you're paying more than
            usual
          </p>
        </div>

        {/* Navigation */}
        <div className="text-center mb-6">
          <Link href="/about" className="text-blue-600 hover:underline text-sm">
            About this tool
          </Link>
        </div>

        {/* Search Form Card */}
        <div className="bg-white rounded-xl shadow-xl p-8 mb-8">
          <SearchForm cities={cities} />
        </div>

        {/* Popular Routes */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">
            🔥 Popular Routes
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {routesData.routes.slice(0, 6).map((route) => {
              const nextWeek = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);
              const defaultDate = nextWeek.toISOString().split("T")[0];

              return (
                <Link
                  key={route.id}
                  href={`/results/${route.id}?date=${defaultDate}`}
                  className="bg-white border-2 border-gray-200 rounded-lg p-4 hover:border-blue-500 hover:shadow-md transition duration-200 group"
                >
                  <div className="flex justify-between items-center">
                    <div>
                      <span className="font-semibold text-gray-800 block">
                        {route.fromName} → {route.toName}
                      </span>
                      <span className="text-xs text-gray-500">
                        From ₹{route.platforms[0].normalPriceMin}
                      </span>
                    </div>
                    <span className="text-blue-600 text-sm group-hover:translate-x-1 transition-transform">
                      View →
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
          <p className="text-xs text-gray-500 mt-3 text-center">
            Click any route to see current price analysis
          </p>
        </div>

        {/* How It Works */}
        <div className="bg-blue-50 rounded-lg p-6 text-sm text-gray-700">
          <h3 className="font-semibold mb-3">How it works:</h3>
          <ol className="list-decimal list-inside space-y-2">
            <li>Enter your travel route and date</li>
            <li>We compare current prices against normal price ranges</li>
            <li>See if you're overpaying (and by how much)</li>
            <li>Get redirected to the best platform to book</li>
          </ol>
        </div>
      </div>
    </main>
  );
}
