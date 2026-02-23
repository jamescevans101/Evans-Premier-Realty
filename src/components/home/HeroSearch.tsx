'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Search, SlidersHorizontal, ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'

const PRICE_OPTIONS = [
  { label: 'No Min', value: '' },
  { label: '$200K', value: '200000' },
  { label: '$300K', value: '300000' },
  { label: '$400K', value: '400000' },
  { label: '$500K', value: '500000' },
  { label: '$600K', value: '600000' },
  { label: '$750K', value: '750000' },
  { label: '$1M', value: '1000000' },
]

const MAX_PRICE_OPTIONS = [
  { label: 'No Max', value: '' },
  { label: '$300K', value: '300000' },
  { label: '$400K', value: '400000' },
  { label: '$500K', value: '500000' },
  { label: '$600K', value: '600000' },
  { label: '$750K', value: '750000' },
  { label: '$1M', value: '1000000' },
  { label: '$1.5M+', value: '1500000' },
]

const BEDS_OPTIONS = [
  { label: 'Any', value: '' },
  { label: '1+', value: '1' },
  { label: '2+', value: '2' },
  { label: '3+', value: '3' },
  { label: '4+', value: '4' },
  { label: '5+', value: '5' },
]

const TYPE_OPTIONS = [
  { label: 'Any Type', value: '' },
  { label: 'Single Family', value: 'single-family' },
  { label: 'Condo / Townhome', value: 'condo' },
  { label: 'Multi-Family', value: 'multi-family' },
  { label: 'Land', value: 'land' },
]

interface HeroSearchProps {
  className?: string
}

