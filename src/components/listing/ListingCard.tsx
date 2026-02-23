import Link from 'next/link'
import Image from 'next/image'
import { Bed, Bath, Square, MapPin } from 'lucide-react'
import { cn, formatPrice, formatNumber, getPrimaryPhoto, getListingUrl } from '@/lib/utils'
import { ListingAttribution } from './ListingAttribution'
import type { Listing } from '@/types/listings'

interface ListingCardProps {
  listing: Listing
  priority?: boolean       // true for above-the-fold cards (LCP optimization)
  className?: string
  variant?: 'grid' | 'horizontal'
}

export function ListingCard({
  listing,
  priority = false,
  className,
  variant = 'grid',
}: ListingCardProps) {
  const photo = getPrimaryPhoto(listing.photos)
  const url = getListingUrl(listing.mls_id)
  const status = listing.status

  const statusColors: Record<string, string> = {
    Active: 'bg-green-600',
    Pending: 'bg-yellow-600',
    Closed: 'bg-gray-500',
  }

  if (variant === 'horizontal') {
    return (
      <Link
        href={url}
        className={cn(
          'listing-card group flex gap-4 bg-white rounded-xl overflow-hidden border border-gray-100 shadow-card hover:shadow-card-hover',
          className
        )}
      >
        <div className="relative w-40 sm:w-48 flex-shrink-0">
          <Image
            src={photo}
            alt={`${listing.address.full} — ${listing.address.city}, TX`}
            fill
            className="object-cover"
            sizes="(max-width: 640px) 160px, 192px"
          />
        </div>
        <div className="flex-1 p-4 min-w-0">
          <div className="text-xl font-bold text-navy">{formatPrice(listing.list_price)}</div>
          <div className="flex flex-wrap gap-x-3 gap-y-1 mt-1 text-sm text-gray-600">
            {listing.bedrooms && (
              <span className="flex items-center gap-1">
                <Bed className="w-3.5 h-3.5" />{listing.bedrooms} bd
              </span>
            )}
            {listing.bathrooms_full !== null && (
              <span className="flex items-center gap-1">
                <Bath className="w-3.5 h-3.5" />
                {listing.bathrooms_full + (listing.bathrooms_half ? 0.5 : 0)} ba
              </span>
            )}
            {listing.sqft && (
              <span className="flex items-center gap-1">
                <Square className="w-3.5 h-3.5" />{formatNumber(listing.sqft)} sqft
              </span>
            )}
          </div>
          <p className="text-sm text-gray-500 mt-1 truncate flex items-center gap-1">
            <MapPin className="w-3 h-3 flex-shrink-0" />
            {listing.address.full}, {listing.address.city}
          </p>
          <ListingAttribution listing={listing} variant="card" className="mt-2" />
        </div>
      </Link>
    )
  }

  return (
    <Link
      href={url}
      className={cn(
        'listing-card group flex flex-col bg-white rounded-xl overflow-hidden border border-gray-100 shadow-card hover:shadow-card-hover',
        className
      )}
    >
      {/* Photo */}
      <div className="relative aspect-[4/3] overflow-hidden bg-gray-100">
        <Image
          src={photo}
          alt={`${listing.address.full} — ${listing.address.city}, TX`}
          fill
          priority={priority}
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />

        {/* Status badge */}
        <div className="absolute top-3 left-3">
          <span
            className={cn(
              'text-xs font-semibold text-white px-2.5 py-1 rounded-full',
              statusColors[status] ?? 'bg-gray-500'
            )}
          >
            {status}
          </span>
        </div>

        {/* Price overlay */}
        <div className="absolute bottom-0 left-0 right-0 bg-card-gradient px-4 py-3">
          <div className="text-white font-bold text-xl leading-none">
            {formatPrice(listing.list_price)}
          </div>
        </div>
      </div>

      {/* Card content */}
      <div className="p-4 flex flex-col flex-1">
        {/* Beds / Baths / SqFt — IDX requires these adjacent to attribution */}
        <div className="flex flex-wrap gap-x-3 gap-y-1 text-sm text-gray-600">
          {listing.bedrooms && (
            <span className="flex items-center gap-1.5">
              <Bed className="w-3.5 h-3.5 text-blue-700" />
              <span className="font-medium text-gray-800">{listing.bedrooms}</span> bd
            </span>
          )}
          {listing.bathrooms_full !== null && (
            <span className="flex items-center gap-1.5">
              <Bath className="w-3.5 h-3.5 text-blue-700" />
              <span className="font-medium text-gray-800">
                {listing.bathrooms_full + (listing.bathrooms_half ? 0.5 : 0)}
              </span>{' '}
              ba
            </span>
          )}
          {listing.sqft && (
            <span className="flex items-center gap-1.5">
              <Square className="w-3.5 h-3.5 text-blue-700" />
              <span className="font-medium text-gray-800">{formatNumber(listing.sqft)}</span> sqft
            </span>
          )}
        </div>

        {/* Address */}
        <p className="mt-2 text-sm font-medium text-gray-800 line-clamp-1">
          {listing.address.full}
        </p>
        <p className="text-xs text-gray-500 flex items-center gap-1">
          <MapPin className="w-3 h-3" />
          {listing.address.city}, {listing.address.state} {listing.address.zip}
        </p>

        {/* IDX Attribution — required directly adjacent to above data */}
        <div className="mt-auto pt-3 border-t border-gray-100">
          <ListingAttribution listing={listing} variant="card" />
        </div>
      </div>
    </Link>
  )
}
