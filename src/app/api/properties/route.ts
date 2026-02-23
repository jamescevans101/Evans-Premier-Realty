import { NextRequest, NextResponse } from 'next/server'
import { searchListingsFromDB } from '@/lib/supabase'
import { getCachedSearch, setCachedSearch, hashFilters } from '@/lib/redis'
import type { ListingFilters } from '@/types/listings'

// GET /api/properties?city=...&minPrice=...&maxPrice=...&beds=...&baths=...
// Used by client-side search if we ever want live (non-ISR) search

export async function GET(req: NextRequest) {
  const sp = req.nextUrl.searchParams

  const filters: ListingFilters = {
    city:      sp.get('city')      ?? undefined,
    minPrice:  sp.get('minPrice')  ? Number(sp.get('minPrice'))  : undefined,
    maxPrice:  sp.get('maxPrice')  ? Number(sp.get('maxPrice'))  : undefined,
    beds:      sp.get('beds')      ? Number(sp.get('beds'))      : undefined,
    baths:     sp.get('baths')     ? Number(sp.get('baths'))     : undefined,
    minSqft:   sp.get('minSqft')   ? Number(sp.get('minSqft'))   : undefined,
    maxSqft:   sp.get('maxSqft')   ? Number(sp.get('maxSqft'))   : undefined,
    type:      sp.get('type')      ?? undefined,
    status:    (sp.get('status')   ?? 'Active') as ListingFilters['status'],
    sort:      (sp.get('sort')     ?? 'newest') as ListingFilters['sort'],
    page:      sp.get('page')      ? Number(sp.get('page'))      : 1,
    limit:     sp.get('limit')     ? Number(sp.get('limit'))     : 24,
    pool:      sp.get('pool') === 'true'   ? true : undefined,
    garage:    sp.get('garage') === 'true' ? true : undefined,
    yearBuiltMin: sp.get('yearBuiltMin') ? Number(sp.get('yearBuiltMin')) : undefined,
    yearBuiltMax: sp.get('yearBuiltMax') ? Number(sp.get('yearBuiltMax')) : undefined,
    subdivision: sp.get('subdivision') ?? undefined,
  }

  // Check Redis cache
  const cacheKey = hashFilters(filters)
  const cached = await getCachedSearch(cacheKey)
  if (cached) {
    return NextResponse.json(cached, {
      headers: { 'X-Cache': 'HIT', 'Cache-Control': 'public, s-maxage=30' },
    })
  }

  const results = await searchListingsFromDB(filters)

  await setCachedSearch(cacheKey, results)

  return NextResponse.json(results, {
    headers: { 'X-Cache': 'MISS', 'Cache-Control': 'public, s-maxage=30' },
  })
}
