import type { Metadata } from 'next'
import Image from 'next/image'
import { CheckCircle, TrendingUp, Camera, Users, BarChart2, Phone } from 'lucide-react'
import { ContactForm } from '@/components/forms/ContactForm'

export const metadata: Metadata = {
  title: 'Sell Your Home | Free Home Valuation | Evans Premier Realty',
  description: 'Get a free, accurate home valuation from James Evans — REALTOR® with lpt Realty. Expert San Antonio listing agent serving Alamo Ranch, Stone Oak, Boerne, Helotes, and The Dominion.',
  openGraph: {
    title: 'Sell Your San Antonio Home — Evans Premier Realty Group',
    description: 'Free home valuation, proven marketing strategy, and a REALTOR® who gets results.',
  },
  alternates: { canonical: 'https://evanspremierrealty.com/sell' },
}

const sellingSteps = [
  { n: '01', icon: BarChart2, title: 'Pricing Strategy',    body: 'James analyzes the most recent comparable sales, current competition, and market trajectory to price your home to sell quickly — without leaving money on the table.' },
  { n: '02', icon: Camera,   title: 'Professional Marketing', body: 'Every listing gets professional photography, 3D tour, MLS syndication across 100+ sites, targeted social advertising, and email campaigns to active buyer lists.' },
  { n: '03', icon: Users,    title: 'Offer Management',     body: 'James presents every offer with full context, advises on counter-strategy, and negotiates to protect your proceeds — not just to close a deal.' },
  { n: '04', icon: CheckCircle, title: 'Smooth Closing',   body: 'Inspection, appraisal, buyer financing — James coordinates each milestone and keeps you informed so nothing slows your closing.' },
]

const marketing = [
  { label: 'Professional Photography',     desc: 'Every listing photographed by a professional real estate photographer — interior, exterior, twilight if applicable.' },
  { label: '3D Virtual Tour',              desc: 'Matterport walkthrough synced to your listing so out-of-state buyers can tour from anywhere.' },
  { label: 'MLS + 100+ Sites',             desc: 'SABOR MLS with automatic syndication to Zillow, Realtor.com, Redfin, and 100+ partner portals.' },
  { label: 'Social Media Advertising',     desc: 'Targeted Facebook and Instagram campaigns to buyers matching your home\'s profile in your price range.' },
  { label: 'Email + Agent Network',        desc: 'Blast to active buyer leads plus personal outreach to top buyer\'s agents who have shown similar homes.' },
  { label: 'Open House Strategy',          desc: 'Strategically scheduled to maximize foot traffic — with follow-up for every attendee.' },
]

