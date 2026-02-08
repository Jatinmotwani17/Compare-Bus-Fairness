import Link from 'next/link'

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-purple-600 to-purple-700 text-white py-20">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="flex items-center gap-2 text-purple-200 mb-4">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
            </svg>
            <span className="uppercase text-sm font-semibold tracking-wide">Our Mission</span>
          </div>
          <h1 className="text-5xl font-bold mb-6">
            Empowering travelers with{" "}
            <span className="text-purple-200">honest data</span>.
          </h1>
          <p className="text-xl text-purple-100 max-w-3xl">
            FairBus is a modern platform dedicated to price transparency. We believe every budget-conscious traveler deserves to find the fairest bus ticket deals through rigorous, data-driven analysis.
          </p>
          <div className="flex gap-4 mt-8">
            <button className="bg-white text-purple-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition">
              Start Comparing
            </button>
            <button className="border-2 border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white hover:text-purple-600 transition">
              Our Methodology
            </button>
          </div>
        </div>
      </div>

      {/* Why FairBus Section */}
      <div className="py-20 bg-white">
        <div className="container mx-auto px-4 max-w-5xl">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-4">Why FairBus?</h2>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
            Traditional booking sites hide fees and manipulate prices. We built a system that puts the power back in your hands.
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Real-time Pricing</h3>
              <p className="text-gray-600">
                Access the most current fares directly from multiple bus operators simultaneously with zero lag.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Carrier Partnerships</h3>
              <p className="text-gray-600">
                Direct integrations with top carriers ensure private data integrity and exclusive access to fair pricing tiers.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Community Verified</h3>
              <p className="text-gray-600">
                Crowd-sourced feedback helps us verify onboard amenities and actual trip experiences in real-time.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* How We Calculate Fairness */}
      <div className="py-20 bg-purple-50">
        <div className="container mx-auto px-4 max-w-5xl">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            How we calculate fairness
          </h2>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
            Our proprietary algorithm analyzes hundreds of data points to ensure you never overpay for your journey.
          </p>

          <div className="bg-white rounded-3xl p-12 shadow-xl">
            <div className="space-y-8">
              <div className="flex items-start gap-6">
                <div className="bg-purple-100 text-purple-600 rounded-xl px-4 py-2 font-bold flex-shrink-0">
                  01
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Distance-to-Price Ratio</h3>
                  <p className="text-gray-600">
                    Analyzing the cost per mile relative to regional averages.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-6">
                <div className="bg-purple-100 text-purple-600 rounded-xl px-4 py-2 font-bold flex-shrink-0">
                  02
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Historical Benchmarking</h3>
                  <p className="text-gray-600">
                    Comparing current prices against 24 months of historical data.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-6">
                <div className="bg-purple-100 text-purple-600 rounded-xl px-4 py-2 font-bold flex-shrink-0">
                  03
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Amenity Weighted Value</h3>
                  <p className="text-gray-600">
                    Factoring in Wi-Fi, legroom, and power outlets into the final value score.
                  </p>
                </div>
              </div>

              <div className="mt-8 p-6 bg-purple-50 rounded-2xl text-center">
                <div className="text-5xl font-bold text-purple-600 mb-2">8.4</div>
                <div className="text-gray-600 font-medium">Average FairBus Score</div>
                <div className="flex justify-center gap-2 mt-4">
                  <div className="h-2 w-16 bg-purple-600 rounded"></div>
                  <div className="h-2 w-16 bg-purple-600 rounded"></div>
                  <div className="h-2 w-16 bg-purple-400 rounded"></div>
                </div>
              </div>
            </div>
            <div className="mt-8 text-center">
              <button className="bg-purple-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-purple-700 transition inline-flex items-center gap-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                Read our Whitepaper
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Our Data Sources */}
      <div className="py-20 bg-white">
        <div className="container mx-auto px-4 max-w-5xl">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-4">Our Data Sources</h2>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
            We aggregate data from over 200+ global providers to give you the full picture.
          </p>

          <div className="grid grid-cols-2 md:grid-cols-6 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="bg-gray-100 rounded-xl p-6 flex items-center justify-center h-24 hover:bg-gray-200 transition">
                <div className="w-12 h-12 bg-gray-300 rounded"></div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="py-16">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="bg-gradient-to-br from-purple-600 to-purple-700 rounded-3xl p-12 text-center text-white shadow-2xl">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready for a fairer journey?
            </h2>
            <p className="text-lg mb-8 text-purple-100">
              Join 50,000+ travelers who use FairBus every month to save an average of 22% on their tickets.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="px-8 py-3 bg-white text-purple-600 font-semibold rounded-lg hover:bg-gray-100 transition">
                Get Started Free
              </button>
              <button className="px-8 py-3 border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-purple-600 transition">
                Contact Sales
              </button>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}

