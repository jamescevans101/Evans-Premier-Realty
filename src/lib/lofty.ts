// ============================================================
// Lofty CRM Webhook Integration
// Fires on: contact form, valuation request, buyer's playbook, property inquiry
// ============================================================

import type { LeadFormData } from '@/types/listings'

const LOFTY_WEBHOOK_URL = process.env.LOFTY_WEBHOOK_URL

interface LoftyPayload {
  first_name: string
  last_name: string
  email: string
  phone?: string
  message?: string
  source: string
  tags?: string[]
  custom_fields?: Record<string, string>
}

export async function sendLeadToLofty(data: LeadFormData): Promise<boolean> {
  if (!LOFTY_WEBHOOK_URL) {
    console.warn('[Lofty] LOFTY_WEBHOOK_URL not set — lead not sent:', data.email)
    // During development, log the lead instead of failing
    console.log('[Lofty] Lead data:', JSON.stringify(data, null, 2))
    return true // Don't break the UX during build
  }

  const payload: LoftyPayload = {
    first_name: data.firstName,
    last_name: data.lastName,
    email: data.email,
    phone: data.phone,
    message: data.message,
    source: `Website - ${data.source}`,
    tags: [data.source, 'website-lead'],
    custom_fields: {},
  }

  if (data.propertyAddress) {
    payload.custom_fields!['property_address'] = data.propertyAddress
  }
  if (data.listingId) {
    payload.custom_fields!['listing_mls_id'] = data.listingId
  }
  if (data.interest) {
    payload.custom_fields!['interest'] = data.interest
    payload.tags!.push(`interest-${data.interest.toLowerCase().replace(/\s+/g, '-')}`)
  }
  if (data.timeline) {
    payload.custom_fields!['timeline'] = data.timeline
    payload.tags!.push(`timeline-${data.timeline.toLowerCase().replace(/\s+/g, '-')}`)
  }

  try {
    const res = await fetch(LOFTY_WEBHOOK_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    })

    if (!res.ok) {
      console.error('[Lofty] Webhook failed:', res.status, await res.text())
      return false
    }

    return true
  } catch (err) {
    console.error('[Lofty] Webhook error:', err)
    return false
  }
}