export function HeroSearch({ className }: HeroSearchProps) {
  const router = useRouter()
  const [location, setLocation] = useState('')
  const [minPrice, setMinPrice] = useState('')
  const [maxPrice, setMaxPrice] = useState('')
  const [beds, setBeds] = useState('')
  const [propertyType, setPropertyType] = useState('')
  const [showAdvanced, setShowAdvanced] = useState(false)

  function handleSearch(e: React.FormEvent) {
    e.preventDefault()
    const params = new URLSearchParams()
    if (location) params.set('location', location)
    if (minPrice) params.set('minPrice', minPrice)
    if (maxPrice) params.set('maxPrice', maxPrice)
    if (beds) params.set('minBeds', beds)
    if (propertyType) params.set('propertyType', propertyType)
    router.push(`/search?${params.toString()}`)
  }

  return (
    <div className={cn('w-full', className)}>
      <form onSubmit={handleSearch}>
        {/* Main search bar */}
        <div className="bg-white rounded-xl shadow-2xl border border-gray-100 overflow-hidden">
          <div className="flex flex-col sm:flex-row">
            {/* Location input */}
            <div className="flex-1 flex items-center gap-3 px-4 py-3 border-b sm:border-b-0 sm:border-r border-gray-100">
              <Search className="w-5 h-5 text-gray-400 flex-shrink-0" />
              <input
                type="text"
                placeholder="City, neighborhood, ZIP, or address..."
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="flex-1 text-gray-800 placeholder-gray-400 text-sm outline-none bg-transparent"
              />
            </div>

            {/* Price filter */}
            <div className="flex items-center sm:border-r border-gray-100">
              <div className="relative flex-1 sm:w-28">
                <select
                  value={minPrice}
                  onChange={(e) => setMinPrice(e.target.value)}
                  className="w-full appearance-none px-3 py-3 text-sm text-gray-700 bg-transparent outline-none cursor-pointer pr-7"
                  aria-label="Minimum price"
                >
                  {PRICE_OPTIONS.map((o) => (
                    <option key={o.value} value={o.value}>{o.label}</option>
                  ))}
                </select>
                <ChevronDown className="absolute right-1 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
              </div>
              <span className="text-gray-300 px-1">–</span>
              <div className="relative flex-1 sm:w-28">
                <select
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(e.target.value)}
                  className="w-full appearance-none px-3 py-3 text-sm text-gray-700 bg-transparent outline-none cursor-pointer pr-7"
                  aria-label="Maximum price"
                >
                  {MAX_PRICE_OPTIONS.map((o) => (
                    <option key={o.value} value={o.value}>{o.label}</option>
                  ))}
                </select>
                <ChevronDown className="absolute right-1 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
              </div>
            </div>

            {/* Beds */}
            <div className="relative sm:w-24 border-r border-gray-100">
              <select
                value={beds}
                onChange={(e) => setBeds(e.target.value)}
                className="w-full appearance-none px-3 py-3 text-sm text-gray-700 bg-transparent outline-none cursor-pointer pr-7"
                aria-label="Minimum bedrooms"
              >
                {BEDS_OPTIONS.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.value ? `${o.label} Beds` : 'Beds'}
                  </option>
                ))}
              </select>
              <ChevronDown className="absolute right-1 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
            </div>

            {/* Property Type */}
            <div className="relative sm:w-36 border-r border-gray-100">
              <select
                value={propertyType}
                onChange={(e) => setPropertyType(e.target.value)}
                className="w-full appearance-none px-3 py-3 text-sm text-gray-700 bg-transparent outline-none cursor-pointer pr-7"
                aria-label="Property type"
              >
                {TYPE_OPTIONS.map((o) => (
                  <option key={o.value} value={o.value}>{o.label}</option>
                ))}
              </select>
              <ChevronDown className="absolute right-1 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
            </div>

            {/* Search button */}
            <button
              type="submit"
              className="flex items-center justify-center gap-2 bg-blue-700 hover:bg-blue-600 text-white font-semibold px-6 py-3 transition-colors duration-150 sm:rounded-none sm:rounded-r-xl"
            >
              <Search className="w-4 h-4" />
              <span>Search</span>
            </button>
          </div>
        </div>

        {/* Advanced search toggle */}
        <div className="flex items-center gap-3 mt-3">
          <button
            type="button"
            onClick={() => setShowAdvanced(!showAdvanced)}
            className="flex items-center gap-1.5 text-white/80 hover:text-white text-sm transition-colors"
          >
            <SlidersHorizontal className="w-4 h-4" />
            Advanced Search
            <ChevronDown
              className={cn(
                'w-3.5 h-3.5 transition-transform',
                showAdvanced && 'rotate-180'
              )}
            />
          </button>
        </div>

        {/* Advanced filters panel */}
        {showAdvanced && (
          <div className="mt-3 bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              <div>
                <label className="text-white/80 text-xs mb-1 block">Min Sqft</label>
                <input
                  type="number"
                  placeholder="e.g. 1500"
                  className="w-full bg-white/20 text-white placeholder-white/50 rounded-md px-3 py-2 text-sm outline-none focus:bg-white/30"
                />
              </div>
              <div>
                <label className="text-white/80 text-xs mb-1 block">Max Sqft</label>
                <input
                  type="number"
                  placeholder="e.g. 4000"
                  className="w-full bg-white/20 text-white placeholder-white/50 rounded-md px-3 py-2 text-sm outline-none focus:bg-white/30"
                />
              </div>
              <div>
                <label className="text-white/80 text-xs mb-1 block">Year Built Min</label>
                <input
                  type="number"
                  placeholder="e.g. 2000"
                  className="w-full bg-white/20 text-white placeholder-white/50 rounded-md px-3 py-2 text-sm outline-none focus:bg-white/30"
                />
              </div>
              <label className="flex items-center gap-2 text-white text-sm cursor-pointer">
                <input type="checkbox" className="rounded accent-blue-500" />
                Pool
              </label>
              <label className="flex items-center gap-2 text-white text-sm cursor-pointer">
                <input type="checkbox" className="rounded accent-blue-500" />
                Garage
              </label>
            </div>
            <button
              type="submit"
              className="mt-4 bg-blue-700 hover:bg-blue-600 text-white font-semibold px-6 py-2 rounded-md text-sm transition-colors"
            >
              Apply Filters
            </button>
          </div>
        )}
      </form>
    </div>
  )
}
