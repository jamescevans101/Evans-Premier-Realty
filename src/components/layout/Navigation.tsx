'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { ChevronDown, Menu, X, Phone } from 'lucide-react'
import { cn } from '@/lib/utils'

const NAV_ITEMS = [
  {
    label: 'Buy',
    children: [
      { label: 'Start Your Search', href: '/search' },
      { label: 'Buyer Resources', href: '/buyer-resources' },
      { label: "Buyer's Guide", href: '/buyer-guide' },
    ],
  },
  {
    label: 'Sell',
    children: [
      { label: 'Get Home Value', href: '/sell' },
      { label: 'Seller Resources', href: '/seller-resources' },
      { label: "Seller's Guide", href: '/seller-resources#guide' },
    ],
  },
  {
    label: 'Featured Areas',
    children: [
      { label: 'Alamo Heights', href: '/neighborhoods/alamo-heights' },
      { label: 'Alamo Ranch', href: '/neighborhoods/alamo-ranch' },
      { label: 'Boerne', href: '/neighborhoods/boerne' },
      { label: 'The Dominion', href: '/neighborhoods/the-dominion' },
      { label: 'Helotes', href: '/neighborhoods/helotes' },
      { label: 'Stone Oak', href: '/neighborhoods/stone-oak' },
    ],
  },
  {
    label: 'About',
    children: [
      { label: 'About James', href: '/about' },
      { label: 'Contact', href: '/contact' },
    ],
  },
]

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null)
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null)
  const pathname = usePathname()

  const isHomePage = pathname === '/'

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false)
    setActiveDropdown(null)
  }, [pathname])

  const navBg = isHomePage && !isScrolled
    ? 'bg-transparent'
    : 'bg-navy shadow-nav'

  const navTextColor = isHomePage && !isScrolled
    ? 'text-white'
    : 'text-white'

  return (
    <>
      <header
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
          navBg
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">

            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 flex-shrink-0 group">
              <div className="flex items-center gap-3">
                <Image
                  src="https://evanspremierrealty.com/wp-content/uploads/2023/07/site-logo.svg"
                  alt="Evans Premier Realty Group"
                  width={350}
                  height={80}
                  className={cn(
                    "h-10 lg:h-14 w-auto transition-all",
                    isScrolled ? "brightness-100" : "brightness-100"
                  )}
                  priority
                />
                <div className="h-8 w-px bg-white/20 hidden sm:block" />
                <span className="text-white/60 text-[10px] font-medium tracking-[0.2em] uppercase hidden sm:block leading-none mt-1">
                  lpt Realty
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-1">
              {NAV_ITEMS.map((item) => (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => setActiveDropdown(item.label)}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <button
                    className={cn(
                      'flex items-center gap-1 px-4 py-2 text-[15px] font-bold rounded-md transition-colors duration-150 tracking-wide',
                      navTextColor,
                      'hover:text-light-blue hover:bg-white/10'
                    )}
                  >
                    {item.label}
                    <ChevronDown
                      className={cn(
                        'w-3.5 h-3.5 transition-transform duration-150',
                        activeDropdown === item.label && 'rotate-180'
                      )}
                    />
                  </button>

                  {/* Dropdown */}
                  {activeDropdown === item.label && (
                    <div className="absolute top-full left-0 mt-1 w-52 bg-white rounded-lg shadow-xl border border-gray-100 py-1 z-50">
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-blue/10 hover:text-brand-charcoal transition-colors duration-100"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </nav>

            {/* Desktop CTA */}
            <div className="hidden lg:flex items-center gap-3">
              <a
                href="tel:+12105007980"
                className="flex items-center gap-1.5 text-white/80 hover:text-white text-sm transition-colors"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>210-500-7980</span>
              </a>
              <Link
                href="/sell"
                className="bg-blue hover:bg-blue-600 text-white text-sm font-semibold px-4 py-2 rounded-md transition-colors duration-150"
              >
                Free Home Valuation
              </Link>
            </div>

            {/* Mobile menu toggle */}
            <button
              className="lg:hidden p-2 text-white hover:text-light-blue"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle navigation menu"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div
            className="absolute inset-0 bg-navy/95"
            onClick={() => setMobileOpen(false)}
          />
          <div className="relative z-10 pt-20 pb-6 px-4 h-full overflow-y-auto">
            <nav className="space-y-1">
              {NAV_ITEMS.map((item) => (
                <div key={item.label}>
                  <button
                    className="w-full flex items-center justify-between px-4 py-3 text-white font-medium text-base hover:bg-white/10 rounded-lg transition-colors"
                    onClick={() =>
                      setMobileExpanded(
                        mobileExpanded === item.label ? null : item.label
                      )
                    }
                  >
                    {item.label}
                    <ChevronDown
                      className={cn(
                        'w-4 h-4 transition-transform duration-150',
                        mobileExpanded === item.label && 'rotate-180'
                      )}
                    />
                  </button>

                  {mobileExpanded === item.label && (
                    <div className="ml-4 mt-1 space-y-1">
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className="block px-4 py-2.5 text-light-blue text-sm hover:text-white transition-colors"
                          onClick={() => setMobileOpen(false)}
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </nav>

            <div className="mt-6 px-4 space-y-3">
              <a
                href="tel:+12105007980"
                className="flex items-center justify-center gap-2 w-full py-3 border border-white/30 rounded-lg text-white text-sm"
              >
                <Phone className="w-4 h-4" />
                210-500-7980
              </a>
              <Link
                href="/sell"
                className="block text-center w-full py-3 bg-blue hover:bg-blue-600 text-white font-semibold rounded-lg transition-colors"
                onClick={() => setMobileOpen(false)}
              >
                Free Home Valuation
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Spacer for non-hero pages */}
      {!isHomePage && <div className="h-16 lg:h-20" />}
    </>
  )
}
