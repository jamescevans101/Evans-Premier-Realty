'use client'

import { useState, useMemo } from 'react'
import { DollarSign, Percent, TrendingUp, Info } from 'lucide-react'

const fmt = (n: number) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(n)

export function AffordabilityCalculator() {
  const [grossIncome,  setGrossIncome]  = useState(8000)   // monthly gross
  const [monthlyDebts, setMonthlyDebts] = useState(500)    // car, student loans, etc.
  const [downPayment,  setDownPayment]  = useState(30000)
  const [rate,         setRate]         = useState(7.0)
  const [annualTax,    setAnnualTax]    = useState(2.0)     // % of home price
  const [annualIns,    setAnnualIns]    = useState(0.7)     // % of home price

  const results = useMemo(() => {
    // Standard 28/36 rule
    const maxTotalDebtRatio = 0.36
    const maxHousingRatio   = 0.28

    const maxByHousing    = grossIncome * maxHousingRatio
    const maxByTotalDebt  = Math.max(0, grossIncome * maxTotalDebtRatio - monthlyDebts)
    const maxPayment      = Math.min(maxByHousing, maxByTotalDebt)

    const monthlyRate = rate / 100 / 12
    const n = 30 * 12

    // Solve for loan amount given max P&I (accounting for tax + insurance)
    // tax + insurance as monthly % of home price
    const taxInsMonthlyRate = (annualTax + annualIns) / 100 / 12

    // maxPI = maxPayment - tax/ins/PMI -> iterate to solve
    // Simplified: assume 10% down (PMI), solve for P such that:
    //   P * (r*(1+r)^n / ((1+r)^n - 1)) + P * taxInsRate = maxPayment
    //   P * (factor + taxInsRate) = maxPayment
    const factor = monthlyRate > 0
      ? (monthlyRate * Math.pow(1 + monthlyRate, n)) / (Math.pow(1 + monthlyRate, n) - 1)
      : 1 / n

    // Home price = loan / (1 - downPct) … use down payment dollar amount
    // P + downPayment = home price, P is what factor applies to
    // maxPI = maxPayment - (P + downPayment) * taxInsRate
    // This creates circular dependency; approximate: taxIns on median home price
    // Two-pass: first pass ignores tax/ins on variable, second refines
    let homePrice = (maxPayment / (factor + taxInsMonthlyRate)) + downPayment

    for (let i = 0; i < 5; i++) {
      const monthlyTaxIns = homePrice * taxInsMonthlyRate
      const availableForPI = maxPayment - monthlyTaxIns
      if (availableForPI <= 0) { homePrice = downPayment; break }
      const loanAmount = availableForPI / factor
      homePrice = loanAmount + downPayment
    }

    const loanAmount     = Math.max(0, homePrice - downPayment)
    const monthlyPI      = loanAmount * factor
    const monthlyTaxIns  = homePrice * taxInsMonthlyRate
    const pmi            = (downPayment / homePrice < 0.20) ? loanAmount * 0.008 / 12 : 0
    const totalPayment   = monthlyPI + monthlyTaxIns + pmi

    const conservativeHome = homePrice * 0.85
    const aggressiveHome   = homePrice * 1.0

    return {
      maxHomePrice:       Math.max(0, homePrice),
      conservativeHome:   Math.max(0, conservativeHome),
      loanAmount:         Math.max(0, loanAmount),
      totalMonthlyPayment: Math.max(0, totalPayment),
      housingRatio:       Math.min((totalPayment / grossIncome) * 100, 100),
      debtRatio:          Math.min(((totalPayment + monthlyDebts) / grossIncome) * 100, 100),
      maxByHousing,
      maxByTotalDebt,
    }
  }, [grossIncome, monthlyDebts, downPayment, rate, annualTax, annualIns])

  const inputCls = 'w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue focus:ring-1 focus:ring-blue'
  const labelCls = 'block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1'

  const ratioBar = (value: number, limit: number, label: string) => {
    const pct = Math.min(value, 100)
    const color = value <= limit ? 'bg-green-500' : 'bg-red-400'
    return (
      <div className="mb-3">
        <div className="flex justify-between text-xs mb-1">
          <span className="text-gray-600">{label}</span>
          <span className={`font-semibold ${value > limit ? 'text-red-500' : 'text-green-600'}`}>
            {value.toFixed(1)}% / {limit}% limit
          </span>
        </div>
        <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
          <div className={`h-full rounded-full transition-all ${color}`} style={{ width: `${pct}%` }} />
        </div>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-xl shadow-card overflow-hidden">
      <div className="bg-navy px-6 py-4">
        <h3 className="text-white font-bold text-lg">Affordability Calculator</h3>
        <p className="text-white/60 text-sm">Based on the 28/36 DTI rule used by most lenders</p>
      </div>

      <div className="p-6 grid sm:grid-cols-2 gap-6">
        {/* Inputs */}
        <div className="space-y-4">
          <div>
            <label className={labelCls}>Monthly Gross Income</label>
            <div className="relative">
              <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input type="number" value={grossIncome}
                onChange={e => setGrossIncome(Number(e.target.value))}
                className={`${inputCls} pl-8`} min={1000} max={100000} step={500} />
            </div>
            <p className="text-xs text-gray-400 mt-0.5">Before taxes — all income sources</p>
          </div>

          <div>
            <label className={labelCls}>Monthly Debt Payments</label>
            <div className="relative">
              <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input type="number" value={monthlyDebts}
                onChange={e => setMonthlyDebts(Number(e.target.value))}
                className={`${inputCls} pl-8`} min={0} max={10000} step={50} />
            </div>
            <p className="text-xs text-gray-400 mt-0.5">Car loans, student loans, credit cards</p>
          </div>

          <div>
            <label className={labelCls}>Down Payment Available</label>
            <div className="relative">
              <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input type="number" value={downPayment}
                onChange={e => setDownPayment(Number(e.target.value))}
                className={`${inputCls} pl-8`} min={0} max={500000} step={1000} />
            </div>
          </div>

          <div>
            <label className={labelCls}>
              <span className="flex items-center gap-1">
                Interest Rate <Percent className="w-3 h-3" />
              </span>
            </label>
            <input type="number" value={rate}
              onChange={e => setRate(Number(e.target.value))}
              className={inputCls} min={2} max={15} step={0.05} />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className={labelCls}>Tax Rate %</label>
              <input type="number" value={annualTax}
                onChange={e => setAnnualTax(Number(e.target.value))}
                className={inputCls} min={0} max={5} step={0.1} />
              <p className="text-xs text-gray-400 mt-0.5">Bexar Co. ≈ 2%</p>
            </div>
            <div>
              <label className={labelCls}>Insurance %</label>
              <input type="number" value={annualIns}
                onChange={e => setAnnualIns(Number(e.target.value))}
                className={inputCls} min={0} max={3} step={0.1} />
              <p className="text-xs text-gray-400 mt-0.5">Typical ≈ 0.7%</p>
            </div>
          </div>
        </div>

        {/* Results */}
        <div className="space-y-4">
          <div className="bg-navy rounded-xl p-5 text-center shadow-lg shadow-navy/20">
            <p className="text-white/60 text-sm mb-1">Max Home Price</p>
            <p className="text-4xl font-extrabold text-white">{fmt(results.maxHomePrice)}</p>
            <p className="text-white/40 text-xs mt-1">based on 28/36 rule</p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="bg-green-50 rounded-xl p-4 text-center border border-green-100">
              <TrendingUp className="w-5 h-5 text-green-600 mx-auto mb-1" />
              <p className="text-xs text-green-700 font-medium">Conservative</p>
              <p className="text-xl font-bold text-green-800 mt-0.5">{fmt(results.conservativeHome)}</p>
            </div>
            <div className="bg-blue/10 rounded-xl p-4 text-center border border-blue/20">
              <DollarSign className="w-5 h-5 text-blue mx-auto mb-1" />
              <p className="text-xs text-blue font-medium">Est. Monthly</p>
              <p className="text-xl font-bold text-navy mt-0.5">{fmt(results.totalMonthlyPayment)}</p>
            </div>
          </div>

          {/* DTI ratio bars */}
          <div className="bg-gray-50 rounded-xl p-4">
            <p className="text-xs font-semibold text-gray-600 uppercase tracking-wide mb-3">Debt-to-Income Ratios</p>
            {ratioBar(results.housingRatio, 28, 'Housing Ratio (PITI)')}
            {ratioBar(results.debtRatio, 36, 'Total Debt Ratio')}
          </div>

          <div className="flex gap-2 items-start bg-amber-50 rounded-lg p-3">
            <Info className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
            <p className="text-xs text-amber-800 leading-relaxed">
              The 28/36 rule is a guideline. Some loan programs (FHA, VA, USDA) allow higher DTI ratios. James can connect you with trusted lenders for a personalized pre-approval.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
