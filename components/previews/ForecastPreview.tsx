'use client'

import { useMemo, useState } from 'react'
import { AreaChart } from '@/components/charts/AreaChart'
import { SegmentedControl } from '@/components/ui/SegmentedControl'
import { formatValue } from '@/lib/format'
import { cashSeries } from '@/lib/mock-data'
import type { SeriesPoint } from '@/lib/mock-data'
import { PreviewFrame } from './PreviewFrame'

type Scenario = 'conservative' | 'base' | 'upside'

const scenarios: Array<{ value: Scenario; label: string; factor: number }> = [
  { value: 'conservative', label: 'Conservative', factor: 0.94 },
  { value: 'base', label: 'Base', factor: 1 },
  { value: 'upside', label: 'Upside', factor: 1.06 },
]

export function ForecastPreview() {
  const [scenario, setScenario] = useState<Scenario>('base')
  const factor = scenarios.find((s) => s.value === scenario)?.factor ?? 1

  const points = useMemo<SeriesPoint[]>(
    () =>
      cashSeries['12m'].points.map((p) =>
        p.forecast
          ? {
              ...p,
              value: Math.round(p.value * factor),
              low: p.low !== undefined ? Math.round(p.low * factor) : undefined,
              high: p.high !== undefined ? Math.round(p.high * factor) : undefined,
            }
          : p,
      ),
    [factor],
  )

  const nextQuarter = points.filter((p) => p.forecast).reduce((sum, p) => sum + p.value, 0)

  return (
    <PreviewFrame title="Cash forecast" meta="Next 3 months">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs text-muted">Expected collections</p>
          <p className="mt-1 text-3xl font-semibold tracking-tight tabular-nums">{formatValue(nextQuarter, 'moneyK')}</p>
        </div>
        <SegmentedControl options={scenarios} value={scenario} onChange={setScenario} label="Scenario" layoutId="forecast-scenario" />
      </div>

      <div className="mt-5">
        <AreaChart data={points} valueFormat="moneyK" label={`Monthly cash collected with a ${scenario} forecast`} height={260} />
      </div>

      <p className="mt-4 rounded-control border border-line bg-wash px-3 py-2.5 text-xs leading-relaxed text-muted">
        The shaded range shows where 80% of outcomes fall. Select any forecast month to see the invoices and renewals behind it.
      </p>
    </PreviewFrame>
  )
}
