import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import {
  Bed, Bath, Square, MapPin, Calendar, Car, TreePine,
  Waves, Home, ArrowLeft, Phone, Mail, Share2,
} from 'lucide-react'
import { getListingById } from '@/lib/supabase'
import { getCachedListing, setCachedListing } from '@/lib/redis'
import { ListingAttribution, isListingDisplayable } from '@/components/listing/ListingAttribution'
import { PhotoGallery } from '@/components/listing/PhotoGallery'
import { ContactForm } from '@/components/forms/ContactForm'
import { formatPrice, formatNumber, formatDate } from '@/lib/utils'
import type { Listing } from '@/types/listings'

// ISR — revalidate listing data every 60 seconds
export const revalidate = 60

interface ListingPageProps {
  params: Promise<{ id: string }>
}

async function getListing(id: string): Promise<Listing | null> {
  // Try Redis cache first
  const cached = await getCachedListing<Listing>(id)
  if (cached) return cached

  // Fall back to Supabase
  const listing = await getListingById(id)
  if (listing) await setCachedListing(id, listing)
  return listing
}

export async function generateMetadata({ params }: ListingPageProps): Promise<Metadata> {
  const { id } = await params
  const listing = await getListing(id)
  if (!listing) return { title: 'Listing Not Found' }

  const addr = listing.address
  const title = `${formatPrice(listing.list_price)} — ${addr.full}, ${addr.city}, TX ${addr.zip}`
  const desc = `${listing.bedrooms ?? '?'} bed, ${listing.bathrooms_full ?? '?'} bath home in ${addr.city}, TX. ${listing.description?.slice(0, 140) ?? ''}`

  return {
    title,
    description: desc,
    openGraph: {
      title,
      description: desc,
      images: listing.photos.slice(0, 1).map(url => ({ url, width: 1200, height: 800 })),
      type: 'website',
    },
    alternates: {
      canonical: `https://evanspremierrealty.com/listings/${id}`,
    },
  }
}

