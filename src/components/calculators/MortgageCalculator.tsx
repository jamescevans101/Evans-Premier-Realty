'use client'

import { useState, useMemo } from 'react'
import { DollarSign, Percent, Calendar } from 'lucide-react'

interface MortgageResult {
  monthlyPI: number
  monthlyPMI: number
  monthlyTax: number
  monthlyInsurance: number
  totalMonthly: number
  totalInterest: number
  totalCost: number
}

function calcMortgage(
  homePrice: number,
  downPct: number,
  rate: number,
  termYears: number,
  annualTax: number,
  annualInsurance: number,
): MortgageResult {
  const downAmount = homePrice * (downPct / 100)
  const loanAmount = homePrice - downAmount
  const monthlyRate = rate / 100 / 12
  const n = termYears * 12

  const monthlyPI = monthlyRate === 0
    ? loanAmount / n
    : loanAmount * (monthlyRate * Math.pow(1 + monthlyRate, n)) / (Math.pow(1 + monthlyRate, n) - 1)

  const monthlyPMI = downPct < 20 ? (loanAmount * 0.008) / 12 : 0
  const monthlyTax = annualTax / 12
  const monthlyInsurance = annualInsurance / 12
  const totalMonthly = monthlyPI + monthlyPMI + monthlyTax + monthlyInsurance

  return {
    monthlyPI,
    monthlyPMI,
    monthlyTax,
    monthlyInsurance,
    totalMonthly,
    totalInterest: monthlyPI * n - loanAmount,
    totalCost: monthlyPI * n + downAmount,
  }
}

const fmt = (n: number) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(n)

export function MortgageCalculator() {
  const [homePrice, setHomePrice]         = useState(350000)
  const [downPct, setDownPct]             = useState(10)
  const [rate, setRate]                   = useState(7.0)
  const [termYears, setTermYears]         = useState(30)
  const [annualTax, setAnnualTax]         = useState(7000)
  const [annualInsurance, setAnnualIns]   = useState(2400)

  const result = useMemo(
    () => calcMortgage(homePrice, downPct, rate, termYears, annualTax, annualInsurance),
    [homePrice, downPct, rate, termYears, annualTax, annualInsurance],
  )

  const downAmount = homePrice * (downPct / 100)

  const inputCls  = 'w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue focus:ring-1 focus:ring-blue'
  const labelCls  = 'block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1'

  const breakdown = [
    { label: 'Principal & Interest', value: result.monthlyPI,        color: 'bg-navy' },
    { label: 'Property Tax',         value: result.monthlyTax,       color: 'bg-blue' },
    { label: 'Homeowner\'s Insurance',value: result.monthlyInsurance, color: 'bg-blue/60' },
    ...(result.monthlyPMI > 0
      ? [{ label: 'PMI (< 20% down)', value: result.monthlyPMI, color: 'bg-gray-400' }]
      : []),
  ]

  return (
    <div className="bg-white rounded-xl shadow-card overflow-hidden">
      <div className="bg-navy px-6 py-4">
        <h3 className="text-white font-bold text-lg">Mortgage Calculator</h3>
        <p className="text-white/60 text-sm">Estimate your full monthly payment</p>
      </div>

      <div className="p-6 grid sm:grid-cols-2 gap-6">
        {/* Inputs */}
        <div className="space-y-4">
          <div>
            <label className={labelCls}>Home Price</label>
            <div className="relative">
              <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="number"
                value={homePrice}
                onChange={e => setHomePrice(Number(e.target.value))}
                className={`${inputCls} pl-8`}
                min={50000} max={5000000} step={5000}
              />
            </div>
          </div>

          <div>
            <label className={labelCls}>Down Payment — {downPct}% ({fmt(downAmount)})</label>
            <input type="range" min={3} max={50} step={1}
              value={downPct} onChange={e => setDownPct(Number(e.target.value))}
              className="w-full accent-navy" />
            <div className="flex justify-between text-xs text-gray-400 mt-0.5">
              <span>3%</span><span>50%</span>
            </div>
            {downPct < 20 && (
              <p className="text-xs text-amber-600 mt-1">
                PMI applies for down payments under 20%
              </p>
            )}
          </div>

          <div>
            <label className={labelCls}>Interest Rate</label>
            <div className="relative">
              <Percent className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="number"
                value={rate}
                onChange={e => setRate(Number(e.target.value))}
                className={`${inputCls} pl-8`}
                min={2} max={15} step={0.05}
              />
            </div>
          </div>

          <div>
            <label className={labelCls}>Loan Term</label>
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <select
                value={termYears}
                onChange={e => setTermYears(Number(e.target.value))}
                className={`${inputCls} pl-8`}
              >
                <option value={30}>30-year fixed</option>
                <option value={20}>20-year fixed</option>
                <option value={15}>15-year fixed</option>
                <option value={10}>10-year fixed</option>
              </select>
            </div>
          </div>

          <div>
            <label className={labelCls}>Annual Property Tax</label>
            <div className="relative">
              <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="number"
                value={annualTax}
                onChange={e => setAnnualTax(Number(e.target.value))}
                className={`${inputCls} pl-8`}
                min={0} max={50000} step={100}
              />
            </div>
          </div>

          <div>
            <label className={labelCls}>Annual Home Insurance</label>
            <div className="relative">
              <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="number"
                value={annualInsurance}
                onChange={e => setAnnualIns(Number(e.target.value))}
                className={`${inputCls} pl-8`}
                min={0} max={20000} step={100}
              />
            </div>
          </div>
        </div>

        {/* Results */}
        <div className="space-y-4">
          {/* Total monthly */}
          <div className="bg-navy rounded-xl p-5 text-center shadow-lg shadow-navy/20">
            <p className="text-white/60 text-sm mb-1">Est. Monthly Payment</p>
            <p className="text-4xl font-extrabold text-white">{fmt(result.totalMonthly)}</p>
            <p className="text-white/40 text-xs mt-1">per month</p>
          </div>

          {/* Breakdown bars */}
          <div className="space-y-2">
            {breakdown.map(({ label, value, color }) => (
              <div key={label} className="flex items-center gap-3">
                <div className={`w-3 h-3 rounded-sm flex-shrink-0 ${color}`} />
                <div className="flex-1 flex justify-between text-sm">
                  <span className="text-gray-600">{label}</span>
                  <span className="font-semibold text-gray-800">{fmt(value)}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Visual proportional bar */}
          <div className="h-3 rounded-full overflow-hidden flex gap-0.5">
            {breakdown.map(({ label, value, color }) => (
              <div
                key={label}
                className={color}
                style={{ width: `${(value / result.totalMonthly) * 100}%` }}
              />
            ))}
          </div>

          {/* Summary stats */}
          <div className="grid grid-cols-2 gap-3 pt-2">
            {[
              { label: 'Loan Amount',     value: fmt(homePrice - downAmount) },
              { label: 'Down Payment',    value: fmt(downAmount) },
              { label: 'Total Interest',  value: fmt(result.totalInterest) },
              { label: 'Total Cost',      value: fmt(result.totalCost) },
            ].map(({ label, value }) => (
              <div key={label} className="bg-gray-50 rounded-lg p-3">
                <p className="text-xs text-gray-500">{label}</p>
                <p className="font-bold text-gray-800 text-sm">{value}</p>
              </div>
            ))}
          </div>

          <p className="text-xs text-gray-400 leading-relaxed">
            Estimates are for illustration only. Contact a licensed lender for accurate qualification and rate quotes.
          </p>
        </div>
      </div>
    </div>
  )
}
