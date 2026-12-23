import { BarChart } from '@/components/charts/BarChart'
import { planRevenue, topCustomers } from '@/lib/mock-data'
import { PreviewFrame } from './PreviewFrame'

const bars = planRevenue.map((plan) => ({ ...plan, tone: 'accent' as const }))

export function ReportsPreview() {
  return (
    <PreviewFrame title="Revenue reports" meta="Annual recurring revenue">
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="text-xs text-muted">Total ARR</p>
          <p className="mt-1 text-3xl font-semibold tracking-tight tabular-nums">$2.97M</p>
        </div>
        <p className="text-sm font-medium tabular-nums text-accent-strong">+18% year over year</p>
      </div>

      <div className="mt-6">
        <p className="mb-3 text-sm font-medium">ARR by plan</p>
        <BarChart data={bars} valueFormat="moneyK" label="Annual recurring revenue by plan, in thousands of dollars" />
      </div>

      <div className="mt-6 overflow-x-auto">
        <table className="w-full text-left text-sm">
          <caption className="sr-only">Top customers by ARR</caption>
          <thead>
            <tr className="border-b border-line text-xs text-muted">
              <th scope="col" className="py-2 pr-2 font-medium">Customer</th>
              <th scope="col" className="px-2 py-2 font-medium">Plan</th>
              <th scope="col" className="px-2 py-2 text-right font-medium">ARR</th>
              <th scope="col" className="py-2 pl-2 text-right font-medium">Change</th>
            </tr>
          </thead>
          <tbody>
            {topCustomers.map((row) => (
              <tr key={row.name} className="border-b border-line last:border-0">
                <td className="py-2.5 pr-2 font-medium">{row.name}</td>
                <td className="px-2 py-2.5 text-muted">{row.plan}</td>
                <td className="px-2 py-2.5 text-right tabular-nums">{row.arr}</td>
                <td className="py-2.5 pl-2 text-right tabular-nums text-muted">{row.change}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </PreviewFrame>
  )
}
