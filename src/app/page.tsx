import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import {
  TrendingUp,
  Megaphone,
  BarChart3,
  MapPin,
  Star,
  ArrowRight,
  CheckCircle2,
  Home,
  Target,
  Lightbulb,
  Shield,
} from 'lucide-react'
import { HeroSearch } from '@/components/home/HeroSearch'
import { ListingCard } from '@/components/listing/ListingCard'
import { searchListingsFromDB } from '@/lib/supabase'

export const metadata: Metadata = {
  title: 'Evans Premier Realty Group | San Antonio Real Estate | James Evans',
  description:
    'Real Estate Tailored to You. James Evans, REALTOR® with lpt Realty — expert buying and selling across Alamo Ranch, Alamo Heights, Stone Oak, Boerne, Helotes, and The Dominion.',
  alternates: { canonical: 'https://evanspremierrealty.com' },
}

export const revalidate = 60

// ── Assets pulled directly from WP media library ──────────────────────────
const WP = 'https://evanspremierrealty.com/wp-content/uploads'
const HEADSHOT_SIG   = `${WP}/2025/12/Headshot-with-Signature.png`
const HEADSHOT_TRANS = `${WP}/2025/12/Headshot-Transparent-Black.png`
const NAR_LOGO       = `${WP}/2025/12/nar_membershipmark_white.png`
const SITE_LOGO      = `${WP}/2025/07/Brokered-By-Tansparenet-Blacksvg.svg`

const FEATURED_AREAS = [
  { slug: 'alamo-ranch',    name: 'Alamo Ranch / Far West Side', description: 'Master-planned living with top NISD schools and easy access to SeaWorld & Toyota.',          image: '/images/neighborhoods/alamo-ranch.jpg' },
  { slug: 'alamo-heights',  name: 'Alamo Heights',               description: "San Antonio's most prestigious inner-loop address with AHISD schools.",                       image: '/images/neighborhoods/alamo-heights.jpg' },
  { slug: 'helotes',        name: 'Helotes',                     description: 'Hill Country character minutes from the city, with wide lots and scenic views.',              image: '/images/neighborhoods/helotes.jpg' },
  { slug: 'boerne',         name: 'Boerne',                      description: 'Authentic Texas Hill Country small-town living with coveted Boerne ISD schools.',             image: '/images/neighborhoods/boerne.jpg' },
  { slug: 'stone-oak',      name: 'Stone Oak',                   description: "North SA's premier established suburb — top schools, premium amenities, easy 281 access.",   image: '/images/neighborhoods/stone-oak.jpg' },
  { slug: 'the-dominion',   name: 'The Dominion',                description: "San Antonio's premier gated luxury community with a championship golf course.",               image: '/images/neighborhoods/the-dominion.jpg' },
]

const SELLING_PROPS = [
  { icon: TrendingUp, title: 'Negotiation That Delivers',    body: 'From first offer to final signature, I navigate every step to protect your bottom line and peace of mind.' },
  { icon: Megaphone,  title: 'Marketing That Converts',      body: "You'll get a tailored plan to maximize your home's appeal, attract qualified buyers, and sell confidently." },
  { icon: BarChart3,  title: 'Custom Market Analysis',       body: 'No automated guesses — your home is evaluated using hyperlocal comps and current buyer trends.' },
  { icon: MapPin,     title: 'Hyper-Local Strategy',         body: 'From pricing to positioning, I bring in-depth neighborhood expertise to help your listing stand out where it matters most.' },
]

const WHY_ME = [
  { icon: Lightbulb, title: 'Market Insight That Matters',    body: "I help you cut through the noise and focus on what actually impacts your goals — timing, pricing, and market movement." },
  { icon: Shield,    title: 'Focused Advocacy That Delivers', body: 'Real estate deals are won in the details. I negotiate with intention, manage risk, and keep your priorities at the forefront.' },
  { icon: Target,    title: 'Clear Steps, Confident Results', body: "From prep to closing, I'll manage timelines, communication, and coordination so the entire experience feels sharp, not stressful." },
]

async function getFeaturedListings() {
  try {
    const result = await searchListingsFromDB({ status: 'Active', limit: 3, sortBy: 'newest' })
    return result.listings
  } catch { return [] }
}

