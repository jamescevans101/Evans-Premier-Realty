import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { Award, Users, TrendingUp, Compass, Phone, Mail } from 'lucide-react'
import { ContactForm } from '@/components/forms/ContactForm'

export const metadata: Metadata = {
  title: 'About James Evans | San Antonio REALTOR® | Evans Premier Realty',
  description: 'James Evans is a REALTOR® with lpt Realty serving San Antonio, TX. License #829730. Expert buyer and seller representation across Alamo Ranch, Stone Oak, Boerne, Helotes, and The Dominion.',
  openGraph: {
    title: 'About James Evans — REALTOR® with lpt Realty',
    description: 'Your San Antonio real estate expert — detail-oriented strategy, tech-forward advantage, and a commitment to your best outcome.',
    images: [{ url: 'https://evanspremierrealty.com/wp-content/uploads/2025/12/Headshot-with-Signature.png', width: 853, height: 1024 }],
  },
  alternates: { canonical: 'https://evanspremierrealty.com/about' },
}

const values = [
  {
    icon: Compass,
    title: 'Detail Oriented Strategy',
    body: 'I meticulously manage every nuance of your transaction, from market analysis to the fine print, so you can focus on the excitement of your move.',
  },
  {
    icon: TrendingUp,
    title: 'Tech-Forward Advantage',
    body: 'I leverage cutting-edge digital tools and advanced market data to find off-market opportunities for buyers and ensure maximum global exposure for every seller I represent.',
  },
  {
    icon: Award,
    title: 'Empowered Decisions',
    body: 'Knowledge is power. I provide the data, insights, and honest advice you need to feel confident at every turn, ensuring you\'re always in the driver’s seat.',
  },
  {
    icon: Users,
    title: 'Seamless Journey',
    body: 'Real estate can be complex, but it doesn\'t have to be. From our first conversation to the moment you get your keys—and beyond—I handle the heavy lifting so you don\'t have to.',
  },
]

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">

      {/* ── Hero ── */}
      <section className="bg-navy">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-light-blue text-sm font-semibold uppercase tracking-widest mb-3">About James</p>
              <h1 className="h1-hero text-white mb-5">
                Your Needs.<br />
                Your Goals.<br />
                Your Best Move Yet.
              </h1>
              <p className="text-white/70 text-lg leading-relaxed">
                Experience A Tailored Approach To Real Estate.
              </p>
            </div>
            <div className="flex justify-center">
              <Image
                src="https://evanspremierrealty.com/wp-content/uploads/2025/12/Headshot-with-Signature.png"
                alt="James Evans — REALTOR® with lpt Realty"
                width={320}
                height={384}
                className="rounded-2xl object-cover object-top shadow-2xl"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── Meet James ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2 space-y-5">
            <h2 className="text-3xl font-bold text-navy">Meet James</h2>
            <p className="text-gray-600 leading-relaxed">
              Buying or selling a home is more than just a transaction—it’s the beginning of a new chapter for you and your family. With an eye for detail and a commitment to understanding your unique goals, I bring the expertise and resourcefulness needed to turn even the most ambitious plans into reality.
            </p>
            <p className="text-gray-600 leading-relaxed">
              I’m here to support you, simplify every step, and empower you to make the best decisions with confidence. Whether you’re a first-time homebuyer, searching for your next home, planning to sell, or investing in a new property, I’m ready to make your real estate journey seamless, rewarding, and exactly what you hoped for.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Licensed with lpt Realty, I serve the full San Antonio metro — with particular depth in Alamo Ranch and the Far West Side, Alamo Heights, Stone Oak, Helotes, Boerne, and The Dominion. My knowledge of these markets goes beyond comparable sales. I understand which subdivisions are appreciating fastest, which school districts are drawing corporate relocatees, and which neighborhoods are quietly becoming the next desirable address.
            </p>

            {/* Photos and Credentials can go here if needed. */}
          </div>

          <div className="space-y-4">
            {/* NAR membership */}
            <div className="bg-navy rounded-xl p-5 text-center">
              <Image
                src="https://evanspremierrealty.com/wp-content/uploads/2025/12/nar_membershipmark_white.png"
                alt="National Association of REALTORS® Member"
                width={80} height={80}
                className="mx-auto mb-3 object-contain"
              />
              <p className="text-white font-semibold text-sm">NAR Member</p>
              <p className="text-white/50 text-xs mt-0.5">Bound by the REALTOR® Code of Ethics</p>
            </div>

            {/* Contact card */}
            <div className="bg-white rounded-xl p-5 shadow-card">
              <h3 className="font-bold text-navy mb-4">Get in Touch</h3>
              <div className="space-y-3 mb-5">
                <a href="tel:+12105007980"
                  className="flex items-center gap-2 w-full py-2.5 bg-navy hover:bg-[#1B6EC2] text-white rounded-lg text-sm font-semibold transition-colors justify-center">
                  <Phone className="w-4 h-4" /> 210-500-7980
                </a>
                <a href="mailto:james@evanspremierrealty.com"
                  className="flex items-center gap-2 w-full py-2.5 border border-gray-200 hover:border-navy text-gray-700 rounded-lg text-sm transition-colors justify-center">
                  <Mail className="w-4 h-4" /> james@evanspremierrealty.com
                </a>
              </div>
              <ContactForm source="contact" compact />
            </div>
          </div>
        </div>
      </section>

      {/* ── Values ── */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-navy">How James Works</h2>
            <p className="text-gray-500 mt-2 max-w-xl mx-auto">
              Four principles that guide every client relationship.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 gap-6">
            {values.map(({ icon: Icon, title, body }) => (
              <div key={title} className="bg-white rounded-xl p-6 shadow-card flex gap-5">
                <div className="w-12 h-12 rounded-xl bg-navy flex items-center justify-center flex-shrink-0">
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-navy mb-2">{title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <h2 className="text-3xl font-bold text-navy mb-4">Ready to Work Together?</h2>
        <p className="text-gray-600 max-w-xl mx-auto mb-8">
          Whether you're months away from a decision or ready to move this week, the best first step is a conversation.
        </p>
        <div className="flex flex-wrap gap-4 justify-center">
          <Link href="/search"
            className="inline-flex items-center gap-2 bg-navy hover:bg-[#1B6EC2] text-white font-semibold px-6 py-3 rounded-lg transition-colors">
            Browse Listings
          </Link>
          <Link href="/sell"
            className="inline-flex items-center gap-2 border border-navy text-navy hover:bg-navy hover:text-white font-semibold px-6 py-3 rounded-lg transition-colors">
            Sell Your Home
          </Link>
          <a href="tel:+12105007980"
            className="inline-flex items-center gap-2 bg-blue hover:bg-blue-500 text-white font-semibold px-6 py-3 rounded-lg transition-colors">
            <Phone className="w-4 h-4" /> Call James
          </a>
        </div>
      </section>
    </div>
  )
}
