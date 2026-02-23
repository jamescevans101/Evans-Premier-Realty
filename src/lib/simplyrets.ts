// ============================================================
// SimplyRETS API Client
// Docs: https://docs.simplyrets.com
// Sandbox: simplyrets / simplyrets
// Production: swap env vars, no code changes needed
// ============================================================

import type { SimplyRETSListing, ListingFilters } from '@/types/listings'

const BASE_URL = process.env.SIMPLYRETS_BASE_URL ?? 'https://api.simplyrets.com'
const USER = process.env.SIMPLYRETS_USER ?? 'simplyrets'
const PASS = process.env.SIMPLYRETS_PASS ?? 'simplyrets'

const authHeader = `Basic ${Buffer.from(`${USER}:${PASS}`).toString('base64')}`

interface SimplyRETSQueryParams {
  status?: string[]
  type?: string[]
  minprice?: number
  maxprice?: number
  minbeds?: number
  minbaths?: number
  cities?: string[]
  neighborhoods?: string[]
  zipCodes?: string[]
  q?: string
  limit?: number
  offset?: number
  sortBy?: string
  order?: 'asc' | 'desc'
  minarea?: number
  maxarea?: number
  features?: string[]      // pool, etc.
  minGarageSpaces?: number
  minYearBuilt?: number
  lastId?: string         // cursor pagination
}

async function simplyFetch<T>(path: string, params?: Record<string, unknown>): Promise<T> {
  const url = new URL(`${BASE_URL}${path}`)

  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (value === undefined || value === null) return
      if (Array.isArray(value)) {
        value.forEach((v) => url.searchParams.append(key, String(v)))
      } else {
        url.searchParams.set(key, String(value))
      }
    })
  }

  const res = await fetch(url.toString(), {
    headers: {
      Authorization: authHeader,
      Accept: 'application/json',
    },
    // Don't cache at the fetch level — we handle caching in Redis
    cache: 'no-store',
  })

  if (!res.ok) {
    throw new Error(`SimplyRETS error: ${res.status} ${res.statusText} — ${url.toString()}`)
  }

  return res.json() as Promise<T>
}

// ============================================================
// Fetch all active listings (paginated, for sync job)
// ============================================================
export async function fetchAllListings(): Promise<SimplyRETSListing[]> {
  const PAGE_SIZE = 500
  const allListings: SimplyRETSListing[] = []
  let offset = 0
  let hasMore = true

  while (hasMore) {
    const batch = await simplyFetch<SimplyRETSListing[]>('/properties', {
      status: ['Active'],
      limit: PAGE_SIZE,
      offset,
    })

    allListings.push(...batch)

    if (batch.length < PAGE_SIZE) {
      hasMore = false
    } else {
      offset += PAGE_SIZE
    }
  }

  return allListings
}

// ============================================================
// Fetch a single listing by MLS ID
// ============================================================
export async function fetchListing(mlsId: string): Promise<SimplyRETSListing> {
  return simplyFetch<SimplyRETSListing>(`/properties/${mlsId}`)
}

// ============================================================
// Search listings with filters (for API route — live data)
// ============================================================
export async function searchListings(filters: ListingFilters): Promise<SimplyRETSListing[]> {
  const params: SimplyRETSQueryParams = {
    status: [filters.status ?? 'Active'],
    limit: filters.limit ?? 50,
    offset: ((filters.page ?? 1) - 1) * (filters.limit ?? 50),
  }

  if (filters.minPrice) params.minprice = filters.minPrice
  if (filters.maxPrice) params.maxprice = filters.maxPrice
  if (filters.minBeds) params.minbeds = filters.minBeds
  if (filters.minBaths) params.minbaths = filters.minBaths
  if (filters.minSqft) params.minarea = filters.minSqft
  if (filters.maxSqft) params.maxarea = filters.maxSqft
  if (filters.neighborhood) params.neighborhoods = [filters.neighborhood]
  if (filters.location) params.q = filters.location

  if (filters.pool) params.features = ['Pool']
  if (filters.garageSpaces) params.minGarageSpaces = filters.garageSpaces
  if (filters.yearBuiltMin) params.minYearBuilt = filters.yearBuiltMin

  // Sorting
  if (filters.sortBy === 'price_asc') { params.sortBy = 'listprice'; params.order = 'asc' }
  if (filters.sortBy === 'price_desc') { params.sortBy = 'listprice'; params.order = 'desc' }
  if (filters.sortBy === 'newest') { params.sortBy = 'listdate'; params.order = 'desc' }

  return simplyFetch<SimplyRETSListing[]>('/properties', params as Record<string, unknown>)
}

// ============================================================
// Fetch listings for a specific neighborhood (for neighborhood pages)
// ============================================================
export async function fetchNeighborhoodListings(
  searchTerms: string[],
  limit = 12
): Promise<SimplyRETSListing[]> {
  // Try each search term and merge results
  const results = await Promise.allSettled(
    searchTerms.map((term) =>
      simplyFetch<SimplyRETSListing[]>('/properties', {
        status: ['Active'],
        neighborhoods: [term],
        limit,
      })
    )
  )

  const seen = new Set<string>()
  const listings: SimplyRETSListing[] = []

  for (const result of results) {
    if (result.status === 'fulfilled') {
      for (const l of result.value) {
        if (!seen.has(l.mlsId)) {
          seen.add(l.mlsId)
          listings.push(l)
        }
      }
    }
  }

  return listings.slice(0, limit)
}

// ============================================================
// Market stats for a neighborhood
// ============================================================
export async function fetchNeighborhoodStats(searchTerms: string[]): Promise<{
  medianPrice: number | null
  avgDaysOnMarket: number | null
  activeCount: number
  pricePerSqft: number | null
}> {
  try {
    const listings = await fetchNeighborhoodListings(searchTerms, 100)

    if (listings.length === 0) {
      return { medianPrice: null, avgDaysOnMarket: null, activeCount: 0, pricePerSqft: null }
    }

    const prices = listings.map((l) => l.listPrice).sort((a, b) => a - b)
    const medianPrice = prices[Math.floor(prices.length / 2)] ?? null

    const domValues = listings
      .map((l) => l.mls.daysOnMarket)
      .filter((d): d is number => d !== undefined && d !== null)
    const avgDaysOnMarket =
      domValues.length > 0
        ? Math.round(domValues.reduce((a, b) => a + b, 0) / domValues.length)
        : null

    const ppsqValues = listings
      .filter((l) => l.property.area && l.property.area > 0)
      .map((l) => l.listPrice / l.property.area!)
    const pricePerSqft =
      ppsqValues.length > 0
        ? Math.round(ppsqValues.reduce((a, b) => a + b, 0) / ppsqValues.length)
        : null

    return {
      medianPrice,
      avgDaysOnMarket,
      activeCount: listings.length,
      pricePerSqft,
    }
  } catch {
    return { medianPrice: null, avgDaysOnMarket: null, activeCount: 0, pricePerSqft: null }
  }
}