export default async function ListingDetailPage({ params }: ListingPageProps) {
  const { id } = await params
  const listing = await getListing(id)

  if (!listing || !isListingDisplayable(listing)) notFound()

  const addr   = listing.address
  const prop   = listing.raw?.property
  const school = listing.raw?.school
  const tax    = listing.raw?.tax
  const assoc  = listing.raw?.association
  const agent  = listing.listing_agent
  const office = listing.listing_office

  const agentName  = [agent?.firstName, agent?.lastName].filter(Boolean).join(' ') || 'Listing Agent'
  const officeName = office?.name || 'Listing Office'

  // Property detail rows
  const details = [
    { label: 'MLS #',        value: listing.mls_id },
    { label: 'Status',       value: listing.status },
    { label: 'Property Type',value: listing.property_type ?? '—' },
    { label: 'Year Built',   value: listing.year_built?.toString() ?? '—' },
    { label: 'Lot Size',     value: listing.lot_size ? `${formatNumber(listing.lot_size)} sq ft` : '—' },
    { label: 'Garage',       value: listing.garage_spaces ? `${listing.garage_spaces} spaces` : '—' },
    { label: 'Pool',         value: listing.pool ? 'Yes' : 'No' },
    { label: 'Subdivision',  value: listing.subdivision ?? '—' },
    { label: 'School District', value: listing.school_district ?? school?.district ?? '—' },
    { label: 'Elementary',   value: school?.elementarySchool ?? '—' },
    { label: 'Middle School',value: school?.middleSchool ?? '—' },
    { label: 'High School',  value: school?.highSchool ?? '—' },
    { label: 'Annual Taxes', value: tax?.taxAnnualAmount ? formatPrice(tax.taxAnnualAmount) : '—' },
    { label: 'HOA Fee',      value: assoc?.fee ? `${formatPrice(assoc.fee)}/${assoc.frequency ?? 'mo'}` : 'None' },
    { label: 'Days on Market', value: listing.raw?.mls?.daysOnMarket?.toString() ?? '—' },
    { label: 'Listed',       value: listing.raw?.listDate ? formatDate(listing.raw.listDate) : '—' },
  ].filter(d => d.value && d.value !== '—')

  // JSON-LD structured data
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'RealEstateListing',
    name: `${addr.full}, ${addr.city}, TX`,
    description: listing.description,
    url: `https://evanspremierrealty.com/listings/${id}`,
    image: listing.photos,
    offers: {
      '@type': 'Offer',
      price: listing.list_price,
      priceCurrency: 'USD',
    },
    address: {
      '@type': 'PostalAddress',
      streetAddress: addr.full,
      addressLocality: addr.city,
      addressRegion: addr.state,
      postalCode: addr.zip,
      addressCountry: 'US',
    },
    numberOfRooms: listing.bedrooms,
    floorSize: listing.sqft
      ? { '@type': 'QuantitativeValue', value: listing.sqft, unitCode: 'FTK' }
      : undefined,
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="min-h-screen bg-background">
        {/* Back navigation */}
        <div className="bg-white border-b border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
            <Link href="/search" className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-navy transition-colors">
              <ArrowLeft className="w-4 h-4" /> Back to Search
            </Link>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid lg:grid-cols-3 gap-8">

            {/* ── MAIN CONTENT (left 2/3) ─────────────────────────────── */}
            <div className="lg:col-span-2 space-y-6">

              {/* Photo gallery */}
              <PhotoGallery photos={listing.photos} address={addr.full} />

              {/* ── IDX COMPLIANCE BLOCK — MUST BE FIRST VISIBLE AFTER PHOTOS ── */}
              {/* Required: adjacent to price, beds, baths, sqft, primary photo.
                  Visible on first screen without scrolling. Font >= description. */}
              <div className="bg-white rounded-xl p-5 shadow-card">
                {/* Price + key stats */}
                <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                  <div>
                    <div className="text-3xl sm:text-4xl font-bold text-navy">
                      {formatPrice(listing.list_price)}
                    </div>
                    <div className="flex flex-wrap gap-x-4 gap-y-1 mt-2 text-gray-600" style={{ fontSize: '16px' }}>
                      {listing.bedrooms && (
                        <span className="flex items-center gap-1.5">
                          <Bed className="w-4 h-4 text-blue-700" />
                          <strong>{listing.bedrooms}</strong> Beds
                        </span>
                      )}
                      {listing.bathrooms_full !== null && (
                        <span className="flex items-center gap-1.5">
                          <Bath className="w-4 h-4 text-blue-700" />
                          <strong>{listing.bathrooms_full + (listing.bathrooms_half ? 0.5 : 0)}</strong> Baths
                        </span>
                      )}
                      {listing.sqft && (
                        <span className="flex items-center gap-1.5">
                          <Square className="w-4 h-4 text-blue-700" />
                          <strong>{formatNumber(listing.sqft)}</strong> sq ft
                        </span>
                      )}
                      {listing.sqft && listing.list_price && (
                        <span className="text-gray-400">
                          {formatPrice(Math.round(listing.list_price / listing.sqft))}/sqft
                        </span>
                      )}
                    </div>
                  </div>
                  <span className={`px-3 py-1.5 rounded-full text-sm font-semibold ${listing.status === 'Active' ? 'bg-green-100 text-green-700' : listing.status === 'Pending' ? 'bg-yellow-100 text-yellow-700' : 'bg-gray-100 text-gray-600'}`}>
                    {listing.status}
                  </span>
                </div>

                {/* Address */}
                <p className="flex items-center gap-1.5 text-gray-600 mb-4" style={{ fontSize: '16px' }}>
                  <MapPin className="w-4 h-4 text-blue-700 flex-shrink-0" />
                  {addr.full}, {addr.city}, {addr.state} {addr.zip}
                </p>

                {/* IDX Attribution — directly adjacent to price/beds/baths/sqft ↑ */}
                <ListingAttribution listing={listing} variant="inline" className="mb-0" />
              </div>

              {/* Full IDX compliance block */}
              <ListingAttribution listing={listing} variant="detail" />

              {/* Description */}
              {listing.description && (
                <div className="bg-white rounded-xl p-5 shadow-card">
                  <h2 className="text-lg font-bold text-navy mb-3">About This Home</h2>
                  <p className="text-gray-600 leading-relaxed whitespace-pre-wrap" style={{ fontSize: '15px' }}>
                    {listing.description}
                  </p>
                </div>
              )}

              {/* Property details table */}
              <div className="bg-white rounded-xl p-5 shadow-card">
                <h2 className="text-lg font-bold text-navy mb-4">Property Details</h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-3">
                  {details.map(({ label, value }) => (
                    <div key={label}>
                      <dt className="text-xs font-medium text-gray-400 uppercase tracking-wide">{label}</dt>
                      <dd className="text-sm font-medium text-gray-800 mt-0.5">{value}</dd>
                    </div>
                  ))}
                </div>
              </div>

              {/* Interior / exterior features */}
              {(prop?.interiorFeatures || prop?.exteriorFeatures) && (
                <div className="bg-white rounded-xl p-5 shadow-card">
                  <h2 className="text-lg font-bold text-navy mb-4">Features</h2>
                  <div className="grid sm:grid-cols-2 gap-6">
                    {prop.interiorFeatures && (
                      <div>
                        <h3 className="text-sm font-semibold text-gray-600 mb-2">Interior</h3>
                        <p className="text-sm text-gray-600 leading-relaxed">{prop.interiorFeatures}</p>
                      </div>
                    )}
                    {prop.exteriorFeatures && (
                      <div>
                        <h3 className="text-sm font-semibold text-gray-600 mb-2">Exterior</h3>
                        <p className="text-sm text-gray-600 leading-relaxed">{prop.exteriorFeatures}</p>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Map */}
              {listing.geo && (
                <div className="bg-white rounded-xl overflow-hidden shadow-card">
                  <div className="p-4 border-b border-gray-100">
                    <h2 className="text-lg font-bold text-navy">Location</h2>
                  </div>
                  {/* Mapbox map rendered client-side */}
                  <div className="h-64 bg-gray-100 flex items-center justify-center text-gray-400 text-sm">
                    <MapPin className="w-5 h-5 mr-2" />
                    Map loads with Mapbox GL — requires NEXT_PUBLIC_MAPBOX_TOKEN
                  </div>
                </div>
              )}
            </div>

            {/* ── SIDEBAR (right 1/3) ──────────────────────────────────── */}
            <div className="lg:col-span-1 space-y-5">

              {/* James's contact card */}
              <div className="bg-navy rounded-xl p-5 shadow-card sticky top-24">
                <div className="text-center mb-5">
                  <Image
                    src="https://evanspremierrealty.com/wp-content/uploads/2025/12/Headshot-with-Signature.png"
                    alt="James Evans — REALTOR®"
                    width={80} height={96}
                    className="rounded-full mx-auto mb-3 object-cover object-top border-2 border-light-blue"
                  />
                  <p className="text-white font-bold">James Evans</p>
                  <p className="text-light-blue text-sm">REALTOR® · lpt Realty</p>
                  <p className="text-white/50 text-xs mt-0.5">License #829730</p>
                </div>

                <div className="space-y-2 mb-5">
                  <a href="tel:+12105007980" className="flex items-center justify-center gap-2 w-full py-2.5 bg-[#1B6EC2] hover:bg-blue-500 text-white rounded-lg text-sm font-semibold transition-colors">
                    <Phone className="w-4 h-4" /> 210-500-7980
                  </a>
                  <a href="mailto:james@evanspremierrealty.com" className="flex items-center justify-center gap-2 w-full py-2.5 border border-white/30 hover:border-white text-white rounded-lg text-sm transition-colors">
                    <Mail className="w-4 h-4" /> Email James
                  </a>
                </div>

                {/* Inquiry form */}
                <ContactForm
                  source="property-inquiry"
                  listingId={listing.mls_id}
                  propertyAddress={`${addr.full}, ${addr.city}, TX ${addr.zip}`}
                  compact
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
