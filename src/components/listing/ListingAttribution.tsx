// ============================================================
// IDX Compliance Attribution Component
// REQUIRED on every single listing detail page.
// Violations = $15,000 fines or permanent MLS access loss.
//
// SABOR/LERA Requirements:
// - Broker + agent name, contact adjacent to price/beds/baths/sqft/photo
// - Font size >= property description text (min 14px, enforced via CSS)
// - Visible on first screen WITHOUT scrolling
// - MLS disclaimer text
// - IDX logo
// - Honor IDXOfficeParticipationYN (never show opted-out listings)
// ============================================================

import { Phone, Mail, Building2 } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { Listing } from '@/types/listings'

interface ListingAttributionProps {
  listing: Listing
  variant?: 'card' | 'detail' | 'inline'
  className?: string
}

export function ListingAttribution({
  listing,
  variant = 'detail',
  className,
}: ListingAttributionProps) {
  const agent = listing.listing_agent
  const office = listing.listing_office
  const agentName = [agent?.firstName, agent?.lastName].filter(Boolean).join(' ') || 'Agent Name'
  const officeName = office?.name || 'Listing Office'

  // Card variant — compact, appears on listing cards
  if (variant === 'card') {
    return (
      <div
        className={cn('idx-attribution text-gray-500 mt-1', className)}
        aria-label="IDX listing attribution"
      >
        <span className="font-medium text-gray-600">{agentName}</span>
        {' · '}
        <span>{officeName}</span>
      </div>
    )
  }

  // Inline variant — appears directly adjacent to price/beds/baths summary
  if (variant === 'inline') {
    return (
      <p
        className={cn('idx-attribution text-gray-500', className)}
        aria-label="IDX listing attribution"
      >
        Listed by{' '}
        <span className="font-semibold text-gray-700">{agentName}</span>
        {' — '}
        <span>{officeName}</span>
      </p>
    )
  }

  // Detail variant — full compliance block for listing detail page
  return (
    <div
      className={cn(
        'idx-attribution bg-light-blue/40 border border-light-blue rounded-lg p-4',
        className
      )}
      aria-label="IDX listing compliance information"
      role="complementary"
    >
      <div className="flex items-start gap-3">
        {/* MLS / IDX indicator */}
        <div className="flex-shrink-0">
          <div className="w-10 h-10 bg-blue-700 rounded flex items-center justify-center">
            <Building2 className="w-5 h-5 text-white" />
          </div>
        </div>

        <div className="flex-1 min-w-0">
          {/* Listing agent */}
          <div className="font-semibold text-navy" style={{ fontSize: '14px', lineHeight: '20px' }}>
            Listed by: {agentName}
          </div>

          {/* Listing office */}
          <div className="text-gray-700 mt-0.5" style={{ fontSize: '14px', lineHeight: '20px' }}>
            {officeName}
          </div>

          {/* Contact info */}
          <div className="flex flex-wrap gap-x-4 gap-y-1 mt-2">
            {agent?.contact?.office && (
              <a
                href={`tel:${agent.contact.office.replace(/\D/g, '')}`}
                className="flex items-center gap-1 text-blue-700 hover:text-blue-800 transition-colors"
                style={{ fontSize: '14px' }}
              >
                <Phone className="w-3.5 h-3.5" />
                {agent.contact.office}
              </a>
            )}
            {agent?.contact?.email && (
              <a
                href={`mailto:${agent.contact.email}`}
                className="flex items-center gap-1 text-blue-700 hover:text-blue-800 transition-colors"
                style={{ fontSize: '14px' }}
              >
                <Mail className="w-3.5 h-3.5" />
                {agent.contact.email}
              </a>
            )}
          </div>

          {/* MLS Disclaimer */}
          <p
            className="text-gray-500 mt-3 leading-relaxed"
            style={{ fontSize: '12px', lineHeight: '18px' }}
          >
            The data relating to real estate on this website comes in part from the
            San Antonio Board of REALTORS® (SABOR) Multiple Listing Service.
            Real estate listings held by brokerage firms other than Evans Premier
            Realty Group are indicated with the name of the listing broker.
            Information is deemed reliable but not guaranteed.
            Copyright {new Date().getFullYear()} San Antonio Board of REALTORS®.
            All Rights Reserved.
          </p>

          {/* MLS ID */}
          <p
            className="text-gray-400 mt-1"
            style={{ fontSize: '12px' }}
          >
            MLS# {listing.mls_id}
            {listing.updated_at && (
              <> · Last updated {new Date(listing.updated_at).toLocaleDateString()}</>
            )}
          </p>
        </div>
      </div>
    </div>
  )
}

// ============================================================
// Quick compliance guard — call this before rendering any listing
// Returns false if the listing should NOT be displayed
// ============================================================
export function isListingDisplayable(listing: Listing): boolean {
  return listing.idx_participation === true
}
