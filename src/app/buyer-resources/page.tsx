import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { CheckCircle, Download, Phone, BookOpen, Home, Calculator } from 'lucide-react'
import { MortgageCalculator } from '@/components/calculators/MortgageCalculator'
import { AffordabilityCalculator } from '@/components/calculators/AffordabilityCalculator'
import { RentVsBuyCalculator } from '@/components/calculators/RentVsBuyCalculator'
import { ContactForm } from '@/components/forms/ContactForm'

export const metadata: Metadata = {
  title: 'Buyer Resources | Free Calculators & Guides | Evans Premier Realty',
  description: 'Free home-buying tools for San Antonio buyers — mortgage calculator, affordability calculator, rent vs. buy comparison, and James Evans\'s free Buyer\'s Guide.',
  openGraph: {
    title: 'Buyer Resources — Evans Premier Realty Group',
    description: 'Free calculators and guides for San Antonio home buyers. James Evans, REALTOR® with lpt Realty.',
    images: [{ url: 'https://evanspremierrealty.com/wp-content/uploads/2025/12/Buyers-Guide.jpg', width: 1200, height: 630 }],
  },
  alternates: { canonical: 'https://evanspremierrealty.com/buyer-resources' },
}

const steps = [
  { n: '01', title: 'Get Pre-Approved',      body: 'A pre-approval letter shows sellers you\'re serious — and tells you exactly what you can afford before you fall in love with a home.' },
  { n: '02', title: 'Define Your Criteria',  body: 'Location, size, schools, commute. We\'ll build your search criteria together so every home you see has a real chance.' },
  { n: '03', title: 'Tour & Evaluate',       body: 'James knows what to look for beyond the listing photos — condition, layout, neighborhood trajectory, and true market value.' },
  { n: '04', title: 'Make a Winning Offer',  body: 'San Antonio is competitive. James structures offers that protect you on inspection, financing, and appraisal — without scaring sellers off.' },
  { n: '05', title: 'Inspect & Negotiate',   body: 'The inspection period is your window to renegotiate. James guides you through every repair request and credit conversation.' },
  { n: '06', title: 'Close with Confidence', body: 'James coordinates with lenders, title, and sellers to get you to the table on time — with no surprises.' },
]

const faqs = [
  {
    q: 'How much does it cost to work with a buyer\'s agent?',
    a: 'In most cases, the seller pays the buyer\'s agent commission — meaning James\'s representation costs you nothing out of pocket. This changed under the 2024 NAR settlement, so we\'ll walk you through the current agreement before we start touring.',
  },
  {
    q: 'How long does buying a home take?',
    a: 'Most buyers go from pre-approval to keys in 45–60 days once they find the right home. The search phase varies widely — some buyers find their home in days, others take months. James works at your pace.',
  },
  {
    q: 'What\'s the difference between pre-qualification and pre-approval?',
    a: 'Pre-qualification is a quick estimate based on self-reported income and debt. Pre-approval requires verified documentation and carries real weight with sellers. James always recommends full pre-approval before submitting an offer.',
  },
  {
    q: 'Do I need 20% down?',
    a: 'No. FHA loans allow 3.5% down, conventional loans start at 3%, and VA loans require $0 down for eligible veterans. Down payment assistance programs are available in Bexar County. James can connect you with lenders who specialize in each scenario.',
  },
  {
    q: 'What are closing costs?',
    a: 'Buyers typically pay 2–3% of the loan amount in closing costs — covering lender fees, title insurance, appraisal, and prepaid items like insurance and property tax escrow. These can sometimes be negotiated into the deal.',
  },
]

