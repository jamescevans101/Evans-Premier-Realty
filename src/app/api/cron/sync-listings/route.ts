import { NextRequest, NextResponse } from 'next/server'
import { fetchAllListings } from '@/lib/simplyrets'
import { upsertListings } from '@/lib/supabase'
import { redis, CacheKeys } from '@/lib/redis'
import type { SimplyRETSListing } from '@/types/listings'

// Vercel cron calls this every 15 minutes — see vercel.json
// Protected by CRON_SECRET header

export async function GET(req: NextRequest) {
  // Verify cron secret (Vercel sets this automatically with vercel.json cron config
  // but we also check manually for belt-and-suspenders security)
  const authHeader = req.headers.get('authorization')
  const secret = process.env.CRON_SECRET
  if (secret && authHeader !== `Bearer ${secret}`) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const startedAt = Date.now()
  let fetched = 0
  let upserted = 0
  let errors: string[] = []

  try {
    console.log('[sync-listings] Starting sync…')

    // Fetch all active listings from SimplyRETS in pages of 500
    const allListings: SimplyRETSListing[] = await fetchAllListings()
    fetched = allListings.length
    console.log(`[sync-listings] Fetched ${fetched} listings from SimplyRETS`)

    if (allListings.length === 0) {
      return NextResponse.json({
        success: true,
        fetched: 0,
        upserted: 0,
        duration_ms: Date.now() - startedAt,
        message: 'No listings returned — check SimplyRETS credentials',
      })
    }

    // Upsert in batches of 200 to stay within Supabase row limits
    const BATCH = 200
    for (let i = 0; i < allListings.length; i += BATCH) {
      const batch = allListings.slice(i, i + BATCH)
      try {
        await upsertListings(batch)
        upserted += batch.length
      } catch (batchErr) {
        const msg = batchErr instanceof Error ? batchErr.message : String(batchErr)
        errors.push(`Batch ${Math.floor(i / BATCH) + 1}: ${msg}`)
        console.error(`[sync-listings] Batch ${Math.floor(i / BATCH) + 1} error:`, batchErr)
      }
    }

    // Invalidate search / neighborhood caches so stale results are dropped
    if (redis) {
      const keys: string[] = []
      // We can't easily scan all search cache keys, so just record the sync time
      // ISR revalidation (revalidate: 60) will handle the page-level freshness
      await redis.set(CacheKeys.syncStatus(), {
        lastSync: new Date().toISOString(),
        fetched,
        upserted,
        errors,
        duration_ms: Date.now() - startedAt,
      }, { ex: 3600 })
    }

    const duration_ms = Date.now() - startedAt
    console.log(`[sync-listings] Done in ${duration_ms}ms — ${upserted}/${fetched} upserted, ${errors.length} errors`)

    return NextResponse.json({
      success:     errors.length === 0,
      fetched,
      upserted,
      errors,
      duration_ms,
    })
  } catch (err) {
    console.error('[sync-listings] Fatal error:', err)
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Unknown error', fetched, upserted },
      { status: 500 },
    )
  }
}
