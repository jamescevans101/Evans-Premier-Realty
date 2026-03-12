// ============================================================
// SimplyRETS API Client
// Docs: https://docs.simplyrets.com
// Sandbox: simplyrets / simplyrets
// Production: swap env vars, no code changes needed
// ============================================================

import type { SimplyRETSListing, ListingFilters, Listing } from '@/types/listings'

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
export async function fetchAllListings(): Promise<Listing[]> {
  const PAGE_SIZE = 500
  const allListings: Listing[] = []
  let offset = 0
  let hasMore = true

  while (hasMore) {
    const batch = await simplyFetch<SimplyRETSListing[]>('/properties', {
      status: ['Active'],
      limit: PAGE_SIZE,
      offset,
    })

    allListings.push(...batch.map(mapSimplyRETSToListing))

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
export async function fetchListing(mlsId: string): Promise<Listing> {
  const raw = await simplyFetch<SimplyRETSListing>(`/properties/${mlsId}`)
  return mapSimplyRETSToListing(raw)
}

// ============================================================
// Search listings with filters (for API route — live data)
// ============================================================
export async function searchListings(filters: ListingFilters): Promise<Listing[]> {
  const result = await searchListingsPaginated(filters)
  return result.listings
}

export async function searchListingsPaginated(filters: ListingFilters): Promise<{ listings: Listing[], total: number, page: number, totalPages: number, hasMore: boolean }> {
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

  // We need to fetch headers to get X-Total-Count
  const url = new URL(`${BASE_URL}/properties`)
  Object.entries(params).forEach(([key, value]) => {
    if (value === undefined || value === null) return
    if (Array.isArray(value)) {
      value.forEach((v) => url.searchParams.append(key, String(v)))
    } else {
      url.searchParams.set(key, String(value))
    }
  })

  const res = await fetch(url.toString(), {
    headers: {
      Authorization: authHeader,
      Accept: 'application/json',
    },
    cache: 'no-store',
  })

  if (!res.ok) {
    throw new Error(`SimplyRETS error: ${res.status} ${res.statusText} — ${url.toString()}`)
  }

  const listings = await res.json() as SimplyRETSListing[]
  // X-Total-Count header provided by SimplyRETS
  const totalHeader = res.headers.get('x-total-count')
  // In SimplyRETS sandbox, X-Total-Count might not be present sometimes, fallback to length
  const total = totalHeader ? parseInt(totalHeader, 10) : listings.length

  const page = filters.page ?? 1
  const limit = filters.limit ?? 50
  const totalPages = Math.ceil(total / limit)
  const hasMore = page < totalPages
  
  const mappedListings = listings.map(mapSimplyRETSToListing)

  return { listings: mappedListings, total, page, totalPages, hasMore }
}

export function mapSimplyRETSToListing(raw: SimplyRETSListing): Listing {
  return {
    id: raw.mlsId,
    mls_id: raw.mlsId,
    status: (raw.mls?.status as any) || 'Active',
    list_price: raw.listPrice,
    bedrooms: raw.property?.bedrooms ?? null,
    bathrooms_full: raw.property?.bathsFull ?? null,
    bathrooms_half: raw.property?.bathsHalf ?? null,
    sqft: raw.property?.area ?? null,
    year_built: raw.property?.yearBuilt ?? null,
    address: {
      full: raw.address?.full ?? '',
      city: raw.address?.city ?? '',
      state: raw.address?.state ?? '',
      zip: raw.address?.postalCode ?? '',
      county: raw.address?.county ?? undefined,
      street_number: raw.address?.streetNumber ?? undefined,
      street_name: raw.address?.streetName ?? undefined,
    },
    geo: {
      lat: raw.geo?.lat ?? 0,
      lng: raw.geo?.lng ?? 0,
    },
    neighborhood: raw.address?.county ?? null, // Often neighborhood isn't reliable, county/subdivision might be better
    subdivision: raw.address?.county ?? null,
    school_district: raw.school?.district ?? null,
    listing_office: {
      name: raw.office?.name,
      id: raw.office?.id,
      contact: raw.office?.contact,
    },
    listing_agent: {
      firstName: raw.agent?.firstName,
      lastName: raw.agent?.lastName,
      id: raw.agent?.id,
      contact: raw.agent?.contact,
    },
    photos: raw.photos ?? [],
    description: raw.remarks ?? null,
    property_type: raw.property?.type ?? null,
    property_subtype: raw.property?.subType ?? null,
    lot_size: raw.property?.lotSize ?? null,
    garage_spaces: raw.property?.garageSpaces ?? null,
    pool: !!raw.property?.pool,
    idx_participation: raw.IDXOfficeParticipationYN ?? true,
    raw,
    synced_at: new Date().toISOString(),
    created_at: raw.listDate ?? new Date().toISOString(),
    updated_at: raw.modificationTimestamp ?? new Date().toISOString(),
  }
}

// ============================================================
// Fetch listings for a specific neighborhood (for neighborhood pages)
// ============================================================
export async function fetchNeighborhoodListings(
  searchTerms: string[],
  limit = 12
): Promise<Listing[]> {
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
  const listings: Listing[] = []

  for (const result of results) {
    if (result.status === 'fulfilled') {
      for (const raw of result.value) {
        if (!seen.has(raw.mlsId)) {
          seen.add(raw.mlsId)
          listings.push(mapSimplyRETSToListing(raw))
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

    const prices = listings.map((l) => l.list_price).sort((a, b) => a - b)
    const medianPrice = prices[Math.floor(prices.length / 2)] ?? null

    const domValues = listings
      .map((l) => l.raw.mls?.daysOnMarket)
      .filter((d): d is number => d !== undefined && d !== null)
    const avgDaysOnMarket =
      domValues.length > 0
        ? Math.round(domValues.reduce((a, b) => a + b, 0) / domValues.length)
        : null

    const ppsqValues = listings
      .filter((l) => l.sqft && l.sqft > 0)
      .map((l) => l.list_price / l.sqft!)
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
