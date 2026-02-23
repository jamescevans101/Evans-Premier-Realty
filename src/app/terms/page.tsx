import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Terms of Use | Evans Premier Realty Group',
  description: 'Terms of Use for evanspremierrealty.com — Evans Premier Realty Group.',
  alternates: { canonical: 'https://evanspremierrealty.com/terms' },
  robots: { index: false },
}

export default function TermsPage() {
  const lastUpdated = 'January 1, 2025'

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="text-3xl font-bold text-navy mb-2">Terms of Use</h1>
        <p className="text-gray-500 text-sm mb-10">Last updated: {lastUpdated}</p>

        <div className="prose prose-gray max-w-none space-y-8">

          <section>
            <h2 className="text-xl font-bold text-navy mb-3">1. Acceptance of Terms</h2>
            <p className="text-gray-600 leading-relaxed">
              By accessing or using evanspremierrealty.com (the "Site"), you agree to be bound by these Terms of Use. If you do not agree to these terms, please do not use the Site. These Terms apply to all visitors, users, and anyone who accesses or uses the Site.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-navy mb-3">2. Real Estate Services Disclaimer</h2>
            <p className="text-gray-600 leading-relaxed">
              The information on this Site is provided for general informational purposes only. Nothing on this Site constitutes legal, financial, or professional real estate advice. Property values, market conditions, and listing information change frequently and may be out of date by the time you read them. Always consult a licensed real estate professional before making real estate decisions.
            </p>
            <p className="text-gray-600 leading-relaxed mt-3">
              James Evans is a licensed Texas real estate agent (License #829730) affiliated with lpt Realty. All real estate activities are conducted in accordance with Texas Real Estate Commission (TREC) regulations.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-navy mb-3">3. IDX / MLS Listing Data</h2>
            <p className="text-gray-600 leading-relaxed">
              Property listings displayed on this Site are sourced from the San Antonio Board of REALTORS® (SABOR) Multiple Listing Service (MLS) via Internet Data Exchange (IDX). This information is provided exclusively for consumers' personal, non-commercial use.
            </p>
            <p className="text-gray-600 leading-relaxed mt-3">
              You may not reproduce, retransmit, disseminate, sell, publish, broadcast, or circulate the listing information on this Site without the prior written consent of SABOR or the applicable listing broker. Listing data is deemed reliable but is not guaranteed accurate. Buyers should conduct their own due diligence.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-navy mb-3">4. Calculator Tools</h2>
            <p className="text-gray-600 leading-relaxed">
              The mortgage, affordability, and rent-vs.-buy calculators on this Site are provided for illustrative purposes only. Results are estimates based on the inputs you provide and certain assumed variables. They do not constitute a loan commitment or financial advice. Contact a licensed lender for actual loan qualification and rate information.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-navy mb-3">5. Intellectual Property</h2>
            <p className="text-gray-600 leading-relaxed">
              All content on this Site — including text, graphics, logos, images, and software — is the property of Evans Premier Realty Group or its content suppliers and is protected by applicable intellectual property laws. You may not reproduce, modify, distribute, or create derivative works from any content on this Site without prior written permission.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-navy mb-3">6. User Conduct</h2>
            <p className="text-gray-600 leading-relaxed mb-3">You agree not to use the Site to:</p>
            <ul className="list-disc pl-6 space-y-2 text-gray-600 text-sm leading-relaxed">
              <li>Violate any applicable law or regulation</li>
              <li>Transmit spam, unsolicited commercial communications, or malware</li>
              <li>Scrape, harvest, or collect listing data or user information without authorization</li>
              <li>Impersonate any person or entity</li>
              <li>Interfere with or disrupt the Site or its servers</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-navy mb-3">7. Third-Party Links</h2>
            <p className="text-gray-600 leading-relaxed">
              This Site may contain links to third-party websites. These links are provided for your convenience only. We have no control over the content of those sites and accept no responsibility for them or for any loss or damage that may arise from your use of them.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-navy mb-3">8. Limitation of Liability</h2>
            <p className="text-gray-600 leading-relaxed">
              To the maximum extent permitted by law, Evans Premier Realty Group, James Evans, and lpt Realty shall not be liable for any direct, indirect, incidental, special, consequential, or punitive damages arising from your use of or inability to use this Site or any information contained herein, even if advised of the possibility of such damages.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-navy mb-3">9. Indemnification</h2>
            <p className="text-gray-600 leading-relaxed">
              You agree to indemnify and hold harmless Evans Premier Realty Group, its affiliates, and their respective officers, directors, employees, and agents from any claims, liabilities, damages, losses, or expenses (including reasonable attorneys' fees) arising from your use of the Site or violation of these Terms.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-navy mb-3">10. Governing Law</h2>
            <p className="text-gray-600 leading-relaxed">
              These Terms shall be governed by and construed in accordance with the laws of the State of Texas, without regard to its conflict of law provisions. Any legal action arising from these Terms shall be brought exclusively in the courts of Bexar County, Texas.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-navy mb-3">11. Changes to Terms</h2>
            <p className="text-gray-600 leading-relaxed">
              We reserve the right to modify these Terms at any time. Changes will be effective immediately upon posting to the Site. Your continued use of the Site after any changes constitutes acceptance of the revised Terms.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-navy mb-3">12. Contact</h2>
            <div className="bg-gray-50 rounded-lg p-4 text-sm text-gray-700 space-y-1">
              <p><strong>James Evans — Evans Premier Realty Group</strong></p>
              <p>lpt Realty | License #829730</p>
              <p>Email: <a href="mailto:james@evanspremierrealty.com" className="text-blue hover:underline">james@evanspremierrealty.com</a></p>
              <p>Phone: <a href="tel:+12105007980" className="text-blue hover:underline">210-500-7980</a></p>
              <p>Broker: 13315 Wallisville Road, Houston TX 77049</p>
            </div>
          </section>

        </div>
      </div>
    </div>
  )
}
