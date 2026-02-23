'use client'

import { useRouter, usePathname } from 'next/navigation'
import { useQueryState, parseAsInteger, parseAsString } from 'nuqs'
import { ChevronDown, SlidersHorizontal, X } from 'lucide-react'
import { cn } from '@/lib/utils'

const PRICE_OPTIONS = [
  { label: 'No Min', value: '' },
  { label: '$150K', value: '150000' },
  { label: '$200K', value: '200000' },
  { label: '$250K', value: '250000' },
  { label: '$300K', value: '300000' },
  { label: '$350K', value: '350000' },
  { label: '$400K', value: '400000' },
  { label: '$450K', value: '450000' },
  { label: '$500K', value: '500000' },
  { label: '$600K', value: '600000' },
  { label: '$750K', value: '750000' },
  { label: '$1M',   value: '1000000' },
  { label: '$1.5M', value: '1500000' },
  { label: '$2M+',  value: '2000000' },
]

const MAX_PRICE_OPTIONS = [
  { label: 'No Max', value: '' },
  { label: '$250K',  value: '250000' },
  { label: '$300K',  value: '300000' },
  { label: '$350K',  value: '350000' },
  { label: '$400K',  value: '400000' },
  { label: '$500K',  value: '500000' },
  { label: '$600K',  value: '600000' },
  { label: '$750K',  value: '750000' },
  { label: '$1M',    value: '1000000' },
  { label: '$1.5M',  value: '1500000' },
  { label: '$2M',    value: '2000000' },
  { label: '$3M+',   value: '3000000' },
]

const BEDS_OPTIONS = [{ label: 'Any Beds', value: '' }, ...['1','2','3','4','5'].map(n => ({ label: `${n}+ Beds`, value: n }))]
const BATHS_OPTIONS = [{ label: 'Any Baths', value: '' }, ...['1','2','3','4'].map(n => ({ label: `${n}+ Baths`, value: n }))]
const TYPE_OPTIONS = [
  { label: 'All Types', value: '' },
  { label: 'Single Family', value: 'Residential' },
  { label: 'Condo / Townhome', value: 'ResidentialIncome' },
  { label: 'Multi-Family', value: 'ResidentialIncome' },
  { label: 'Land', value: 'Land' },
]
const SORT_OPTIONS = [
  { label: 'Newest First', value: 'newest' },
  { label: 'Price: High → Low', value: 'price_desc' },
  { label: 'Price: Low → High', value: 'price_asc' },
  { label: 'Days on Market', value: 'days_on_market' },
]
const STATUS_OPTIONS = [
  { label: 'For Sale', value: 'Active' },
  { label: 'Pending', value: 'Pending' },
  { label: 'Sold', value: 'Closed' },
]

interface FilterBarProps {
  className?: string
}

export function FilterBar({ className }: FilterBarProps) {
  const [minPrice,      setMinPrice]      = useQueryState('minPrice',  parseAsString.withDefault(''))
  const [maxPrice,      setMaxPrice]      = useQueryState('maxPrice',  parseAsString.withDefault(''))
  const [minBeds,       setMinBeds]       = useQueryState('minBeds',   parseAsString.withDefault(''))
  const [minBaths,      setMinBaths]      = useQueryState('minBaths',  parseAsString.withDefault(''))
  const [propertyType,  setPropertyType]  = useQueryState('propertyType', parseAsString.withDefault(''))
  const [sortBy,        setSortBy]        = useQueryState('sortBy',    parseAsString.withDefault('newest'))
  const [status,        setStatus]        = useQueryState('status',    parseAsString.withDefault('Active'))
  const [location,      setLocation]      = useQueryState('location',  parseAsString.withDefault(''))

  const hasFilters = !!(minPrice || maxPrice || minBeds || minBaths || propertyType || location)

  function clearAll() {
    setMinPrice(''); setMaxPrice(''); setMinBeds(''); setMinBaths('')
    setPropertyType(''); setLocation('')
  }

  const selectCls = 'appearance-none bg-white border border-gray-200 rounded-md px-3 py-2 pr-8 text-sm text-gray-700 cursor-pointer outline-none hover:border-blue-400 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors'

  return (
    <div className={cn('bg-white border-b border-gray-200 sticky top-16 lg:top-20 z-30 shadow-sm', className)}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
        <div className="flex flex-wrap items-center gap-2">

          {/* Status */}
          <div className="relative">
            <select value={status} onChange={e => setStatus(e.target.value)} className={selectCls} aria-label="Status">
              {STATUS_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
            <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400 pointer-events-none" />
          </div>

          {/* Price range */}
          <div className="flex items-center gap-1">
            <div className="relative">
              <select value={minPrice} onChange={e => setMinPrice(e.target.value)} className={selectCls} aria-label="Min price">
                {PRICE_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.value ? o.label : 'Min Price'}</option>)}
              </select>
              <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400 pointer-events-none" />
            </div>
            <span className="text-gray-400 text-xs">–</span>
            <div className="relative">
              <select value={maxPrice} onChange={e => setMaxPrice(e.target.value)} className={selectCls} aria-label="Max price">
                {MAX_PRICE_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.value ? o.label : 'Max Price'}</option>)}
              </select>
              <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400 pointer-events-none" />
            </div>
          </div>

          {/* Beds */}
          <div className="relative">
            <select value={minBeds} onChange={e => setMinBeds(e.target.value)} className={selectCls} aria-label="Beds">
              {BEDS_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
            <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400 pointer-events-none" />
          </div>

          {/* Baths */}
          <div className="relative">
            <select value={minBaths} onChange={e => setMinBaths(e.target.value)} className={selectCls} aria-label="Baths">
              {BATHS_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
            <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400 pointer-events-none" />
          </div>

          {/* Property type */}
          <div className="relative">
            <select value={propertyType} onChange={e => setPropertyType(e.target.value)} className={selectCls} aria-label="Property type">
              {TYPE_OPTIONS.map(o => <option key={o.label} value={o.value}>{o.label}</option>)}
            </select>
            <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400 pointer-events-none" />
          </div>

          {/* Sort */}
          <div className="relative ml-auto">
            <select value={sortBy} onChange={e => setSortBy(e.target.value)} className={selectCls} aria-label="Sort by">
              {SORT_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
            <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400 pointer-events-none" />
          </div>

          {/* Clear filters */}
          {hasFilters && (
            <button
              onClick={clearAll}
              className="flex items-center gap-1 text-sm text-red-500 hover:text-red-700 transition-colors px-2 py-1.5"
            >
              <X className="w-3.5 h-3.5" /> Clear
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
