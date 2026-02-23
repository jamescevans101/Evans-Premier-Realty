// ============================================================
// Upstash Redis — Caching Layer
// Used to cache SimplyRETS API responses and computed stats
// TTL strategy:
//   - Individual listings: 60s (ISR matches this)
//   - Search results: 30s
//   - Neighborhood stats: 3600s (1hr)
//   - All listings sync: 15min (matches cron)
// ============================================================

import { Redis } from '@upstash/redis'

let redis: Redis | null = null

function getRedis(): Redis {
  if (!redis) {
    redis = new Redis({
      url: process.env.UPSTASH_REDIS_REST_URL!,
      token: process.env.UPSTASH_REDIS_REST_TOKEN!,
    })
  }
  return redis
}

// ============================================================
// Generic get/set with TTL
// ============================================================
export async function cacheGet<T>(key: string): Promise<T | null> {
  try {
    const r = getRedis()
    return await r.get<T>(key)
  } catch (err) {
    console.error('[Redis] cacheGet error:', err)
    return null
  }
}

export async function cacheSet<T>(
  key: string,
  value: T,
  ttlSeconds: number
): Promise<void> {
  try {
    const r = getRedis()
    await r.set(key, value, { ex: ttlSeconds })
  } catch (err) {
    console.error('[Redis] cacheSet error:', err)
  }
}

export async function cacheDelete(key: string): Promise<void> {
  try {
    const r = getRedis()
    await r.del(key)
  } catch (err) {
    console.error('[Redis] cacheDelete error:', err)
  }
}

// ============================================================
// Cache key builders (centralised to avoid typos)
// ============================================================
export const CacheKeys = {
  listing: (mlsId: string) => `listing:${mlsId}`,
  searchResults: (filterHash: string) => `search:${filterHash}`,
  neighborhoodListings: (slug: string) => `neighborhood:listings:${slug}`,
  neighborhoodStats: (slug: string) => `neighborhood:stats:${slug}`,
  allListingsCount: () => `listings:count`,
  syncStatus: () => `sync:status`,
}

// Simple hash for filter objects
export function hashFilters(filters: object): string {
  const f = filters as Record<string, unknown>
  const sorted = Object.keys(f)
    .sort()
    .reduce<Record<string, unknown>>((acc, key) => {
      if (f[key] !== undefined && f[key] !== null) {
        acc[key] = f[key]
      }
      return acc
    }, {})
  return Buffer.from(JSON.stringify(sorted)).toString('base64').slice(0, 32)
}

// ============================================================
// Typed helpers for common operations
// ============================================================
export async function getCachedListing<T>(mlsId: string): Promise<T | null> {
  return cacheGet<T>(CacheKeys.listing(mlsId))
}

export async function setCachedListing<T>(mlsId: string, data: T): Promise<void> {
  return cacheSet(CacheKeys.listing(mlsId), data, 60) // 60s
}

export async function getCachedNeighborhoodStats<T>(slug: string): Promise<T | null> {
  return cacheGet<T>(CacheKeys.neighborhoodStats(slug))
}

export async function setCachedNeighborhoodStats<T>(slug: string, data: T): Promise<void> {
  return cacheSet(CacheKeys.neighborhoodStats(slug), data, 3600) // 1hr
}

export async function getCachedSearch<T>(hashKey: string): Promise<T | null> {
  return cacheGet<T>(`search:${hashKey}`)
}

export async function setCachedSearch<T>(hashKey: string, data: T): Promise<void> {
  return cacheSet(`search:${hashKey}`, data, 30) // 30s
}

// Also export redis instance for direct use in cron job
export { redis }
