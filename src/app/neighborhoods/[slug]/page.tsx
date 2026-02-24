import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { MapPin, TrendingUp, Home, ArrowRight, Phone } from 'lucide-react'
import { NEIGHBORHOODS } from '@/lib/neighborhoods'
import { getNeighborhoodListings } from '@/lib/supabase'
import { fetchNeighborhoodStats } from '@/lib/simplyrets'
import { getCachedNeighborhoodStats, setCachedNeighborhoodStats } from '@/lib/redis'
import { ListingCard } from '@/components/listing/ListingCard'
import { ContactForm } from '@/components/forms/ContactForm'
import { formatPrice } from '@/lib/utils'
import type { NeighborhoodSlug } from '@/types/listings'

// Force dynamic rendering — page uses no-store fetches (simplyrets) and Redis
export const dynamic = 'force-dynamic'

interface NeighborhoodPageProps {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return Object.keys(NEIGHBORHOODS).map(slug => ({ slug }))
}

export async function generateMetadata({ params }: NeighborhoodPageProps): Promise<Metadata> {
  const { slug } = await params
  const hood = NEIGHBORHOODS[slug as NeighborhoodSlug]
  if (!hood) return { title: 'Neighborhood Not Found' }

  return {
    title: `${hood.name} Real Estate | Homes for Sale | Evans Premier Realty`,
    description: hood.metaDescription,
    openGraph: {
      title: `${hood.name} Homes for Sale — San Antonio, TX`,
      description: hood.metaDescription,
      images: [{ url: hood.heroImage, width: 1200, height: 630 }],
    },
    alternates: {
      canonical: `https://evanspremierrealty.com/neighborhoods/${slug}`,
    },
  }
}

