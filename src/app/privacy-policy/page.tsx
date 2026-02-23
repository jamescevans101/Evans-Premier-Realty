import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Privacy Policy | Evans Premier Realty Group',
  description: 'Privacy Policy for evanspremierrealty.com — Evans Premier Realty Group, operated by James Evans, REALTOR® with lpt Realty.',
  alternates: { canonical: 'https://evanspremierrealty.com/privacy-policy' },
  robots: { index: false },
}

export default function PrivacyPolicyPage() {
  const lastUpdated = 'January 1, 2025'

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="text-3xl font-bold text-navy mb-2">Privacy Policy</h1>
        <p className="text-gray-500 text-sm mb-10">Last updated: {lastUpdated}</p>

        <div className="prose prose-gray max-w-none space-y-8">

          <section>
            <h2 className="text-xl font-bold text-navy mb-3">1. Introduction</h2>
            <p className="text-gray-600 leading-relaxed">
              Evans Premier Realty Group ("we," "us," or "our"), operated by James Evans, REALTOR® with lpt Realty (License #829730), operates the website evanspremierrealty.com (the "Site"). This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our Site or contact us through it.
            </p>
            <p className="text-gray-600 leading-relaxed mt-3">
              By using this Site, you agree to the terms of this Privacy Policy. If you do not agree, please do not use the Site.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-navy mb-3">2. Information We Collect</h2>
            <p className="text-gray-600 leading-relaxed mb-3">We may collect the following types of information:</p>
            <ul className="list-disc pl-6 space-y-2 text-gray-600 text-sm leading-relaxed">
              <li><strong>Contact information</strong> — name, email address, phone number, and any message you provide when submitting a contact form or requesting a consultation.</li>
              <li><strong>Property inquiry data</strong> — addresses, price ranges, and preferences you share when inquiring about listings or requesting a home valuation.</li>
              <li><strong>Usage data</strong> — IP address, browser type, pages visited, time spent on pages, and referring URLs, collected automatically via analytics tools (PostHog).</li>
              <li><strong>Cookies</strong> — small files placed on your device to remember preferences and improve site functionality. You may disable cookies in your browser settings.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-navy mb-3">3. How We Use Your Information</h2>
            <p className="text-gray-600 leading-relaxed mb-3">We use the information we collect to:</p>
            <ul className="list-disc pl-6 space-y-2 text-gray-600 text-sm leading-relaxed">
              <li>Respond to your inquiries and provide real estate services</li>
              <li>Send you property listings, market updates, and information you request</li>
              <li>Improve the Site and understand how visitors use it</li>
              <li>Comply with legal obligations</li>
              <li>Forward your contact information to our CRM system (Lofty) for follow-up purposes</li>
            </ul>
            <p className="text-gray-600 leading-relaxed mt-3">
              We do not sell your personal information to third parties.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-navy mb-3">4. MLS / IDX Listing Data</h2>
            <p className="text-gray-600 leading-relaxed">
              Property listings displayed on this Site are sourced from the San Antonio Board of REALTORS® (SABOR) Multiple Listing Service via IDX data feed. Listing information is provided for consumers' personal, non-commercial use. Redistribution or commercial use of this data is prohibited.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-navy mb-3">5. Third-Party Services</h2>
            <p className="text-gray-600 leading-relaxed mb-3">
              We use the following third-party services that may collect information about you:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-gray-600 text-sm leading-relaxed">
              <li><strong>PostHog</strong> — web analytics</li>
              <li><strong>Lofty CRM</strong> — customer relationship management</li>
              <li><strong>Supabase</strong> — database and authentication services</li>
              <li><strong>Upstash Redis</strong> — caching infrastructure</li>
              <li><strong>Vercel</strong> — hosting and edge network</li>
              <li><strong>Mapbox</strong> — map services</li>
            </ul>
            <p className="text-gray-600 leading-relaxed mt-3">
              Each of these services operates under its own privacy policy and terms of service.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-navy mb-3">6. Data Retention</h2>
            <p className="text-gray-600 leading-relaxed">
              We retain contact form submissions and lead data for as long as necessary to provide real estate services and fulfill legal obligations. You may request deletion of your data at any time by contacting us at james@evanspremierrealty.com.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-navy mb-3">7. Your Rights</h2>
            <p className="text-gray-600 leading-relaxed mb-3">
              Depending on your location, you may have the right to:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-gray-600 text-sm leading-relaxed">
              <li>Access the personal information we hold about you</li>
              <li>Request correction of inaccurate information</li>
              <li>Request deletion of your personal information</li>
              <li>Opt out of marketing communications</li>
            </ul>
            <p className="text-gray-600 leading-relaxed mt-3">
              To exercise any of these rights, contact us at james@evanspremierrealty.com or call 210-500-7980.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-navy mb-3">8. Security</h2>
            <p className="text-gray-600 leading-relaxed">
              We implement reasonable technical and organizational measures to protect your information. However, no internet transmission is 100% secure. We cannot guarantee the absolute security of information transmitted to or from our Site.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-navy mb-3">9. Children's Privacy</h2>
            <p className="text-gray-600 leading-relaxed">
              This Site is not directed at children under 13. We do not knowingly collect personal information from children. If you believe a child has provided us with personal information, please contact us immediately.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-navy mb-3">10. Changes to This Policy</h2>
            <p className="text-gray-600 leading-relaxed">
              We may update this Privacy Policy from time to time. Changes will be posted on this page with an updated "Last updated" date. Continued use of the Site after changes constitutes acceptance of the revised policy.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-navy mb-3">11. Contact</h2>
            <p className="text-gray-600 leading-relaxed">
              If you have questions about this Privacy Policy or our data practices, contact us:
            </p>
            <div className="mt-3 bg-gray-50 rounded-lg p-4 text-sm text-gray-700 space-y-1">
              <p><strong>James Evans</strong></p>
              <p>Evans Premier Realty Group</p>
              <p>lpt Realty | License #829730</p>
              <p>Email: <a href="mailto:james@evanspremierrealty.com" className="text-blue hover:underline">james@evanspremierrealty.com</a></p>
              <p>Phone: <a href="tel:+12105007980" className="text-blue hover:underline">210-500-7980</a></p>
            </div>
          </section>

        </div>
      </div>
    </div>
  )
}
