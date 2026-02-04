'use client'

interface Platform {
  name: string
  currentPrice: number
  normalPriceMin: number
  normalPriceMax: number
  urlTemplate: string
}

interface PlatformButtonsProps {
  platforms: Platform[]
  date: string
}

export default function PlatformButtons({ platforms, date }: PlatformButtonsProps) {
  const handleRedirect = (url: string, platformName: string) => {
    // Open in new tab
    window.open(url, '_blank')
    
    // Optional: Track which platform was clicked
    console.log(`User clicked: ${platformName}`)
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {platforms.map((platform) => (
        <button
          key={platform.name}
          onClick={() => handleRedirect(platform.urlTemplate, platform.name)}
          className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-4 px-6 rounded-lg transition duration-200 flex flex-col items-center gap-2"
        >
          <span className="text-lg">Book on {platform.name}</span>
          <span className="text-sm opacity-90">₹{platform.currentPrice}</span>
        </button>
      ))}
    </div>
  )
}