export default function SellPage() {
  return (
    <div className="min-h-screen bg-background">

      {/* ── Hero ── */}
      <section className="relative bg-navy overflow-hidden">
        <div className="absolute inset-0 opacity-10"
          style={{ backgroundImage: 'url(https://evanspremierrealty.com/wp-content/uploads/2025/12/Headshot-with-Signature.png)', backgroundSize: 'cover', backgroundPosition: 'center top' }} />
        <div className="absolute inset-0 bg-navy/90" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32">
          <div className="max-w-2xl">
            <p className="text-light-blue text-sm font-semibold uppercase tracking-widest mb-3">Selling Your Home</p>
            <h1 className="text-5xl sm:text-6xl font-extrabold text-white leading-tight mb-5">
              Sold Starts Here
            </h1>
            <p className="text-white/70 text-lg leading-relaxed mb-8">
              James Evans brings a data-driven pricing strategy, professional marketing that reaches the right buyers, and negotiation skills built on hundreds of transactions across San Antonio.
            </p>
            <div className="flex flex-wrap gap-3">
              <a href="#cma" className="inline-flex items-center gap-2 bg-[#1B6EC2] hover:bg-blue-500 text-white font-semibold px-6 py-3 rounded-lg transition-colors">
                <TrendingUp className="w-4 h-4" /> Get a Free Home Value
              </a>
              <a href="tel:+12105007980" className="inline-flex items-center gap-2 border border-white/30 hover:border-white text-white font-medium px-6 py-3 rounded-lg transition-colors">
                <Phone className="w-4 h-4" /> 210-500-7980
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── CMA Request ── */}
      <section id="cma" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div>
            <h2 className="text-3xl font-bold text-navy mb-4">What's Your Home Worth?</h2>
            <p className="text-gray-600 leading-relaxed mb-6">
              James provides a free, no-obligation Comparative Market Analysis (CMA) based on actual sold data — not an algorithm. You'll know exactly where your home stands in today's market before you decide anything.
            </p>

            <div className="space-y-3 mb-8">
              {[
                'Analysis of the 5 most recent comparable sales',
                'Active competition report — what you\'re up against',
                'Estimated net proceeds after commissions and closing costs',
                'Recommended list price range with supporting data',
                'Timeline estimate based on current market velocity',
              ].map(item => (
                <div key={item} className="flex items-start gap-2 text-sm text-gray-700">
                  <CheckCircle className="w-4 h-4 text-blue flex-shrink-0 mt-0.5" />
                  {item}
                </div>
              ))}
            </div>

            <div className="bg-gray-50 rounded-xl p-5">
              <div className="flex items-center gap-3 mb-3">
                <Image
                  src="https://evanspremierrealty.com/wp-content/uploads/2025/12/Headshot-with-Signature.png"
                  alt="James Evans"
                  width={48} height={56}
                  className="rounded-full object-cover object-top border-2 border-light-blue"
                />
                <div>
                  <p className="font-bold text-navy text-sm">James Evans</p>
                  <p className="text-xs text-gray-500">REALTOR® · lpt Realty · License #829730</p>
                </div>
              </div>
              <p className="text-sm text-gray-600 italic leading-relaxed">
                "I don't give you a number to get your business. I give you the number that will actually sell your home in the timeframe you need — and I'll show you exactly how I arrived at it."
              </p>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-card">
            <h3 className="font-bold text-navy text-lg mb-2">Request Your Free CMA</h3>
            <p className="text-gray-500 text-sm mb-5">Tell James a bit about your property and he'll reach out within 24 hours.</p>
            <ContactForm source="valuation" />
          </div>
        </div>
      </section>

      {/* ── Selling process ── */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-navy">The Selling Process</h2>
            <p className="text-gray-500 mt-2">Four steps from decision to closing.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {sellingSteps.map(({ n, icon: Icon, title, body }) => (
              <div key={n} className="bg-white rounded-xl p-6 shadow-card">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-lg bg-navy/5 flex items-center justify-center">
                    <Icon className="w-5 h-5 text-navy" />
                  </div>
                  <span className="text-2xl font-extrabold text-blue/20">{n}</span>
                </div>
                <h3 className="font-bold text-navy mb-2">{title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Marketing ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-navy">Your Home Gets Maximum Exposure</h2>
          <p className="text-gray-500 mt-2 max-w-xl mx-auto">
            James uses every tool available to reach buyers — both online and through his professional network.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {marketing.map(({ label, desc }) => (
            <div key={label} className="bg-white rounded-xl p-5 shadow-card flex gap-4">
              <CheckCircle className="w-5 h-5 text-blue flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-navy text-sm">{label}</p>
                <p className="text-xs text-gray-500 mt-1 leading-relaxed">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Bottom CTA ── */}
      <section className="bg-navy py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Ready to List?</h2>
          <p className="text-white/70 mb-8">
            Call James today or use the form above. The first conversation is free, no pressure, and you'll leave knowing exactly what your home is worth.
          </p>
          <a
            href="tel:+12105007980"
            className="inline-flex items-center gap-2 bg-[#1B6EC2] hover:bg-blue-500 text-white font-bold px-8 py-4 rounded-xl transition-colors text-lg shadow-lg"
          >
            <Phone className="w-5 h-5" /> Call 210-500-7980
          </a>
        </div>
      </section>
    </div>
  )
}
