'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Loader2, CheckCircle, AlertCircle } from 'lucide-react'

const schema = z.object({
  name:     z.string().min(2, 'Name is required'),
  email:    z.string().email('Valid email required'),
  phone:    z.string().optional(),
  message:  z.string().optional(),
  interest: z.string().min(1, 'Please select an option'),
  timeline: z.string().min(1, 'Please select a timeline'),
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
  const [step, setStep] = useState(1)
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [errorMsg, setErrorMsg] = useState('')

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    trigger,
    formState: { errors },
    reset,
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      interest: '',
      timeline: '',
      message: propertyAddress ? `I'm interested in ${propertyAddress}.` : '',
    },
  })

  // Track values for custom radio buttons
  const currentInterest = watch('interest')
  const currentTimeline = watch('timeline')

  const nextStep = async () => {
    let fieldsToValidate: (keyof FormValues)[] = []
    if (step === 1) fieldsToValidate = ['interest']
    if (step === 2) fieldsToValidate = ['timeline']

    const isValid = await trigger(fieldsToValidate)
    if (isValid) setStep(step + 1)
  }

  const prevStep = () => setStep(step - 1)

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
          message: data.message || `Interest: ${data.interest}, Timeline: ${data.timeline}`,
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
    <form onSubmit={handleSubmit(onSubmit)} noValidate className={compact ? 'space-y-4' : 'space-y-5'}>
      {/* Progress Bar */}
      {!compact && (
        <div className="flex gap-2 mb-6">
          {[1, 2, 3].map((s) => (
            <div
              key={s}
              className={`h-1.5 flex-1 rounded-full transition-colors ${
                s <= step ? 'bg-blue' : 'bg-gray-100'
              }`}
            />
          ))}
        </div>
      )}

      {/* Step 1: Interest */}
      {step === 1 && (
        <div className="space-y-4">
          <div>
            <label className={labelCls}>What Can I Help With? *</label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-2">
              {[
                'I am looking to buy',
                'I am looking to sell',
                'I am looking to buy and sell',
                'Something else',
              ].map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => {
                    setValue('interest', opt)
                    trigger('interest')
                  }}
                  className={`px-4 py-3 rounded-xl border text-sm font-medium transition-all text-left ${
                    currentInterest === opt
                      ? 'bg-blue border-blue text-white shadow-sm'
                      : 'bg-white border-gray-100 text-gray-600 hover:border-gray-300'
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
            {errors.interest && <p className={errCls}>{errors.interest.message}</p>}
          </div>
          <button
            type="button"
            onClick={nextStep}
            className={`w-full py-3 bg-navy hover:bg-blue text-white rounded-xl font-bold transition-all shadow-lg shadow-navy/10 mt-4`}
          >
            Continue
          </button>
        </div>
      )}

      {/* Step 2: Timeline */}
      {step === 2 && (
        <div className="space-y-4">
          <div>
            <label className={labelCls}>What's Your Timeline? *</label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-2">
              {[
                '1-3 Months',
                '4-6 Months',
                '6-12 Months',
                'Just Researching',
              ].map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => {
                    setValue('timeline', opt)
                    trigger('timeline')
                  }}
                  className={`px-4 py-3 rounded-xl border text-sm font-medium transition-all text-left ${
                    currentTimeline === opt
                      ? 'bg-blue border-blue text-white shadow-sm'
                      : 'bg-white border-gray-100 text-gray-600 hover:border-gray-300'
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
            {errors.timeline && <p className={errCls}>{errors.timeline.message}</p>}
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={prevStep}
              className="px-4 py-3 border border-gray-200 text-gray-500 rounded-xl font-medium"
            >
              Back
            </button>
            <button
              type="button"
              onClick={nextStep}
              className="flex-1 py-3 bg-navy hover:bg-blue text-white rounded-xl font-bold transition-all shadow-lg shadow-navy/10"
            >
              Almost There
            </button>
          </div>
        </div>
      )}

      {/* Step 3: Contact Info */}
      {step === 3 && (
        <div className="space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className={labelCls}>Name *</label>
              <input
                {...register('name')}
                type="text"
                placeholder="First & Last Name"
                className={inputCls}
                autoComplete="name"
              />
              {errors.name && <p className={errCls}>{errors.name.message}</p>}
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

          {!compact && (
            <div>
              <label className={labelCls}>Message (Optional)</label>
              <textarea
                {...register('message')}
                rows={3}
                placeholder="Anything else you'd like James to know?"
                className={`${inputCls} resize-none`}
              />
            </div>
          )}

          {status === 'error' && (
            <div className={`flex items-center gap-2 rounded-lg px-3 py-2 bg-red-50 text-red-600 text-xs`}>
              <AlertCircle className="w-4 h-4 flex-shrink-0" />
              {errorMsg}
            </div>
          )}

          <div className="flex gap-2 pt-2">
            <button
              type="button"
              onClick={prevStep}
              disabled={status === 'loading'}
              className="px-4 py-3 border border-gray-200 text-gray-500 rounded-xl font-medium disabled:opacity-50"
            >
              Back
            </button>
            <button
              type="submit"
              disabled={status === 'loading'}
              className="flex-1 flex items-center justify-center gap-2 py-3 bg-blue hover:bg-blue-600 text-white rounded-xl font-bold transition-all shadow-lg shadow-blue/20"
            >
              {status === 'loading' ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Sending...
                </>
              ) : (
                'Submit'
              )}
            </button>
          </div>
        </div>
      )}

      <p className="text-center text-[10px] text-gray-400 mt-4 leading-relaxed">
        By submitting this form, you agree to being contacted by Evans Premier Realty via text, call, or email. Your info is never sold or shared.
      </p>
    </form>
  )
}
