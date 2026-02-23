'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Loader2, CheckCircle, AlertCircle } from 'lucide-react'

const schema = z.object({
  name:    z.string().min(2, 'Name is required'),
  email:   z.string().email('Valid email required'),
  phone:   z.string().optional(),
  message: z.string().min(1, 'Message is required'),
})

type FormValues = z.infer<typeof schema>

interface ContactFormProps {
  /** Where the lead came from — passed to CRM */
  source?: string
  /** MLS ID when inquiring about a specific listing */
  listingId?: string
  /** Human-readable property address */
  propertyAddress?: string
  /** Compact mode: used in listing sidebar (smaller inputs + pre-filled message) */
  compact?: boolean
}

export function ContactForm({
  source = 'website',
  listingId,
  propertyAddress,
  compact = false,
}: ContactFormProps) {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [errorMsg, setErrorMsg] = useState('')

  const defaultMessage = propertyAddress
    ? `I'm interested in ${propertyAddress}. Please contact me with more information.`
    : ''

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { message: defaultMessage },
  })

  const onSubmit = async (data: FormValues) => {
    setStatus('loading')
    setErrorMsg('')

    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...data,
          source,
          listingId,
          propertyAddress,
        }),
      })

      if (!res.ok) {
        const body = await res.json().catch(() => ({}))
        throw new Error(body.error ?? 'Something went wrong. Please try again.')
      }

      setStatus('success')
      reset()
    } catch (err) {
      setStatus('error')
      setErrorMsg(err instanceof Error ? err.message : 'Something went wrong.')
    }
  }

  if (status === 'success') {
    return (
      <div className={`flex flex-col items-center justify-center gap-3 text-center ${compact ? 'py-4' : 'py-10'}`}>
        <CheckCircle className="w-10 h-10 text-green-400" />
        <p className={`font-semibold text-white ${compact ? 'text-sm' : 'text-lg'}`}>
          Message received!
        </p>
        <p className={`text-white/70 ${compact ? 'text-xs' : 'text-sm'}`}>
          James will be in touch within 24 hours.
        </p>
        <button
          onClick={() => setStatus('idle')}
          className="mt-1 text-xs text-light-blue hover:underline"
        >
          Send another message
        </button>
      </div>
    )
  }

  const inputCls = compact
    ? 'w-full bg-white/10 border border-white/20 rounded-lg px-3 py-2 text-sm text-white placeholder-white/40 focus:outline-none focus:border-light-blue transition-colors'
    : 'w-full bg-white border border-gray-200 rounded-lg px-4 py-3 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:border-blue focus:ring-1 focus:ring-blue transition-colors'

  const labelCls = compact
    ? 'block text-xs font-medium text-white/70 mb-1'
    : 'block text-sm font-medium text-gray-700 mb-1'

  const errCls = compact
    ? 'text-xs text-red-300 mt-0.5'
    : 'text-xs text-red-500 mt-0.5'

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className={compact ? 'space-y-3' : 'space-y-4'}>

      <div>
        <label className={labelCls}>Name *</label>
        <input
          {...register('name')}
          type="text"
          placeholder="Your full name"
          className={inputCls}
          autoComplete="name"
        />
        {errors.name && <p className={errCls}>{errors.name.message}</p>}
      </div>

      <div>
        <label className={labelCls}>Email *</label>
        <input
          {...register('email')}
          type="email"
          placeholder="you@email.com"
          className={inputCls}
          autoComplete="email"
        />
        {errors.email && <p className={errCls}>{errors.email.message}</p>}
      </div>

      <div>
        <label className={labelCls}>Phone</label>
        <input
          {...register('phone')}
          type="tel"
          placeholder="210-555-0000"
          className={inputCls}
          autoComplete="tel"
        />
      </div>

      <div>
        <label className={labelCls}>Message *</label>
        <textarea
          {...register('message')}
          rows={compact ? 3 : 4}
          placeholder={propertyAddress ? `I'm interested in this property...` : 'How can James help you?'}
          className={`${inputCls} resize-none`}
        />
        {errors.message && <p className={errCls}>{errors.message.message}</p>}
      </div>

      {status === 'error' && (
        <div className={`flex items-center gap-2 rounded-lg px-3 py-2 ${compact ? 'bg-red-500/20 text-red-300' : 'bg-red-50 text-red-600'} text-xs`}>
          <AlertCircle className="w-4 h-4 flex-shrink-0" />
          {errorMsg}
        </div>
      )}

      <button
        type="submit"
        disabled={status === 'loading'}
        className={`w-full flex items-center justify-center gap-2 font-semibold rounded-lg transition-colors disabled:opacity-60 disabled:cursor-not-allowed ${
          compact
            ? 'py-2.5 text-sm bg-[#1B6EC2] hover:bg-blue-500 text-white'
            : 'py-3 text-sm bg-navy hover:bg-[#1B6EC2] text-white'
        }`}
      >
        {status === 'loading' ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            Sending…
          </>
        ) : (
          'Send Message'
        )}
      </button>

      <p className={`text-center ${compact ? 'text-white/40 text-xs' : 'text-gray-400 text-xs'}`}>
        Your info is never sold or shared.
      </p>
    </form>
  )
}
