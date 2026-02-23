import type { Metadata } from 'next'
import { Suspense } from 'react'
import { SearchResults } from '@/components/search/SearchResults'
import { FilterBar } from '@/components/search/FilterBar'

export const metadata: Metadata = {
  title: 'Search San Antonio Homes For Sale',
  description:
    'Search active MLS listings across San Antonio, Alamo Ranch, Stone Oak, Boerne, Helotes, Alamo Heights, and The Dominion. Filter by price, beds, baths, and more.',
}

// Search pages are dynamic — no ISR, always fresh
export const dynamic = 'force-dynamic'

interface SearchPageProps {
  searchParams: Promise<{
    location?: string
    minPrice?: string
    maxPrice?: string
    minBeds?: string
    minBaths?: string
    propertyType?: string
    status?: string
    sortBy?: string
    page?: string
  }>
}

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const params = await searchParams

  return (
    <div className="min-h-screen bg-background">
      {/* Sticky filter bar */}
      <Suspense>
        <FilterBar />
      </Suspense>

      {/* Results */}
      <Suspense fallback={<SearchSkeleton />}>
        <SearchResults searchParams={params} />
      </Suspense>
    </div>
  )
}

function SearchSkeleton() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {[...Array(9)].map((_, i) => (
          <div key={i} className="rounded-xl overflow-hidden bg-white shadow-card animate-pulse">
            <div className="aspect-[4/3] bg-gray-200" />
            <div className="p-4 space-y-3">
              <div className="h-4 bg-gray-200 rounded w-1/2" />
              <div className="h-3 bg-gray-100 rounded w-3/4" />
              <div className="h-3 bg-gray-100 rounded w-2/3" />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
