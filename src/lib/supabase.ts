// ============================================================
// Supabase Client
// Server-side: uses service role key (full access)
// Client-side: uses anon key (RLS applies)
// ============================================================

import { createClient } from '@supabase/supabase-js'
import type { Listing, ListingFilters, SearchResults, SimplyRETSListing } from '@/types/listings'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!

// Browser client — uses anon key, RLS enforced
export function createBrowserClient() {
  return createClient(supabaseUrl, supabaseAnonKey)
}

// Server client — uses service role key, bypasses RLS
export function createServerClient() {
  return createClient(supabaseUrl, supabaseServiceKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  })
}

// ============================================================
// Listing queries
// ============================================================

export async function searchListingsFromDB(
  filters: ListingFilters
): Promise<SearchResults> {
  const supabase = createServerClient()
  const page = filters.page ?? 1
  const limit = filters.limit ?? 24
  const offset = (page - 1) * limit

  let query = supabase
    .from('listings')
    .select('*', { count: 'exact' })
    .eq('idx_participation', true)
    .eq('status', filters.status ?? 'Active')

  if (filters.minPrice) query = query.gte('list_price', filters.minPrice)
  if (filters.maxPrice) query = query.lte('list_price', filters.maxPrice)
  if (filters.minBeds) query = query.gte('bedrooms', filters.minBeds)
  if (filters.minBaths) query = query.gte('bathrooms_full', filters.minBaths)
  if (filters.minSqft) query = query.gte('sqft', filters.minSqft)
  if (filters.maxSqft) query = query.lte('sqft', filters.maxSqft)
  if (filters.pool) query = query.eq('pool', true)
  if (filters.neighborhood) query = query.ilike('neighborhood', `%${filters.neighborhood}%`)
  if (filters.location) {
    query = query.or(
      `address->>'city'.ilike.%${filters.location}%,neighborhood.ilike.%${filters.location}%,subdivision.ilike.%${filters.location}%`
    )
  }

  // Map bounds search
  if (filters.swLat && filters.swLng && filters.neLat && filters.neLng) {
    query = query.rpc('search_listings_bbox', {
      min_lng: filters.swLng,
      min_lat: filters.swLat,
      max_lng: filters.neLng,
      max_lat: filters.neLat,
      min_price: filters.minPrice ?? null,
      max_price: filters.maxPrice ?? null,
      min_beds: filters.minBeds ?? null,
      result_limit: limit,
    })
  }

  // Sorting
  switch (filters.sortBy) {
    case 'price_asc':
      query = query.order('list_price', { ascending: true })
      break
    case 'price_desc':
      query = query.order('list_price', { ascending: false })
      break
    case 'newest':
      query = query.order('created_at', { ascending: false })
      break
    default:
      query = query.order('list_price', { ascending: false })
  }

  query = query.range(offset, offset + limit - 1)

  const { data, count, error } = await query

  if (error) throw error

  const total = count ?? 0
  return {
    listings: (data ?? []) as Listing[],
    total,
    page,
    totalPages: Math.ceil(total / limit),
    hasMore: offset + limit < total,
  }
}

export async function getListingById(id: string): Promise<Listing | null> {
  const supabase = createServerClient()
  const { data, error } = await supabase
    .from('listings')
    .select('*')
    .eq('mls_id', id)
    .eq('idx_participation', true)
    .single()

  if (error) return null
  return data as Listing
}

export async function getNeighborhoodListings(
  neighborhood: string,
  limit = 12
): Promise<Listing[]> {
  const supabase = createServerClient()
  const { data, error } = await supabase
    .from('listings')
    .select('*')
    .eq('idx_participation', true)
    .eq('status', 'Active')
    .ilike('neighborhood', `%${neighborhood}%`)
    .order('list_price', { ascending: false })
    .limit(limit)

  if (error) return []
  return (data ?? []) as Listing[]
}

// ============================================================
// Upsert listings from sync job
// ============================================================
export async function upsertListings(
  listings: SimplyRETSListing[]
): Promise<{ inserted: number; updated: number; errors: number }> {
  const supabase = createServerClient()

  const { error } = await supabase
    .from('listings')
    .upsert(listings, {
      onConflict: 'mls_id',
      ignoreDuplicates: false,
    })

  if (error) throw error

  return { inserted: listings.length, updated: 0, errors: 0 }
}

// ============================================================
// Lead / saved search operations
// ============================================================
export async function saveLead(data: {
  name: string
  email: string
  phone?: string
  message?: string
  source?: string
  listing_mls_id?: string
  property_address?: string
}): Promise<void> {
  const supabase = createServerClient()
  await supabase.from('leads').insert({
    name:             data.name,
    email:            data.email,
    phone:            data.phone ?? null,
    message:          data.message ?? null,
    source:           data.source ?? 'contact',
    listing_mls_id:   data.listing_mls_id ?? null,
    property_address: data.property_address ?? null,
  })
}

export async function saveSearch(
  userId: string,
  name: string,
  filters: ListingFilters
): Promise<void> {
  const supabase = createServerClient()
  await supabase.from('saved_searches').insert({
    user_id: userId,
    name,
    filters,
  })
}

export async function saveFavorite(
  userId: string,
  listingId: string
): Promise<void> {
  const supabase = createServerClient()
  await supabase.from('saved_listings').upsert(
    { user_id: userId, listing_id: listingId },
    { onConflict: 'user_id,listing_id', ignoreDuplicates: true }
  )
}
