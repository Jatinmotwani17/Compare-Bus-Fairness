'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'

interface City {
  id: string
  name: string
  state: string
}

interface SearchFormProps {
  cities: City[]
}

export default function SearchForm({ cities }: SearchFormProps) {
  const router = useRouter()
  const [fromCity, setFromCity] = useState('')
  const [toCity, setToCity] = useState('')
  const [date, setDate] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    if (!fromCity || !toCity || !date) {
      setError('Please fill all fields')
      return
    }

    if (fromCity === toCity) {
      setError('From and To cities must be different')
      return
    }

    const routeId = `${fromCity}-${toCity}`
    router.push(`/results/${routeId}?date=${date}`)
  }

  const tomorrow = new Date()
  tomorrow.setDate(tomorrow.getDate() + 1)
  const minDate = tomorrow.toISOString().split('T')[0]

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">From City</label>
        <select value={fromCity} onChange={(e) => setFromCity(e.target.value)} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
          <option value="">Select departure city</option>
          {cities.map(city => (
            <option key={city.id} value={city.id}>{city.name}</option>
          ))}
        </select>
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">To City</label>
        <select value={toCity} onChange={(e) => setToCity(e.target.value)} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
          <option value="">Select destination city</option>
          {cities.map(city => (
            <option key={city.id} value={city.id}>{city.name}</option>
          ))}
        </select>
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Travel Date</label>
        <input type="date" value={date} onChange={(e) => setDate(e.target.value)} min={minDate} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
      </div>
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">{error}</div>
      )}
      <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition duration-200">Compare Prices</button>
      <p className="text-xs text-gray-500 text-center">Prices are manually updated. Last refresh: Today, 10 AM</p>
    </form>
  )
}
