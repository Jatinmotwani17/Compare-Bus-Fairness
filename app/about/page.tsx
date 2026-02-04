import Link from 'next/link'

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4 max-w-3xl">
        <Link 
          href="/"
          className="text-blue-600 hover:underline mb-6 inline-block"
        >
          ← Back to Home
        </Link>

        <div className="bg-white rounded-lg shadow-lg p-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-6">About Bus Price Fairness</h1>

          {/* Mission */}
          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-3">Our Mission</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              During festivals and peak travel periods, bus ticket prices can surge 2-3x their normal rates. 
              Travelers often book blindly without knowing if they're overpaying or which platform offers the fairest deal.
            </p>
            <p className="text-gray-700 leading-relaxed">
              <strong>Bus Price Fairness</strong> is a decision-support tool that helps you understand whether 
              current bus prices are normal, high, or very high compared to typical rates—so you can make informed booking decisions.
            </p>
          </section>

          {/* How It Works */}
          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-3">How It Works</h2>
            <div className="bg-blue-50 rounded-lg p-6">
              <ol className="list-decimal list-inside space-y-3 text-gray-700">
                <li><strong>Historical Data Collection:</strong> We manually track bus prices across major platforms during normal (non-peak) periods to establish baseline normal price ranges.</li>
                <li><strong>Current Price Comparison:</strong> We compare todays prices against these historical baselines.</li>
                <li><strong>Fairness Analysis:</strong> We calculate how much higher (or lower) current prices are compared to normal ranges.</li>
                <li><strong>Clear Verdict:</strong> You get a simple green/yellow/red signal indicating whether prices are normal, high, or very high.</li>
                <li><strong>Best Option:</strong> If prices are elevated, we highlight the least unfair platform to book from.</li>
              </ol>
            </div>
          </section>

          {/* What We Are NOT */}
          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-3">What We Are NOT</h2>
            <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4">
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                <li>We are <strong>NOT</strong> a booking platform—we redirect you to RedBus, AbhiBus, etc.</li>
                <li>We do <strong>NOT</strong> guarantee real-time accuracy—prices are manually updated</li>
                <li>We do <strong>NOT</strong> earn commissions from bookings—this is a free decision-support tool</li>
                <li>We are <strong>NOT</strong> responsible for final booking prices—always verify on the platform</li>
              </ul>
            </div>
          </section>

          {/* Footer */}
          <div className="border-t pt-6 mt-8">
            <p className="text-sm text-gray-600 text-center">
              Built with ❤️ for Indian travelers | Not affiliated with any booking platform
            </p>
          </div>
        </div>
      </div>
    </main>
  )
}