export default async function HomePage() {
  const featuredListings = await getFeaturedListings()

  return (
    <>
      {/* ── HERO ─────────────────────────────────────────────────────────── */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/hero-home.jpg"
            alt="Luxury San Antonio Hill Country home at dusk"
            fill priority quality={90}
            className="object-cover object-center"
            sizes="100vw"
          />
          <div className="absolute inset-0 hero-overlay" />
        </div>

        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-20">
          <div className="max-w-4xl">
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-tight mb-4">
              Real Estate{' '}
              <span className="text-[#1B6EC2]">Tailored to You</span>
            </h1>
            <p className="text-xl sm:text-2xl text-white/85 font-medium mb-10">
              Your Needs, Your Goals, Your Best Move Yet
            </p>

            <HeroSearch className="max-w-4xl" />

            <div className="mt-6">
              <Link
                href="/sell"
                className="inline-flex items-center gap-2 bg-[#1B6EC2] hover:bg-blue-500 text-white font-bold px-8 py-4 rounded-md uppercase tracking-wide text-sm transition-colors duration-150"
              >
                <Home className="w-4 h-4" />
                Whats My Home Actually Worth?
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── SELL SECTION ─────────────────────────────────────────────────── */}
      <section className="py-16 bg-white">
        <div className="section-container">
          <div className="text-center mb-4">
            <h2 className="text-3xl sm:text-4xl font-bold text-navy uppercase tracking-wide">
              Thinking About Selling Your Home?
            </h2>
          </div>
          <p className="text-center text-gray-600 max-w-3xl mx-auto mb-12 leading-relaxed">
            Every move is different, and timing, goals, and priorities aren&apos;t
            one-size-fits-all. Whether you&apos;re ready to list quickly, weighing an
            investment decision, or planning a move that better fits your lifestyle,
            I&apos;ll help you sell with strategy, clarity, and confidence.
          </p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
            {SELLING_PROPS.map((p) => {
              const Icon = p.icon
              return (
                <div key={p.title} className="text-center p-6 rounded-xl border border-gray-100 shadow-card hover:shadow-card-hover transition-shadow">
                  <div className="w-12 h-12 bg-navy rounded-full flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="font-bold text-navy mb-2">{p.title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{p.body}</p>
                </div>
              )
            })}
          </div>

          <div className="text-center">
            <Link href="/sell" className="btn-primary inline-flex items-center gap-2">
              Get Started: Request Your Free Home Valuation
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── AGENT BIO ────────────────────────────────────────────────────── */}
      <section className="py-16 bg-navy">
        <div className="section-container">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Photo */}
            <div className="flex justify-center">
              <div className="relative w-72 sm:w-96">
                <Image
                  src={HEADSHOT_SIG}
                  alt="James Evans — REALTOR® with Evans Premier Realty Group"
                  width={853} height={1024}
                  className="w-full h-auto rounded-2xl"
                  sizes="(max-width: 640px) 288px, 384px"
                />
              </div>
            </div>

            {/* Bio */}
            <div>
              <p className="text-light-blue text-sm font-semibold tracking-widest uppercase mb-3">
                The Expert in Your Corner for San Antonio Real Estate
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
                James Evans
              </h2>
              <p className="text-white/75 leading-relaxed mb-4">
                When you work with me, you get a dedicated advocate committed to your
                success. I bring deep market knowledge and a custom, results-driven
                strategy to ensure your next move is your best move.
              </p>
              <p className="text-white/75 leading-relaxed mb-6">
                Buying or selling a home is more than just a transaction — it&apos;s the
                beginning of a new chapter for you and your family. With an eye for
                detail and a commitment to understanding your unique goals, I bring
                the expertise and resourcefulness needed to turn even the most
                ambitious plans into reality.
              </p>

              {/* Credentials */}
              <div className="flex flex-wrap gap-3 mb-8">
                {['REALTOR®', 'License #829730', 'NAR Member', 'Elder'].map((b) => (
                  <span key={b} className="flex items-center gap-1.5 text-sm bg-white/10 text-white px-3 py-1.5 rounded-full border border-white/20">
                    <CheckCircle2 className="w-3.5 h-3.5 text-light-blue" />{b}
                  </span>
                ))}
              </div>

              {/* NAR logo */}
              <div className="flex items-center gap-4 mb-8">
                <Image src={NAR_LOGO} alt="National Association of REALTORS® member" width={60} height={60} className="opacity-80" />
                <span className="text-white/50 text-xs">Member, National Association of REALTORS®</span>
              </div>

              <div className="flex flex-wrap gap-3">
                <Link href="/about" className="inline-flex items-center gap-2 bg-[#1B6EC2] hover:bg-blue-500 text-white font-semibold px-6 py-3 rounded-md transition-colors text-sm">
                  Learn More About James <ArrowRight className="w-4 h-4" />
                </Link>
                <Link href="/contact" className="inline-flex items-center gap-2 border-2 border-white/30 hover:border-white text-white font-semibold px-6 py-3 rounded-md transition-colors text-sm">
                  Schedule a Strategy Call
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── TESTIMONIAL ──────────────────────────────────────────────────── */}
      <section className="py-14 bg-light-blue/30">
        <div className="section-container">
          <h2 className="text-center text-2xl font-bold text-navy mb-8">What My Clients Say</h2>
          <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-card p-8">
            <div className="flex items-center gap-4 mb-5">
              <div className="flex-1">
                <p className="font-semibold text-navy">Melinda McCracken</p>
                <p className="text-sm text-gray-500">Seller · December 2025</p>
              </div>
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                ))}
              </div>
            </div>
            <div className="flex gap-3 text-xs text-gray-400 mb-4">
              {['5.0 Satisfaction', '5.0 Performance', '5.0 Recommendation'].map((s) => (
                <span key={s} className="bg-green-50 text-green-700 px-2 py-1 rounded-full font-medium">{s}</span>
              ))}
            </div>
            <blockquote className="text-gray-700 leading-relaxed italic">
              &ldquo;James was amazing to work with. He provided excellent advice and
              management of the process from day 1. He provided thorough marketing of
              my property, including online in various formats, and hosting open houses
              multiple times. He was professional, knowledgeable, hard-working, and
              resourceful in helping me sell my home during a difficult period in the
              housing market. He took so much of the hassle out of selling my home,
              and was on top of things throughout the whole process.&rdquo;
            </blockquote>
          </div>
        </div>
      </section>

      {/* ── WHY WORK WITH ME ─────────────────────────────────────────────── */}
      <section className="py-16 bg-background">
        <div className="section-container">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-navy mb-3">Why Work With Me?</h2>
            <p className="text-gray-500">Your time, your investment, your future — this move matters.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {WHY_ME.map((item) => {
              const Icon = item.icon
              return (
                <div key={item.title} className="text-center">
                  <div className="w-14 h-14 bg-navy rounded-full flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-navy mb-3">{item.title}</h3>
                  <p className="text-gray-600 leading-relaxed text-sm">{item.body}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ── FEATURED LISTINGS ────────────────────────────────────────────── */}
      {featuredListings.length > 0 && (
        <section className="py-16 bg-white border-t border-gray-100">
          <div className="section-container">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-3xl font-bold text-navy">Featured Listings</h2>
                <p className="text-gray-500 mt-1">Newest active homes across San Antonio</p>
              </div>
              <Link href="/search" className="hidden sm:flex items-center gap-1.5 text-blue-700 hover:text-blue-800 font-medium text-sm transition-colors">
                View all listings <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredListings.map((listing, i) => (
                <ListingCard key={listing.id} listing={listing} priority={i === 0} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── FEATURED AREAS ───────────────────────────────────────────────── */}
      <section className="py-16 bg-navy">
        <div className="section-container">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-3">
              Explore San Antonio&apos;s Most Sought After Communities
            </h2>
            <p className="text-light-blue max-w-2xl mx-auto">
              Moving isn&apos;t one-size-fits-all. I&apos;ve hand-picked the best of
              San Antonio to help you narrow down your search with local insight.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {FEATURED_AREAS.map((area) => (
              <Link
                key={area.slug}
                href={`/neighborhoods/${area.slug}`}
                className="group relative rounded-xl overflow-hidden aspect-[4/3] block"
              >
                <Image
                  src={area.image}
                  alt={`${area.name} real estate — San Antonio, TX`}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-card-gradient" />
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <h3 className="text-white font-bold text-lg leading-tight">{area.name}</h3>
                  <p className="text-white/70 text-sm mt-1 leading-snug line-clamp-2">{area.description}</p>
                  <span className="inline-flex items-center gap-1 text-light-blue text-sm font-medium mt-2 group-hover:gap-2 transition-all">
                    Explore Area <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              href="/search"
              className="inline-flex items-center gap-2 border-2 border-white/30 hover:border-white text-white font-semibold px-8 py-3.5 rounded-lg transition-colors duration-150"
            >
              Explore All San Antonio Areas
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── FINAL CTA ────────────────────────────────────────────────────── */}
      <section className="py-16 bg-[#1B6EC2]">
        <div className="section-container text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Your search doesn&apos;t stop here.
          </h2>
          <p className="text-white/80 text-lg mb-8 max-w-2xl mx-auto">
            Dive into our full interactive map to discover hidden gems across the
            entire region — or schedule a strategy call to talk about your goals.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/search" className="bg-white text-[#1B6EC2] hover:bg-gray-100 font-bold px-8 py-3.5 rounded-lg transition-colors">
              Start Your Search
            </Link>
            <Link href="/contact" className="border-2 border-white text-white hover:bg-white/10 font-semibold px-8 py-3.5 rounded-lg transition-colors">
              Schedule Your Strategy Call
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
