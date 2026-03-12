import type { Metadata } from 'next'
import Image from 'next/image'
import { Phone, Mail, MapPin, Clock, Calendar } from 'lucide-react'
import { ContactForm } from '@/components/forms/ContactForm'

export const metadata: Metadata = {
  title: 'Contact James Evans | San Antonio REALTOR® | Evans Premier Realty',
  description: 'Contact James Evans — REALTOR® with lpt Realty in San Antonio, TX. Call 210-500-7980 or send a message. Free consultation for buyers and sellers.',
  alternates: { canonical: 'https://evanspremierrealty.com/contact' },
}

const helpOptions = [
  { value: 'buying',    label: 'I\'m buying a home' },
  { value: 'selling',   label: 'I\'m selling my home' },
  { value: 'investing', label: 'I\'m investing in real estate' },
  { value: 'both',      label: 'I\'m buying and selling' },
  { value: 'other',     label: 'Something else' },
]

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-background">

      {/* ── Hero ── */}
      <section className="bg-navy py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-blue text-sm font-semibold uppercase tracking-widest mb-4">Book Your Strategy Call</p>
          <h1 className="text-4xl sm:text-6xl font-extrabold text-white mb-6 uppercase tracking-tight">
            Ready to Take the Next Step?
          </h1>
          <p className="text-white/70 text-lg max-w-2xl mx-auto leading-relaxed">
            Please provide these details so I can be prepared for our call. Whether you're buying, selling, or just exploring — the first conversation is always on me.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid lg:grid-cols-3 gap-10">

          {/* ── Contact form ── */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl p-8 shadow-card">
              <h2 className="text-2xl font-bold text-navy mb-2">Send James a Message</h2>
              <p className="text-gray-500 text-sm mb-6">
                Fill out the form below and James will respond within 24 hours — usually much faster.
              </p>

              {/* What can I help with? */}
              <div className="mb-6">
                <p className="text-sm font-semibold text-gray-700 mb-3">What can I help with?</p>
                <div className="flex flex-wrap gap-2">
                  {helpOptions.map(({ label }) => (
                    <span
                      key={label}
                      className="px-3 py-1.5 bg-gray-100 hover:bg-light-blue text-gray-700 rounded-full text-sm cursor-default transition-colors"
                    >
                      {label}
                    </span>
                  ))}
                </div>
                <p className="text-xs text-gray-400 mt-2">
                  (Select all that apply — or just tell us in the message below)
                </p>
              </div>

              <ContactForm source="contact" />
            </div>
          </div>

          {/* ── Contact info sidebar ── */}
          <div className="space-y-5">

            {/* James's card */}
            <div className="bg-navy rounded-xl p-6 text-center">
              <Image
                src="https://evanspremierrealty.com/wp-content/uploads/2025/12/Headshot-with-Signature.png"
                alt="James Evans — REALTOR®"
                width={80} height={96}
                className="rounded-full mx-auto mb-3 object-cover object-top border-2 border-light-blue"
              />
              <p className="text-white font-bold">James Evans</p>
              <p className="text-light-blue text-sm">REALTOR® · lpt Realty</p>
              <p className="text-white/40 text-xs mt-0.5">License #829730</p>
            </div>

            {/* Contact methods */}
            <div className="bg-white rounded-xl p-5 shadow-card space-y-4">
              <a href="tel:+12105007980"
                className="flex items-center gap-3 group">
                <div className="w-10 h-10 bg-navy rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-[#1B6EC2] transition-colors">
                  <Phone className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-xs text-gray-400 font-medium">Call or Text</p>
                  <p className="font-semibold text-navy text-sm group-hover:text-blue transition-colors">210-500-7980</p>
                </div>
              </a>

              <a href="mailto:james@evanspremierrealty.com"
                className="flex items-center gap-3 group">
                <div className="w-10 h-10 bg-navy rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-[#1B6EC2] transition-colors">
                  <Mail className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-xs text-gray-400 font-medium">Email</p>
                  <p className="font-semibold text-navy text-sm group-hover:text-blue transition-colors break-all">
                    james@evanspremierrealty.com
                  </p>
                </div>
              </a>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5 text-gray-500" />
                </div>
                <div>
                  <p className="text-xs text-gray-400 font-medium">Service Area</p>
                  <p className="text-sm text-gray-700">San Antonio Metro & Hill Country</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Clock className="w-5 h-5 text-gray-500" />
                </div>
                <div>
                  <p className="text-xs text-gray-400 font-medium">Availability</p>
                  <p className="text-sm text-gray-700">7 days a week · Flexible hours</p>
                </div>
              </div>
            </div>

            {/* Book a call */}
            <div className="bg-blue rounded-xl p-6 shadow-lg shadow-blue/20">
              <Calendar className="w-6 h-6 text-white mb-4" />
              <h3 className="font-bold text-white text-lg mb-2">Book a Strategy Call</h3>
              <p className="text-white/80 text-sm leading-relaxed mb-6">
                30 minutes with James to talk through your goals, timeline, and what the market looks like right now.
              </p>
              <a
                href="tel:+12105007980"
                className="block text-center bg-navy hover:bg-navy/80 text-white font-bold text-sm py-3 rounded-xl transition-all"
              >
                Call 210-500-7980
              </a>
            </div>

            {/* Broker info */}
            <div className="bg-white rounded-xl p-4 shadow-card">
              <p className="text-xs text-gray-500 font-medium mb-1">Brokerage</p>
              <p className="text-sm font-semibold text-navy">lpt Realty</p>
              <p className="text-xs text-gray-400 mt-1">13315 Wallisville Road<br />Houston, TX 77049</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