export default function BuyerResourcesPage() {
  return (
    <div className="min-h-screen bg-background">

      {/* ── Hero ── */}
      <section className="relative bg-navy overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-navy via-[#0d2240] to-[#1B6EC2]/30" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-light-blue text-sm font-semibold uppercase tracking-widest mb-3">
                Buyer Resources
              </p>
              <h1 className="text-4xl sm:text-5xl font-extrabold text-white leading-tight mb-5">
                Buy With<br />Confidence
              </h1>
              <p className="text-white/70 text-lg leading-relaxed mb-8">
                Free tools, expert guidance, and a REALTOR® who puts your interests first — from first search to closing day.
              </p>
              <div className="flex flex-wrap gap-3">
                <a
                  href="#calculators"
                  className="inline-flex items-center gap-2 bg-[#1B6EC2] hover:bg-blue-500 text-white font-semibold px-6 py-3 rounded-lg transition-colors"
                >
                  <Calculator className="w-4 h-4" /> Use the Calculators
                </a>
                <a
                  href="#guide"
                  className="inline-flex items-center gap-2 border border-white/30 hover:border-white text-white font-medium px-6 py-3 rounded-lg transition-colors"
                >
                  <BookOpen className="w-4 h-4" /> Free Buyer's Guide
                </a>
              </div>
            </div>
            <div className="hidden lg:flex justify-center">
              <Image
                src="https://evanspremierrealty.com/wp-content/uploads/2025/12/Buyers-Guide.jpg"
                alt="Evans Premier Realty Buyer's Guide"
                width={360}
                height={460}
                className="rounded-2xl shadow-2xl object-cover rotate-2"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── Buying process steps ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-navy">The Buying Process — Simplified</h2>
          <p className="text-gray-500 mt-2 max-w-xl mx-auto">James walks every buyer through these six steps so there are no surprises.</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {steps.map(({ n, title, body }) => (
            <div key={n} className="bg-white rounded-xl p-6 shadow-card">
              <div className="text-4xl font-extrabold text-blue/20 mb-3">{n}</div>
              <h3 className="font-bold text-navy mb-2">{title}</h3>
              <p className="text-sm text-gray-600 leading-relaxed">{body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Calculators ── */}
      <section id="calculators" className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-navy">Free Buyer Calculators</h2>
            <p className="text-gray-500 mt-2">Run the numbers before you shop.</p>
          </div>
          <div className="space-y-8">
            <AffordabilityCalculator />
            <MortgageCalculator />
            <RentVsBuyCalculator />
          </div>
        </div>
      </section>

      {/* ── Buyer's Guide download ── */}
      <section id="guide" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-navy rounded-2xl overflow-hidden">
          <div className="grid lg:grid-cols-2">
            <div className="p-8 sm:p-12">
              <p className="text-light-blue text-sm font-semibold uppercase tracking-widest mb-3">Free Download</p>
              <h2 className="text-3xl font-bold text-white mb-4">
                The San Antonio<br />Buyer's Playbook
              </h2>
              <p className="text-white/70 leading-relaxed mb-6">
                James's complete guide to buying in San Antonio — what to expect at every step, how to win in a competitive market, and what to watch out for that most buyers miss.
              </p>
              <ul className="space-y-2 mb-8">
                {[
                  'Negotiation strategies that work in this market',
                  'How to evaluate true market value (not Zestimate)',
                  'The inspection items that matter most',
                  'Down payment assistance programs in Bexar County',
                  'Closing cost breakdown — no surprises',
                ].map(item => (
                  <li key={item} className="flex items-center gap-2 text-white/80 text-sm">
                    <CheckCircle className="w-4 h-4 text-light-blue flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-[#1B6EC2] hover:bg-blue-500 text-white font-semibold px-6 py-3 rounded-lg transition-colors"
              >
                <Download className="w-4 h-4" />
                Get My Free Guide
              </Link>
            </div>
            <div className="hidden lg:flex items-center justify-center p-8">
              <Image
                src="https://evanspremierrealty.com/wp-content/uploads/2025/12/Buyers-Guide.jpg"
                alt="Buyer's Guide"
                width={280}
                height={360}
                className="rounded-xl shadow-2xl object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-navy text-center mb-10">Common Buyer Questions</h2>
          <div className="space-y-4">
            {faqs.map(({ q, a }) => (
              <div key={q} className="bg-white rounded-xl p-6 shadow-card">
                <h3 className="font-bold text-navy mb-2">{q}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Contact CTA ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div>
            <h2 className="text-3xl font-bold text-navy mb-4">Ready to Start Your Search?</h2>
            <p className="text-gray-600 leading-relaxed mb-6">
              James works with buyers across San Antonio — from first-time buyers to seasoned investors. The first conversation is free, no pressure, and genuinely useful.
            </p>
            <a
              href="tel:+12105007980"
              className="inline-flex items-center gap-2 bg-navy hover:bg-[#1B6EC2] text-white font-semibold px-6 py-3 rounded-lg transition-colors"
            >
              <Phone className="w-4 h-4" />
              Call James — 210-500-7980
            </a>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-card">
            <h3 className="font-bold text-navy mb-4">Send a Message</h3>
            <ContactForm source="buyers-playbook" />
          </div>
        </div>
      </section>
    </div>
  )
}
