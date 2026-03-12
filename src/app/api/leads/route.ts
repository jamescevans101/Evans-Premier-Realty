import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { sendLeadToLofty } from '@/lib/lofty'
import { saveLead } from '@/lib/supabase'

const SOURCE_VALUES = ['contact', 'valuation', 'buyers-playbook', 'property-inquiry', 'saved-search'] as const

const schema = z.object({
  name:            z.string().min(2),
  email:           z.string().email(),
  phone:           z.string().optional(),
  message:         z.string().min(1),
  interest:        z.string().optional(),
  timeline:        z.string().optional(),
  source:          z.enum(SOURCE_VALUES).optional().default('contact'),
  listingId:       z.string().optional(),
  propertyAddress: z.string().optional(),
})

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const data = schema.parse(body)

    // Fire & forget — don't block response on CRM
    const [nameParts] = [data.name.trim().split(/\s+/)]
    const firstName = nameParts[0] ?? ''
    const lastName  = nameParts.slice(1).join(' ') || ''

    const loftyPayload = {
      firstName,
      lastName,
      email:   data.email,
      phone:   data.phone,
      message: data.message,
      source:  data.source,
      interest: data.interest,
      timeline: data.timeline,
      listingId: data.listingId,
      propertyAddress: data.propertyAddress,
    }

    // Parallel: CRM + DB (both non-blocking on failure)
    await Promise.allSettled([
      sendLeadToLofty(loftyPayload),
      saveLead({
        name:             data.name,
        email:            data.email,
        phone:            data.phone,
        message:          data.message,
        source:           data.source,
        listing_mls_id:   data.listingId,
        property_address: data.propertyAddress,
      }),
    ])

    return NextResponse.json({ success: true })
  } catch (err) {
    if (err instanceof z.ZodError) {
      return NextResponse.json({ error: 'Invalid form data', issues: err.errors }, { status: 422 })
    }
    console.error('[/api/leads]', err)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
