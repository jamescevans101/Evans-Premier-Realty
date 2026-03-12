import Link from 'next/link'
import Image from 'next/image'
import { Phone, Mail, Facebook, Instagram, MapPin, Equal } from 'lucide-react'

const FOOTER_LINKS = {
  buyers: [
    { label: 'Start Your Home Search', href: '/search' },
    { label: 'Buyer Resources', href: '/buyer-resources' },
    { label: 'Get Your FREE Buyer\'s Guide', href: '/buyer-guide' },
    { label: 'Featured Areas', href: '/search#areas' },
  ],
  sellers: [
    { label: "Get Your Home's Value", href: '/sell' },
    { label: 'Seller Resources', href: '/seller-resources' },
  ],
  legal: [
    { label: 'Terms Of Service', href: '/terms-of-service' },
    { label: 'Privacy Policy', href: '/privacy-policy' },
    { label: 'Consumer Protection Notice', href: '/consumer-protection-notice' },
    { label: 'Information About Brokerage Services', href: '/information-about-brokerage-services' },
  ],
}

export function Footer() {
  return (
    <footer className="bg-navy text-white">
      {/* Main footer content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">

          {/* Buyers column */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-blue-400 mb-4">
              Buyers
            </h3>
            <ul className="space-y-2.5">
              {FOOTER_LINKS.buyers.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/70 hover:text-white transition-colors duration-150"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Sellers column */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-blue-400 mb-4">
              Sellers
            </h3>
            <ul className="space-y-2.5">
              {FOOTER_LINKS.sellers.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/70 hover:text-white transition-colors duration-150"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal column */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-blue-400 mb-4">
              Legal
            </h3>
            <ul className="space-y-2.5">
              {FOOTER_LINKS.legal.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/70 hover:text-white transition-colors duration-150"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact / Logo block */}
          <div>
            {/* Brand */}
            <div className="mb-6">
              <Link href="/" className="inline-block">
                <Image
                  src="https://evanspremierrealty.com/wp-content/uploads/2023/07/site-logo.svg"
                  alt="Evans Premier Realty Group"
                  width={160}
                  height={40}
                  className="h-8 w-auto mb-2"
                />
              </Link>
              <p className="text-blue-400 text-[10px] font-bold tracking-widest uppercase mt--1">
                Sponsored by lpt Realty
              </p>
            </div>

            {/* Contact info */}
            <ul className="space-y-2.5">
              <li>
                <a
                  href="tel:+12105007980"
                  className="flex items-center gap-2 text-sm text-white/70 hover:text-white transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 flex-shrink-0" />
                  210-500-7980
                </a>
              </li>
              <li>
                <a
                  href="mailto:james@evanspremierrealty.com"
                  className="flex items-center gap-2 text-sm text-white/70 hover:text-white transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 flex-shrink-0" />
                  james@evanspremierrealty.com
                </a>
              </li>
            </ul>

            {/* Social links */}
            <div className="flex gap-3 mt-4">
              <a
                href="https://www.facebook.com/evanspremierrealty"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow Evans Premier Realty on Facebook"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="https://www.instagram.com/evanspremierrealty"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow Evans Premier Realty on Instagram"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar — broker info + compliance */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
            <div className="flex items-start gap-2 text-xs text-white/50 leading-relaxed">
              <MapPin className="w-3.5 h-3.5 flex-shrink-0 mt-0.5" />
              <span>
                Broker Address: 13315 Wallisville Road, Houston, TX 77049 &nbsp;|&nbsp;
                Evans Premier Realty Group is sponsored by lpt Realty.
              </span>
            </div>

            <div className="flex items-center gap-2">
              {/* Equal Housing Opportunity */}
              <div className="flex items-center gap-1 text-white/50">
                <Equal className="w-4 h-4" />
                <span className="text-xs">Equal Housing Opportunity</span>
              </div>
            </div>
          </div>

          {/* IDX Disclaimer */}
          <p className="mt-3 text-xs text-white/40 leading-relaxed">
            The data relating to real estate on this website comes in part from the
            San Antonio Board of REALTORS® (SABOR) Multiple Listing Service. Real
            estate listings held by brokerage firms other than Evans Premier Realty
            Group are indicated by detailed information about them including the name
            of the listing broker. All information deemed reliable but not guaranteed.
            Copyright {new Date().getFullYear()} San Antonio Board of REALTORS®.
            All Rights Reserved. Licensed in the state of Texas.
            James Evans | License #829730 | lpt Realty
          </p>

          <p className="mt-2 text-xs text-white/30">
            © {new Date().getFullYear()} Evans Premier Realty Group. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
