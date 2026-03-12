import Link from 'next/link'
import { MapPin, AlertCircle, ArrowLeft, ArrowRight } from 'lucide-react'
import { ListingCard } from '@/components/listing/ListingCard'
import { searchListingsPaginated } from '@/lib/simplyrets'
import { formatNumber } from '@/lib/utils'
import type { ListingFilters } from '@/types/listings'

interface SearchResultsProps {
  searchParams: {
    location?: string
    minPrice?: string
    maxPrice?: string
    minBeds?: string
    minBaths?: string
    propertyType?: string
    status?: string
    sortBy?: string
    page?: string
  }
}

export async function SearchResults({ searchParams: sp }: SearchResultsProps) {
  const filters: ListingFilters = {
    location:     sp.location     || undefined,
    minPrice:     sp.minPrice     ? Number(sp.minPrice)  : undefined,
    maxPrice:     sp.maxPrice     ? Number(sp.maxPrice)  : undefined,
    minBeds:      sp.minBeds      ? Number(sp.minBeds)   : undefined,
    minBaths:     sp.minBaths     ? Number(sp.minBaths)  : undefined,
    propertyType: sp.propertyType || undefined,
    status:       sp.status       || 'Active',
    sortBy:       (sp.sortBy as ListingFilters['sortBy']) || 'newest',
    page:         sp.page         ? Number(sp.page)      : 1,
    limit:        24,
  }

  let results = { listings: [], total: 0, page: 1, totalPages: 0, hasMore: false } as Awaited<ReturnType<typeof searchListingsPaginated>>

  try {
    results = await searchListingsPaginated(filters)
  } catch (err) {
    console.error('[SearchResults] DB error:', err)
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <AlertCircle className="w-12 h-12 text-red-400 mx-auto mb-4" />
        <h2 className="text-xl font-semibold text-gray-700 mb-2">Unable to load listings</h2>
        <p className="text-gray-500">Please try again in a moment.</p>
      </div>
    )
  }

  const { listings, total, page, totalPages } = results

  // Build pagination URL helper
  function pageUrl(p: number) {
    const qs = new URLSearchParams()
    Object.entries(sp).forEach(([k, v]) => { if (v && k !== 'page') qs.set(k, v) })
    if (p > 1) qs.set('page', String(p))
    return `/search?${qs.toString()}`
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      {/* Result count header */}
      <div className="flex items-center justify-between mb-6">
        <p className="text-gray-600 text-sm">
          {total > 0
            ? <><span className="font-semibold text-navy">{formatNumber(total)}</span> {total === 1 ? 'home' : 'homes'} found{sp.location ? ` near "${sp.location}"` : ''}</>
            : 'No listings match your search'
          }
        </p>
        {total > 0 && (
          <p className="text-gray-400 text-xs">Page {page} of {totalPages}</p>
        )}
      </div>

      {/* No results state */}
      {listings.length === 0 && (
        <div className="text-center py-20">
          <MapPin className="w-16 h-16 text-gray-200 mx-auto mb-4" />
          <h2 className="text-xl font-semibold text-gray-600 mb-2">No listings found</h2>
          <p className="text-gray-400 mb-6">Try adjusting your filters or searching a different area.</p>
          <Link href="/search" className="btn-primary inline-flex">Clear All Filters</Link>
        </div>
      )}

      {/* Listing grid */}
      {listings.length > 0 && (
        <>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {listings.map((listing, i) => (
              <ListingCard key={listing.id} listing={listing} priority={i < 4} />
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <nav className="flex items-center justify-center gap-2 mt-10" aria-label="Pagination">
              {page > 1 && (
                <Link href={pageUrl(page - 1)} className="flex items-center gap-1.5 px-4 py-2 border border-gray-200 rounded-lg text-sm text-gray-600 hover:bg-gray-50 transition-colors">
                  <ArrowLeft className="w-4 h-4" /> Previous
                </Link>
              )}

              <div className="flex gap-1">
                {Array.from({ length: Math.min(totalPages, 7) }, (_, i) => {
                  const p = i + 1
                  return (
                    <Link
                      key={p}
                      href={pageUrl(p)}
                      className={`w-9 h-9 flex items-center justify-center rounded-lg text-sm font-medium transition-colors ${p === page ? 'bg-navy text-white' : 'text-gray-600 hover:bg-gray-100 border border-gray-200'}`}
                    >
                      {p}
                    </Link>
                  )
                })}
                {totalPages > 7 && <span className="px-2 text-gray-400 self-center">…</span>}
              </div>

              {page < totalPages && (
                <Link href={pageUrl(page + 1)} className="flex items-center gap-1.5 px-4 py-2 border border-gray-200 rounded-lg text-sm text-gray-600 hover:bg-gray-50 transition-colors">
                  Next <ArrowRight className="w-4 h-4" />
                </Link>
              )}
            </nav>
          )}

          {/* IDX Disclaimer — required on search results pages */}
          <div className="mt-10 p-4 bg-gray-50 rounded-lg border border-gray-200">
            <p className="text-xs text-gray-400 leading-relaxed">
              The data relating to real estate on this website comes in part from the
              San Antonio Board of REALTORS® (SABOR) Multiple Listing Service.
              Real estate listings held by brokerage firms other than Evans Premier
              Realty Group are indicated with the name of the listing broker.
              Information is deemed reliable but not guaranteed.
              Copyright {new Date().getFullYear()} San Antonio Board of REALTORS®.
              All Rights Reserved. Licensed in the state of Texas.
            </p>
          </div>
        </>
      )}
    </div>
  )
}
