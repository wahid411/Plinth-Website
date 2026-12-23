'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import { cn } from '@/lib/cn'
import { formatValue } from '@/lib/format'
import type { ValueFormat } from '@/lib/format'

type BarDatum = {
  label: string
  value: number
  tone?: 'accent' | 'ink'
}

type BarChartProps = {
  data: BarDatum[]
  valueFormat: ValueFormat
  /** Describes the chart for screen readers; a data table follows it. */
  label: string
  height?: number
  className?: string
}

const VALUE_ROW = 24
const AXIS_ROW = 26

/** Single-series column chart. Bars are anchored to the baseline with rounded tops and a gap between them. */
export function BarChart({ data, valueFormat, label, height = 190, className }: BarChartProps) {
  const [hovered, setHovered] = useState<number | null>(null)
  const max = Math.max(...data.map((d) => d.value))
  const plotHeight = height - VALUE_ROW - AXIS_ROW

  return (
    <div role="group" aria-label={label} className={cn('relative', className)} style={{ height }}>
      <div className="flex h-full items-end gap-2 sm:gap-3" aria-hidden="true">
        {data.map((d, i) => {
          const barHeight = Math.max((d.value / max) * plotHeight, 4)
          const dimmed = hovered !== null && hovered !== i
          return (
            <div
              key={d.label}
              className="flex h-full min-w-0 flex-1 flex-col items-center justify-end"
              onPointerEnter={() => setHovered(i)}
              onPointerLeave={() => setHovered(null)}
            >
              <div
                className={cn(
                  'text-xs font-medium tabular-nums transition-colors',
                  hovered === i ? 'text-ink' : 'text-ink-soft',
                )}
                style={{ height: VALUE_ROW, lineHeight: `${VALUE_ROW}px` }}
              >
                {formatValue(d.value, valueFormat, true)}
              </div>
              <motion.div
                className={cn(
                  'w-full rounded-t-[4px] transition-opacity duration-200',
                  d.tone === 'accent' ? 'bg-accent' : 'bg-ink/80',
                  dimmed && 'opacity-40',
                )}
                style={{ height: barHeight, transformOrigin: 'bottom' }}
                initial={{ scaleY: 0 }}
                whileInView={{ scaleY: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
              />
              <div className="h-px w-full bg-line-strong" />
              <div
                className="w-full truncate text-center text-[11px] text-muted"
                style={{ height: AXIS_ROW - 1, lineHeight: `${AXIS_ROW - 1}px` }}
              >
                {d.label}
              </div>
            </div>
          )
        })}
      </div>

      <table className="sr-only">
        <caption>{label}</caption>
        <thead>
          <tr>
            <th scope="col">Category</th>
            <th scope="col">Value</th>
          </tr>
        </thead>
        <tbody>
          {data.map((d) => (
            <tr key={d.label}>
              <th scope="row">{d.label}</th>
              <td>{formatValue(d.value, valueFormat)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
