import type { Metadata } from 'next'
import Link from 'next/link'
import {
  TrendingUp, BarChart2, Home, FileText, DollarSign,
  Camera, ClipboardList, CheckCircle, Phone, ArrowRight
} from 'lucide-react'
import { ContactForm } from '@/components/forms/ContactForm'

export const metadata: Metadata = {
  title: 'Seller Resources | Home Selling Guides & Tips | Evans Premier Realty',
  description: 'Free seller resources from James Evans — REALTOR® with lpt Realty in San Antonio, TX. Home staging tips, pricing strategy, closing cost breakdowns, and more.',
  alternates: { canonical: 'https://evanspremierrealty.com/seller-resources' },
}

const resources = [
  {
    icon: BarChart2,
    title: 'Pricing Your Home Right',
    slug: '#pricing',
    body: 'The single biggest factor in how quickly your home sells — and how much you net. Learn how James builds a pricing strategy that\'s competitive without leaving money on the table.',
  },
  {
    icon: Camera,
    title: 'Preparing Your Home to Sell',
    slug: '#prep',
    body: 'What to fix, what to skip, and how to present your home so that buyers fall in love in the first 30 seconds of their showing.',
  },
  {
    icon: Home,
    title: 'Staging for Maximum Impact',
    slug: '#staging',
    body: 'Staged homes sell faster and for more money. James walks every seller through low-cost staging strategies that make a real difference in photos and in person.',
  },
  {
    icon: DollarSign,
    title: 'Understanding Closing Costs',
    slug: '#closing-costs',
    body: 'Sellers pay more at closing than most expect. Know exactly what to anticipate — commissions, title fees, prorated taxes, and potential concessions.',
  },
  {
    icon: FileText,
    title: 'Reading an Offer',
    slug: '#offers',
    body: 'Not all offers are created equal. Learn how to evaluate price, financing contingencies, inspection periods, and possession dates to identify the strongest offer — not just the highest one.',
  },
  {
    icon: ClipboardList,
    title: 'The Inspection Negotiation',
    slug: '#inspection',
    body: 'Buyers will ask for repairs. James guides you through what\'s reasonable to address, what to push back on, and how to avoid letting an inspection kill an otherwise good deal.',
  },
]

const pricingTips = [
  'The first 2 weeks on market are your highest-traffic window — price it right from day one',
  'Overpriced homes train buyers to skip them, then accept low offers after sitting',
  'Price reductions signal weakness to buyers and agents — avoid them with a strong starting price',
  'Comparable sales from the past 90 days carry the most weight with appraisers',
  'List price and sold price are often different — your net proceeds matter more than your list price',
]

const prepChecklist = [
  { label: 'Deep clean entire home including baseboards, windows, and appliances', priority: 'Must Do' },
  { label: 'Declutter every room — remove 30–40% of furniture and personal items', priority: 'Must Do' },
  { label: 'Repaint in neutral tones if walls are dated or bold-colored', priority: 'High Impact' },
  { label: 'Replace burned-out bulbs, fix leaky faucets, repair any obvious defects', priority: 'Must Do' },
  { label: 'Pressure wash driveway, walkway, and exterior', priority: 'High Impact' },
  { label: 'Fresh mulch and trimmed landscaping', priority: 'High Impact' },
  { label: 'Remove personal photos, religious items, and polarizing décor', priority: 'Should Do' },
  { label: 'Ensure HVAC filters are new and system services are documented', priority: 'Should Do' },
]

const closingCosts = [
  { item: 'Real estate commissions',        typical: '5–6% of sale price',   notes: 'Split between listing and buyer\'s agent (post-NAR settlement terms vary)' },
  { item: 'Title insurance (owner\'s)',      typical: '0.5–1%',               notes: 'Seller typically pays in Texas' },
  { item: 'Escrow / closing fees',          typical: '$500–$1,500',          notes: 'Paid to title company' },
  { item: 'Property taxes (prorated)',       typical: 'Varies',               notes: 'Prorated to closing date' },
  { item: 'HOA transfer fee',               typical: '$200–$500',            notes: 'If applicable' },
  { item: 'Repairs / concessions',          typical: 'Negotiated',           notes: 'Often determined during inspection period' },
  { item: 'Home warranty (if offered)',     typical: '$400–$700',            notes: 'Optional seller-paid buyer incentive' },
]

