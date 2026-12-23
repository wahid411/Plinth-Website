'use client'

import { useState } from 'react'
import {
  Activity,
  Info,
  BellRing,
  ChevronsUpDown,
  FileText,
  LayoutDashboard,
  Table,
  Plug,
  Search,
  TrendingDown,
  TrendingUp,
} from 'lucide-react'
import { AreaChart } from '@/components/charts/AreaChart'
import { Sparkline } from '@/components/charts/Sparkline'
import { CountUp } from '@/components/ui/CountUp'
import { SegmentedControl } from '@/components/ui/SegmentedControl'
import { cn } from '@/lib/cn'
import { formatValue } from '@/lib/format'
import { cashSeries, invoiceRows, rangeOptions, sparklines, sumActual } from '@/lib/mock-data'
import type { RangeKey } from '@/lib/mock-data'
import { InvoiceTable } from './InvoiceTable'

const sidebar = [
  { label: 'Overview', icon: LayoutDashboard, active: true },
  { label: 'Invoices', icon: FileText },
  { label: 'Collections', icon: BellRing },
  { label: 'Forecast', icon: Activity },
  { label: 'Reports', icon: Table },
  { label: 'Integrations', icon: Plug },
]

const kpis = [
  { label: 'Cash collected', value: 1.84, prefix: '$', suffix: 'M', decimals: 2, delta: 12.4, good: true, spark: sparklines.collected },
  { label: 'Outstanding', value: 412, prefix: '$', suffix: 'k', decimals: 0, delta: -6.1, good: true, spark: sparklines.outstanding },
  { label: 'Days to pay', value: 31, suffix: ' days', decimals: 0, delta: -3.1, good: true, spark: sparklines.dso },
  { label: 'Forecast accuracy', value: 96.2, suffix: '%', decimals: 1, delta: 1.4, good: true, spark: sparklines.accuracy },
]

const attention = [
  { title: 'Oakline Systems', detail: 'Invoice 12 days overdue. Call scheduled for today.' },
  { title: 'Quillfold Press', detail: 'Promised payment on Dec 9 has not arrived.' },
  { title: 'Brightwell Health', detail: 'Two invoices matched to one payout. Review needed.' },
]

/** The hero product preview: a sample revenue dashboard with a working range switch and chart hover. */
export function DashboardPreview() {
  const [range, setRange] = useState<RangeKey>('90d')
  const series = cashSeries[range]
  const total = sumActual(series.points)

  return (
    <div
      role="group"
      aria-label="Plinth revenue dashboard preview"
      className="overflow-hidden rounded-card border border-line bg-white"
    >
      <div className="flex">
        <aside className="hidden w-56 shrink-0 flex-col gap-6 border-r border-line bg-wash p-4 lg:flex">
          <div className="flex items-center justify-between rounded-control border border-line bg-white px-3 py-2 text-sm">
            <span className="font-medium">Acme Cloud</span>
            <ChevronsUpDown className="size-4 text-muted" aria-hidden="true" />
          </div>
          <ul className="space-y-0.5 text-sm">
            {sidebar.map((item) => (
              <li
                key={item.label}
                className={cn(
                  'flex items-center gap-2.5 rounded-control px-3 py-2',
                  item.active ? 'bg-white font-medium text-ink' : 'text-muted',
                )}
              >
                <item.icon className="size-4" aria-hidden="true" strokeWidth={1.75} />
                {item.label}
              </li>
            ))}
          </ul>
          <div className="mt-auto rounded-control border border-line bg-white p-3 text-xs leading-relaxed text-muted">
            <span className="font-medium text-ink">Synced 2 minutes ago</span>
            <br />
            Billing, CRM and bank are connected.
          </div>
        </aside>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-4 py-3 sm:px-5">
            <h3 className="text-base font-semibold tracking-tight">Revenue overview</h3>
            <div className="flex items-center gap-2">
              <div className="hidden items-center gap-2 rounded-control border border-line px-3 py-1.5 text-xs text-muted sm:flex">
                <Search className="size-3.5" aria-hidden="true" />
                Search customers
              </div>
              <SegmentedControl options={rangeOptions} value={range} onChange={setRange} label="Date range" layoutId="hero-range" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-px border-b border-line bg-line md:grid-cols-4">
            {kpis.map((kpi) => (
              <div key={kpi.label} className="bg-white px-4 py-4 sm:px-5">
                <p className="text-xs text-muted">{kpi.label}</p>
                <p className="mt-1 text-2xl font-semibold tracking-tight tabular-nums">
                  <CountUp value={kpi.value} prefix={kpi.prefix} suffix={kpi.suffix} decimals={kpi.decimals} />
                </p>
                <div className="mt-2 flex items-center justify-between gap-2">
                  <span
                    className={cn(
                      'inline-flex items-center gap-1 text-xs font-medium tabular-nums',
                      kpi.good ? 'text-accent-strong' : 'text-ink',
                    )}
                  >
                    {kpi.delta >= 0 ? (
                      <TrendingUp className="size-3.5" aria-hidden="true" />
                    ) : (
                      <TrendingDown className="size-3.5" aria-hidden="true" />
                    )}
                    {kpi.delta > 0 ? '+' : ''}
                    {kpi.delta}%
                  </span>
                  <Sparkline values={kpi.spark} className="hidden sm:block" />
                </div>
              </div>
            ))}
          </div>

          <div className="grid lg:grid-cols-3">
            <div className="border-b border-line px-4 py-5 sm:px-5 lg:col-span-2 lg:border-b-0 lg:border-r">
              <div className="mb-4 flex items-end justify-between gap-4">
                <div>
                  <p className="text-xs text-muted">Cash collected, with forecast</p>
                  <p className="mt-1 text-2xl font-semibold tracking-tight tabular-nums">
                    {formatValue(total, 'moneyK')}
                    <span className="ml-2 text-sm font-medium text-accent-strong">+{series.delta}%</span>
                  </p>
                </div>
                <p className="hidden text-xs text-muted sm:block">{series.caption}</p>
              </div>
              <AreaChart
                key={range}
                data={series.points}
                valueFormat="moneyK"
                label={`Cash collected over ${rangeOptions.find((o) => o.value === range)?.label ?? ''}, with forecast`}
                height={230}
              />
            </div>

            <div className="px-4 py-5 sm:px-5">
              <p className="text-sm font-medium">Needs attention</p>
              <ul className="mt-3 space-y-3">
                {attention.map((item) => (
                  <li key={item.title} className="flex gap-3">
                    <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-control border border-line bg-wash">
                      <Info className="size-3.5 text-ink-soft" aria-hidden="true" />
                    </span>
                    <div className="min-w-0 text-sm">
                      <p className="font-medium">{item.title}</p>
                      <p className="mt-0.5 text-xs leading-relaxed text-muted">{item.detail}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="border-t border-line">
            <div className="flex items-center justify-between px-4 pt-4 sm:px-5">
              <p className="text-sm font-medium">Recent invoices</p>
              <p className="text-xs text-muted">Updated live from billing</p>
            </div>
            <div className="mt-2 overflow-x-auto">
              <InvoiceTable rows={invoiceRows} />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
