// ============================================================
// SimplyRETS API Types + Internal Listing Types
// Matches the SimplyRETS JSON schema exactly
// ============================================================

export interface SimplyRETSAddress {
  streetNumber: string
  streetName: string
  city: string
  state: string
  postalCode: string
  county?: string
  full: string
}

export interface SimplyRETSGeo {
  lat: number
  lng: number
  accuracy?: number
}

export interface SimplyRETSAgent {
  firstName?: string
  lastName?: string
  contact?: {
    email?: string
    office?: string
    cell?: string
  }
  id?: string
}

export interface SimplyRETSOffice {
  name?: string
  contact?: {
    email?: string
    office?: string
  }
  id?: string
}

export interface SimplyRETSSchool {
  middleSchool?: string
  highSchool?: string
  elementarySchool?: string
  district?: string
}

export interface SimplyRETSTax {
  taxAnnualAmount?: number
  taxYear?: number
  id?: string
}

export interface SimplyRETSAssociation {
  fee?: number
  frequency?: string
  name?: string
  amenities?: string
}

export interface SimplyRETSProperty {
  type?: string
  subType?: string
  style?: string
  bedrooms?: number
  bathsFull?: number
  bathsHalf?: number
  area?: number          // sqft living area
  lotSize?: number
  lotDescription?: string
  yearBuilt?: number
  garageSpaces?: number
  stories?: number
  pool?: boolean
  foundation?: string
  roof?: string
  construction?: string
  exteriorFeatures?: string
  interiorFeatures?: string
  fireplaces?: number
  flooring?: string
  heating?: string
  cooling?: string
  laundryFeatures?: string
  parkingFeatures?: string
}

export interface SimplyRETSListing {
  mlsId: string
  listPrice: number
  listDate: string
  modificationTimestamp: string
  internetAddressDisplayYN: boolean
  address: SimplyRETSAddress
  geo: SimplyRETSGeo
  agent: SimplyRETSAgent
  coAgent?: SimplyRETSAgent
  office: SimplyRETSOffice
  coOffice?: SimplyRETSOffice
  property: SimplyRETSProperty
  photos: string[]
  privateRemarks?: string
  remarks?: string
  school?: SimplyRETSSchool
  tax?: SimplyRETSTax
  association?: SimplyRETSAssociation
  mls: {
    status: string           // Active, Pending, Closed, etc.
    area?: string
    daysOnMarket?: number
    originalEntryTimestamp?: string
    statusChangeTimestamp?: string
    originatingSystem?: string
  }
  IDXOfficeParticipationYN?: boolean
  showingInstructions?: string
  virtualTourUrl?: string
  leaseTerm?: string
}

// ============================================================
// Internal / Supabase listing type (stored in DB)
// ============================================================

export interface Listing {
  id: string
  mls_id: string
  status: 'Active' | 'Pending' | 'Closed' | 'Withdrawn' | 'Expired'
  list_price: number
  bedrooms: number | null
  bathrooms_full: number | null
  bathrooms_half: number | null
  sqft: number | null
  year_built: number | null
  address: {
    full: string
    city: string
    state: string
    zip: string
    county?: string
    street_number?: string
    street_name?: string
  }
  geo: {
    lat: number
    lng: number
  }
  neighborhood: string | null
  subdivision: string | null
  school_district: string | null
  listing_office: {
    name?: string
    id?: string
    contact?: {
      email?: string
      office?: string
    }
  }
  listing_agent: {
    firstName?: string
    lastName?: string
    id?: string
    contact?: {
      email?: string
      office?: string
      cell?: string
    }
  }
  photos: string[]
  description: string | null
  property_type: string | null
  property_subtype: string | null
  lot_size: number | null
  garage_spaces: number | null
  pool: boolean
  idx_participation: boolean
  raw: SimplyRETSListing
  synced_at: string
  created_at: string
  updated_at: string
}

// ============================================================
// Search / Filter types
// ============================================================

export interface ListingFilters {
  location?: string
  minPrice?: number
  maxPrice?: number
  minBeds?: number
  minBaths?: number
  propertyType?: string
  status?: string
  minSqft?: number
  maxSqft?: number
  pool?: boolean
  garageSpaces?: number
  yearBuiltMin?: number
  neighborhood?: string
  // Map bounds
  neLat?: number
  neLng?: number
  swLat?: number
  swLng?: number
  // Pagination
  page?: number
  limit?: number
  sortBy?: 'price_asc' | 'price_desc' | 'newest' | 'days_on_market'
}

export interface SearchResults {
  listings: Listing[]
  total: number
  page: number
  totalPages: number
  hasMore: boolean
}

// ============================================================
// Neighborhood types
// ============================================================

export type NeighborhoodSlug =
  | 'alamo-ranch'
  | 'alamo-heights'
  | 'helotes'
  | 'boerne'
  | 'stone-oak'
  | 'the-dominion'

export interface NeighborhoodSchool {
  name: string
  level: 'Elementary' | 'Middle' | 'High' | 'Private'
  district: string
  rating?: number
}

export interface NeighborhoodData {
  slug: NeighborhoodSlug
  name: string
  tagline: string
  metaDescription: string
  description: string
  heroImage: string
  searchTerms: string[]  // terms to match neighborhood in MLS data
  highlights?: string[]  // bullet-point selling points
  schools?: NeighborhoodSchool[]
  stats?: {
    medianPrice?: number
    avgDaysOnMarket?: number
    pricePerSqft?: number
    activeListings?: number
  }
}

// ============================================================
// Lead / CRM types
// ============================================================

export interface LeadFormData {
  firstName: string
  lastName: string
  email: string
  phone?: string
  message?: string
  interest?: string       // From multi-step step 1
  timeline?: string       // From multi-step step 2
  source: 'contact' | 'valuation' | 'buyers-playbook' | 'property-inquiry' | 'saved-search'
  propertyAddress?: string
  listingId?: string
}
