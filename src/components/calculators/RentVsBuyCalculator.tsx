'use client'

import { useState, useMemo } from 'react'
import { DollarSign, Home, TrendingUp } from 'lucide-react'

interface YearResult {
  year: number
  rentTotal: number       // cumulative rent paid
  buyEquity: number       // equity built (down + principal paid + appreciation)
  buyCost: number         // cumulative buy costs (payments + opportunity cost of down)
  buyNetWorth: number     // equity - cumulative extra costs vs. renting
}

const fmt = (n: number) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(n)

export function RentVsBuyCalculator() {
  const [monthlyRent,    setMonthlyRent]    = useState(1800)
  const [rentGrowth,     setRentGrowth]     = useState(4.0)    // % per year
  const [homePrice,      setHomePrice]      = useState(350000)
  const [downPct,        setDownPct]        = useState(10)
  const [rate,           setRate]           = useState(7.0)
  const [appreciation,   setAppreciation]   = useState(3.5)    // % per year
  const [annualTax,      setAnnualTax]      = useState(7000)
  const [annualIns,      setAnnualIns]      = useState(2400)
  const [annualMaint,    setAnnualMaint]    = useState(3500)
  const [investReturn,   setInvestReturn]   = useState(7.0)    // opportunity cost

  const { years, breakEvenYear } = useMemo(() => {
    const downAmount   = homePrice * (downPct / 100)
    const loanAmount   = homePrice - downAmount
    const monthlyRate  = rate / 100 / 12
    const n            = 30 * 12

    const monthlyPI = monthlyRate > 0
      ? loanAmount * (monthlyRate * Math.pow(1 + monthlyRate, n)) / (Math.pow(1 + monthlyRate, n) - 1)
      : loanAmount / n

    const pmi = downPct < 20 ? (loanAmount * 0.008) / 12 : 0

    let results: YearResult[] = []
    let cumulativeRent    = 0
    let cumulativeBuyCost = 0
    let currentRent       = monthlyRent
    let currentHomeValue  = homePrice
    let loanBalance       = loanAmount
    let opportunityCost   = downAmount // what the down payment would be if invested
    let breakEvenYear     = null as number | null

    for (let yr = 1; yr <= 10; yr++) {
      // Rent side
      for (let m = 0; m < 12; m++) {
        cumulativeRent += currentRent
      }
      currentRent *= (1 + rentGrowth / 100)

      // Buy side
      const yearlyPI = monthlyPI * 12
      const yearlyPMI = pmi * 12
      const yearlyOwningCosts = yearlyPI + yearlyPMI + annualTax + annualIns + annualMaint
      cumulativeBuyCost += yearlyOwningCosts

      // Remaining loan balance after yr years
      const paymentsLeft = n - yr * 12
      loanBalance = paymentsLeft > 0
        ? (monthlyPI / monthlyRate) * (1 - Math.pow(1 + monthlyRate, -paymentsLeft))
        : 0

      // Home appreciation
      currentHomeValue *= (1 + appreciation / 100)

      // Equity = current home value - remaining balance
      const equity = currentHomeValue - loanBalance

      // Opportunity cost of down payment (compound interest)
      opportunityCost *= (1 + investReturn / 100)

      // Buy net worth advantage = equity - opportunity cost - (cumulative buy costs - cumulative rent)
      const extraCostToBuy = cumulativeBuyCost - cumulativeRent
      const buyNetWorth    = equity - opportunityCost + downAmount - extraCostToBuy

      if (breakEvenYear === null && buyNetWorth > 0) {
        breakEvenYear = yr
      }

      results.push({
        year: yr,
        rentTotal: cumulativeRent,
        buyEquity: equity,
        buyCost: cumulativeBuyCost,
        buyNetWorth,
      })
    }

    return { years: results, breakEvenYear }
  }, [monthlyRent, rentGrowth, homePrice, downPct, rate, appreciation, annualTax, annualIns, annualMaint, investReturn])

  const inputCls = 'w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue focus:ring-1 focus:ring-blue'
  const labelCls = 'block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1'

  const maxNetWorth  = Math.max(...years.map(y => y.buyNetWorth))
  const maxRent      = Math.max(...years.map(y => y.rentTotal))
  const chartMax     = Math.max(maxNetWorth, maxRent)

  return (
    <div className="bg-white rounded-xl shadow-card overflow-hidden">
      <div className="bg-navy px-6 py-4">
        <h3 className="text-white font-bold text-lg">Rent vs. Buy Calculator</h3>
        <p className="text-white/60 text-sm">10-year financial comparison</p>
      </div>

      <div className="p-6 space-y-6">
        {/* Inputs grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <div>
            <label className={labelCls}>Monthly Rent</label>
            <div className="relative">
              <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input type="number" value={monthlyRent}
                onChange={e => setMonthlyRent(Number(e.target.value))}
                className={`${inputCls} pl-8`} min={500} max={10000} step={100} />
            </div>
          </div>

          <div>
            <label className={labelCls}>Rent Growth / yr %</label>
            <input type="number" value={rentGrowth}
              onChange={e => setRentGrowth(Number(e.target.value))}
              className={inputCls} min={0} max={10} step={0.5} />
          </div>

          <div>
            <label className={labelCls}>Home Price</label>
            <div className="relative">
              <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input type="number" value={homePrice}
                onChange={e => setHomePrice(Number(e.target.value))}
                className={`${inputCls} pl-8`} min={50000} max={5000000} step={5000} />
            </div>
          </div>

          <div>
            <label className={labelCls}>Down Payment %</label>
            <input type="number" value={downPct}
              onChange={e => setDownPct(Number(e.target.value))}
              className={inputCls} min={3} max={50} step={1} />
          </div>

          <div>
            <label className={labelCls}>Interest Rate %</label>
            <input type="number" value={rate}
              onChange={e => setRate(Number(e.target.value))}
              className={inputCls} min={2} max={15} step={0.05} />
          </div>

          <div>
            <label className={labelCls}>Home Appreciation %</label>
            <input type="number" value={appreciation}
              onChange={e => setAppreciation(Number(e.target.value))}
              className={inputCls} min={0} max={10} step={0.5} />
          </div>
        </div>

        {/* Break-even callout */}
        <div className={`rounded-xl p-4 flex items-center gap-4 ${
          breakEvenYear ? 'bg-green-50 border border-green-100' : 'bg-amber-50 border border-amber-100'
        }`}>
          {breakEvenYear ? (
            <>
              <Home className="w-8 h-8 text-green-600 flex-shrink-0" />
              <div>
                <p className="font-bold text-green-800">Buying wins in Year {breakEvenYear}</p>
                <p className="text-sm text-green-700">
                  After {breakEvenYear} year{breakEvenYear > 1 ? 's' : ''}, buying puts you ahead financially vs. renting (given these assumptions).
                </p>
              </div>
            </>
          ) : (
            <>
              <TrendingUp className="w-8 h-8 text-amber-600 flex-shrink-0" />
              <div>
                <p className="font-bold text-amber-800">Break-even beyond 10 years</p>
                <p className="text-sm text-amber-700">Consider adjusting home price, down payment, or appreciation rate.</p>
              </div>
            </>
          )}
        </div>

        {/* Bar chart */}
        <div>
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">
            10-Year Financial Snapshot
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b border-gray-100">
                  <th className="text-left py-2 text-gray-400 font-medium">Year</th>
                  <th className="text-right py-2 text-gray-400 font-medium">Rent Paid</th>
                  <th className="text-right py-2 text-gray-400 font-medium">Buy Equity</th>
                  <th className="text-right py-2 text-gray-400 font-medium">Buy Advantage</th>
                </tr>
              </thead>
              <tbody>
                {years.map(({ year, rentTotal, buyEquity, buyNetWorth }) => (
                  <tr key={year} className={`border-b border-gray-50 ${
                    year === breakEvenYear ? 'bg-green-50' : ''
                  }`}>
                    <td className="py-2 font-semibold text-gray-700">
                      Y{year} {year === breakEvenYear && <span className="text-green-600">★</span>}
                    </td>
                    <td className="text-right py-2 text-gray-600">{fmt(rentTotal)}</td>
                    <td className="text-right py-2 text-blue font-semibold">{fmt(buyEquity)}</td>
                    <td className={`text-right py-2 font-semibold ${buyNetWorth >= 0 ? 'text-green-600' : 'text-red-500'}`}>
                      {buyNetWorth >= 0 ? '+' : ''}{fmt(buyNetWorth)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <p className="text-xs text-gray-400 leading-relaxed">
          This comparison accounts for principal paid, home appreciation, opportunity cost of down payment, taxes, insurance, maintenance, and rent growth. Actual results will vary. Consult a financial advisor for personalized guidance.
        </p>
      </div>
    </div>
  )
}