export default async function NeighborhoodPage({ params }: NeighborhoodPageProps) {
  const { slug } = await params
  const hood = NEIGHBORHOODS[slug as NeighborhoodSlug]
  if (!hood) notFound()

  // Parallel data fetch with Redis cache
  const cacheKey = `neighborhood:${slug}`
  type NeighborhoodStats = { medianPrice: number | null; avgDaysOnMarket: number | null; activeCount: number; pricePerSqft: number | null }
  let stats = await getCachedNeighborhoodStats<NeighborhoodStats>(cacheKey)

  if (!stats) {
    stats = await fetchNeighborhoodStats(hood.searchTerms).catch(() => null)
    if (stats) await setCachedNeighborhoodStats(cacheKey, stats)
  }

  const listings = await getNeighborhoodListings(slug, 9).catch(() => [])

  // JSON-LD
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Place',
    name: hood.name,
    description: hood.metaDescription,
    url: `https://evanspremierrealty.com/neighborhoods/${slug}`,
    image: hood.heroImage,
    containedInPlace: {
      '@type': 'City',
      name: 'San Antonio',
      addressRegion: 'TX',
    },
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* ── Hero ── */}
      <section className="relative h-72 sm:h-96 lg:h-[480px]">
        <Image
          src={hood.heroImage}
          alt={`${hood.name} neighborhood — San Antonio TX`}
          fill
          className="object-cover object-center"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-navy/60 via-navy/40 to-navy/80" />
        <div className="absolute inset-0 flex flex-col items-center justify-center px-4 text-center">
          <p className="text-light-blue text-sm font-semibold uppercase tracking-widest mb-2">San Antonio, TX</p>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white mb-3 drop-shadow-md">
            {hood.name}
          </h1>
          <p className="text-white/80 text-lg max-w-xl">{hood.tagline}</p>
          <Link
            href={`/search?city=${encodeURIComponent(hood.name)}`}
            className="mt-6 inline-flex items-center gap-2 bg-[#1B6EC2] hover:bg-blue-500 text-white font-semibold px-6 py-3 rounded-lg transition-colors shadow-lg"
          >
            View All Homes <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid lg:grid-cols-3 gap-10">

          {/* ── MAIN ── */}
          <div className="lg:col-span-2 space-y-10">

            {/* Market Stats */}
            {stats && (
              <div className="grid grid-cols-3 gap-4">
                {[
                  { label: 'Median Price', value: stats.medianPrice ? formatPrice(stats.medianPrice) : '—', icon: Home },
                  { label: 'Avg Days on Market', value: stats.avgDaysOnMarket != null ? stats.avgDaysOnMarket.toString() : '—', icon: TrendingUp },
                  { label: 'Price / sq ft', value: stats.pricePerSqft ? formatPrice(stats.pricePerSqft) : '—', icon: MapPin },
                ].map(({ label, value, icon: Icon }) => (
                  <div key={label} className="bg-white rounded-xl p-5 shadow-card text-center">
                    <Icon className="w-6 h-6 text-blue mx-auto mb-2" />
                    <div className="text-2xl font-bold text-navy">{value}</div>
                    <div className="text-xs text-gray-500 mt-1">{label}</div>
                  </div>
                ))}
              </div>
            )}

            {/* Neighborhood overview */}
            <div className="bg-white rounded-xl p-6 shadow-card prose prose-gray max-w-none">
              <h2 className="text-2xl font-bold text-navy mb-4">About {hood.name}</h2>
              {hood.description.split('\n\n').map((para, i) => (
                <p key={i} className="text-gray-600 leading-relaxed mb-4 last:mb-0">
                  {para}
                </p>
              ))}
            </div>

            {/* Highlights grid */}
            {hood.highlights && hood.highlights.length > 0 && (
              <div className="bg-white rounded-xl p-6 shadow-card">
                <h2 className="text-xl font-bold text-navy mb-4">Why {hood.name}?</h2>
                <div className="grid sm:grid-cols-2 gap-3">
                  {hood.highlights.map((item, i) => (
                    <div key={i} className="flex items-start gap-3 p-3 rounded-lg bg-gray-50">
                      <div className="w-2 h-2 rounded-full bg-blue mt-2 flex-shrink-0" />
                      <p className="text-sm text-gray-700">{item}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Active listings */}
            {listings.length > 0 && (
              <div>
                <div className="flex items-center justify-between mb-5">
                  <h2 className="text-xl font-bold text-navy">
                    Homes for Sale in {hood.name}
                  </h2>
                  <Link
                    href={`/search?city=${encodeURIComponent(hood.name)}`}
                    className="text-sm text-blue hover:underline flex items-center gap-1"
                  >
                    See all <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {listings.map(listing => (
                    <ListingCard key={listing.mls_id} listing={listing} />
                  ))}
                </div>
              </div>
            )}

            {/* Schools */}
            {hood.schools && (
              <div className="bg-white rounded-xl p-6 shadow-card">
                <h2 className="text-xl font-bold text-navy mb-4">Schools</h2>
                <div className="space-y-3">
                  {hood.schools.map(school => (
                    <div key={school.name} className="flex items-start justify-between gap-4 p-3 rounded-lg bg-gray-50">
                      <div>
                        <p className="font-semibold text-gray-800 text-sm">{school.name}</p>
                        <p className="text-xs text-gray-500">{school.level} · {school.district}</p>
                      </div>
                      {school.rating && (
                        <span className="flex-shrink-0 text-sm font-bold text-blue bg-blue/10 px-2 py-0.5 rounded">
                          {school.rating}/10
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* ── SIDEBAR ── */}
          <div className="lg:col-span-1 space-y-5">

            {/* Contact card */}
            <div className="bg-navy rounded-xl p-5 shadow-card sticky top-24">
              <div className="text-center mb-5">
                <Image
                  src="https://evanspremierrealty.com/wp-content/uploads/2025/12/Headshot-with-Signature.png"
                  alt="James Evans — REALTOR®"
                  width={80} height={96}
                  className="rounded-full mx-auto mb-3 object-cover object-top border-2 border-light-blue"
                />
                <p className="text-white font-bold">James Evans</p>
                <p className="text-light-blue text-sm">Your {hood.name} Expert</p>
              </div>

              <a
                href="tel:+12105007980"
                className="flex items-center justify-center gap-2 w-full py-2.5 mb-4 bg-[#1B6EC2] hover:bg-blue-500 text-white rounded-lg text-sm font-semibold transition-colors"
              >
                <Phone className="w-4 h-4" /> 210-500-7980
              </a>

              <ContactForm
                source="contact"
                compact
              />
            </div>

            {/* Quick links */}
            <div className="bg-white rounded-xl p-5 shadow-card">
              <h3 className="font-bold text-navy mb-3">Explore More</h3>
              <ul className="space-y-2">
                {Object.entries(NEIGHBORHOODS)
                  .filter(([s]) => s !== slug)
                  .map(([s, n]) => (
                    <li key={s}>
                      <Link
                        href={`/neighborhoods/${s}`}
                        className="text-sm text-blue hover:underline flex items-center gap-1.5"
                      >
                        <ArrowRight className="w-3.5 h-3.5" />
                        {n.name}
                      </Link>
                    </li>
                  ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