export default function SellerResourcesPage() {
  return (
    <div className="min-h-screen bg-background">

      {/* ── Hero ── */}
      <section className="bg-navy py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-blue text-sm font-semibold uppercase tracking-widest mb-3">Seller Resources</p>
            <h1 className="text-4xl sm:text-5xl font-extrabold text-white mb-4">
              Everything You Need to Sell Smart
            </h1>
            <p className="text-white/70 text-lg leading-relaxed mb-6">
              Selling your home is one of the largest financial decisions you'll make. James provides the tools and knowledge to make sure you do it right.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="/sell"
                className="inline-flex items-center gap-2 bg-blue hover:bg-blue-500 text-white font-semibold px-6 py-3 rounded-lg transition-colors shadow-lg shadow-blue/20">
                <TrendingUp className="w-4 h-4" /> Get a Free Home Valuation
              </Link>
              <a href="tel:+12105007980"
                className="inline-flex items-center gap-2 border border-white/30 hover:border-white text-white font-medium px-6 py-3 rounded-lg transition-colors">
                <Phone className="w-4 h-4" /> 210-500-7980
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── Resource cards ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-3xl font-bold text-navy mb-8">Seller Guides</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {resources.map(({ icon: Icon, title, body, slug }) => (
            <a key={title} href={slug}
              className="group bg-white rounded-xl p-6 shadow-card hover:shadow-card-hover transition-shadow">
              <div className="w-10 h-10 rounded-lg bg-navy/5 group-hover:bg-navy/10 flex items-center justify-center mb-4 transition-colors">
                <Icon className="w-5 h-5 text-navy" />
              </div>
              <h3 className="font-bold text-navy mb-2 group-hover:text-blue transition-colors flex items-center gap-1">
                {title} <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">{body}</p>
            </a>
          ))}
        </div>
      </section>

      {/* ── Pricing section ── */}
      <section id="pricing" className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-10 items-start">
            <div>
              <h2 className="text-3xl font-bold text-navy mb-4">Pricing Strategy</h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                Pricing is the single most important decision in the entire selling process. James uses a data-driven Comparative Market Analysis (CMA) — not an algorithm or a gut feeling — to identify the price range that will attract the most qualified buyers in the shortest time.
              </p>
              <p className="text-gray-600 leading-relaxed mb-6">
                The goal isn't the highest possible list price. It's the highest possible net proceeds — which usually means pricing to generate competition, not hoping a buyer will pay more than the market supports.
              </p>
              <div className="space-y-3">
                {pricingTips.map(tip => (
                  <div key={tip} className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-blue flex-shrink-0 mt-0.5" />
                    <p className="text-sm text-gray-700">{tip}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-navy rounded-xl p-6 shadow-2xl">
              <h3 className="text-white font-bold text-lg mb-2">Get Your Free CMA</h3>
              <p className="text-white/60 text-sm mb-5">
                James will run a full Comparative Market Analysis for your home — no obligation, no pressure.
              </p>
              <ContactForm source="valuation" compact />
            </div>
          </div>
        </div>
      </section>

      {/* ── Home prep checklist ── */}
      <section id="prep" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-3xl font-bold text-navy mb-3">Pre-Listing Checklist</h2>
        <p className="text-gray-600 mb-8 max-w-2xl">
          Homes that show well sell faster and for more money. Work through this list before photos are taken and before the first showing.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full bg-white rounded-xl shadow-card overflow-hidden">
            <thead className="bg-navy">
              <tr>
                <th className="text-left px-6 py-3 text-white text-sm font-semibold">Task</th>
                <th className="text-left px-6 py-3 text-white text-sm font-semibold">Priority</th>
              </tr>
            </thead>
            <tbody>
              {prepChecklist.map(({ label, priority }, i) => (
                <tr key={label} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                  <td className="px-6 py-3 text-sm text-gray-700">{label}</td>
                  <td className="px-6 py-3">
                    <span className={`inline-block text-xs font-semibold px-2 py-0.5 rounded-full ${
                      priority === 'Must Do'
                        ? 'bg-red-100 text-red-700'
                        : priority === 'High Impact'
                        ? 'bg-amber-100 text-amber-700'
                        : 'bg-gray-100 text-gray-600'
                    }`}>
                      {priority}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* ── Closing costs ── */}
      <section id="closing-costs" className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-navy mb-3">Seller Closing Costs</h2>
          <p className="text-gray-600 mb-8 max-w-2xl">
            Sellers in Texas typically pay 7–9% of the sale price in closing costs. Here's a breakdown of what to expect.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full bg-white rounded-xl shadow-card overflow-hidden">
              <thead className="bg-navy">
                <tr>
                  <th className="text-left px-6 py-3 text-white text-sm font-semibold">Item</th>
                  <th className="text-left px-6 py-3 text-white text-sm font-semibold">Typical Cost</th>
                  <th className="text-left px-6 py-3 text-white text-sm font-semibold hidden sm:table-cell">Notes</th>
                </tr>
              </thead>
              <tbody>
                {closingCosts.map(({ item, typical, notes }, i) => (
                  <tr key={item} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                    <td className="px-6 py-3 text-sm font-medium text-gray-800">{item}</td>
                    <td className="px-6 py-3 text-sm text-gray-600">{typical}</td>
                    <td className="px-6 py-3 text-xs text-gray-500 hidden sm:table-cell">{notes}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-gray-400 mt-4">
            Estimates only. Actual costs depend on sale price, negotiation, and local title company fees.
          </p>
        </div>
      </section>

      {/* ── Bottom CTA ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-navy rounded-2xl p-8 sm:p-12 text-center shadow-2xl">
          <h2 className="text-3xl font-bold text-white mb-4">Ready to List Your Home?</h2>
          <p className="text-white/70 mb-8 max-w-xl mx-auto">
            James is ready to walk through your home, run your CMA, and build a listing strategy designed to maximize your net proceeds.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/sell"
              className="inline-flex items-center gap-2 bg-blue hover:bg-blue-500 text-white font-semibold px-6 py-3 rounded-lg transition-colors shadow-lg shadow-blue/20">
              Request a Free CMA
            </Link>
            <a href="tel:+12105007980"
              className="inline-flex items-center gap-2 border border-white/30 hover:border-white text-white font-semibold px-6 py-3 rounded-lg transition-colors">
              <Phone className="w-4 h-4" /> Call 210-500-7980
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
