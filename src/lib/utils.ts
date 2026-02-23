import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// Format price as currency string
export function formatPrice(price: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(price)
}

// Format price short (e.g. $1.2M, $450K)
export function formatPriceShort(price: number): string {
  if (price >= 1_000_000) {
    return `$${(price / 1_000_000).toFixed(1)}M`
  }
  if (price >= 1_000) {
    return `$${Math.round(price / 1_000)}K`
  }
  return formatPrice(price)
}

// Format number with commas
export function formatNumber(n: number): string {
  return new Intl.NumberFormat('en-US').format(n)
}

// Format sqft
export function formatSqft(sqft: number | null): string {
  if (!sqft) return '—'
  return `${formatNumber(sqft)} sq ft`
}

// Format beds/baths display
export function formatBedBath(beds: number | null, bathsFull: number | null, bathsHalf?: number | null): string {
  const parts: string[] = []
  if (beds) parts.push(`${beds} bd`)
  if (bathsFull !== null && bathsFull !== undefined) {
    const total = bathsFull + (bathsHalf ? bathsHalf * 0.5 : 0)
    parts.push(`${total} ba`)
  }
  return parts.join(' · ') || '—'
}

// Format address for display
export function formatAddress(address: { full: string; city: string; state: string; zip: string }): string {
  return `${address.full}, ${address.city}, ${address.state} ${address.zip}`
}

// Format address short (just street)
export function formatAddressShort(address: { full: string }): string {
  return address.full
}

// Format date
export function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  })
}

// Days ago
export function daysAgo(dateStr: string): number {
  const ms = Date.now() - new Date(dateStr).getTime()
  return Math.floor(ms / (1000 * 60 * 60 * 24))
}

// Slug → display name
export function slugToName(slug: string): string {
  return slug
    .split('-')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ')
}

// Get listing detail URL
export function getListingUrl(mlsId: string): string {
  return `/listings/${mlsId}`
}

// Get primary photo URL with fallback
export function getPrimaryPhoto(photos: string[]): string {
  return photos?.[0] ?? '/images/placeholder-home.jpg'
}

// Clamp a number between min and max
export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max)
}

// Calculate monthly mortgage payment (P&I only)
export function calcMonthlyPayment(
  principal: number,
  annualRatePercent: number,
  termYears: number
): number {
  const r = annualRatePercent / 100 / 12
  const n = termYears * 12
  if (r === 0) return principal / n
  return (principal * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1)
}

// Wait helper for rate limiting
export const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms))
