import Link from "next/link";
import routesData from "@/data/routes.json";
import VerdictCard from "@/components/VerdictCard";

export default async function ResultsPage({
  params,
  searchParams,
}: {
  params: Promise<{ routeId: string }>;
  searchParams: Promise<{ date: string }>;
}) {
  const { routeId } = await params;
  const { date } = await searchParams;

  // Find the route in our data
  const route = (routesData as any).routes?.find((r: any) => r.id === routeId);

  // If route not found
  if (!route) {
    return (
      <main className="min-h-screen bg-gray-50 py-8">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="bg-white rounded-lg shadow-lg p-8 text-center">
            <div className="text-6xl mb-4">😕</div>
            <h1 className="text-3xl font-bold mb-4 text-gray-800">
              Route Not Available
            </h1>
            <p className="text-gray-600 mb-6">
              We don't have price data for the route: <strong>{routeId}</strong>
            </p>
            <p className="text-sm text-gray-500 mb-6">
              We're currently tracking limited routes. Check back soon or try a
              different route!
            </p>
            <Link
              href="/"
              className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition duration-200"
            >
              ← Back to Search
            </Link>
            <Link
              href="/about"
              className="text-blue-600 hover:underline text-sm"
            >
              About
            </Link>
          </div>
        </div>
      </main>
    );
  }

  // Format date for display
  const formattedDate = new Date(date).toLocaleDateString("en-IN", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <main className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4 max-w-5xl">
        {/* Header */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-4">
            <Link
              href="/"
              className="text-blue-600 hover:underline"
            >
              ← Back to Search
            </Link>
            <Link
              href="/about"
              className="text-blue-600 hover:underline text-sm"
            >
              About
            </Link>
          </div>
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            {route.fromName} → {route.toName}
          </h1>
          <p className="text-gray-600">{formattedDate}</p>
          <p className="text-sm text-gray-500 mt-2">
            Last updated: {new Date(route.lastUpdated).toLocaleString("en-IN")}
          </p>
        </div>

        {/* Verdict Card */}
        <VerdictCard platforms={route.platforms} />

        {/* Price Comparison Table */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-2xl font-bold mb-6 text-gray-800">
            Price Comparison
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 px-4">Platform</th>
                  <th className="text-right py-3 px-4">Current Price</th>
                  <th className="text-right py-3 px-4">Normal Range</th>
                </tr>
              </thead>
              <tbody>
                {route.platforms.map((platform: any) => (
                  <tr key={platform.name} className="border-b">
                    <td className="py-3 px-4 font-medium">{platform.name}</td>
                    <td className="text-right py-3 px-4">
                      ₹{platform.currentPrice}
                    </td>
                    <td className="text-right py-3 px-4 text-gray-600">
                      ₹{platform.normalPriceMin} - ₹{platform.normalPriceMax}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Platform Buttons */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-xl font-bold mb-4 text-gray-800">
            Ready to Book?
          </h2>
          <p className="text-gray-600 mb-6">
            Click to visit the platform and search for your bus
          </p>
          <div className="flex flex-wrap gap-4">
            {route.platforms.map((platform: any) => (
              <a
                key={platform.name}
                href={platform.urlTemplate}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition duration-200"
              >
                Book on {platform.name}
              </a>
            ))}
          </div>
        </div>

        {/* Disclaimer */}
        {/* Enhanced Disclaimer */}
        <div className="bg-yellow-50 border-2 border-yellow-300 rounded-lg p-6 text-sm">
          <div className="flex items-start gap-3 mb-4">
            <span className="text-2xl">⚠️</span>
            <div>
              <h3 className="font-bold text-gray-800 mb-2">
                Important Disclaimer
              </h3>
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                <li>
                  <strong>Manual Updates:</strong> Prices are manually collected
                  and may be outdated. Last updated:{" "}
                  {new Date(route.lastUpdated).toLocaleDateString("en-IN")}
                </li>
                <li>
                  <strong>No Guarantees:</strong> Always verify final prices on
                  the booking platform before payment
                </li>
                <li>
                  <strong>Indicative Only:</strong> This is a decision-support
                  tool, not a booking guarantee
                </li>
                <li>
                  <strong>No Commission:</strong> We don't earn money from your
                  bookings—this is a free community tool
                </li>
              </ul>
            </div>
          </div>
          <div className="text-center pt-4 border-t border-yellow-200">
            <p className="text-xs text-gray-600">
              Have feedback or found incorrect data?{" "}
              <Link href="/about" className="text-blue-600 hover:underline">
                Contact us
              </Link>
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
