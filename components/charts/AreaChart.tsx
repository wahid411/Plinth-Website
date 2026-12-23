'use client'

import { motion } from 'framer-motion'
import { useMemo, useState } from 'react'
import type { PointerEvent } from 'react'
import { useElementWidth } from '@/hooks/useElementWidth'
import { cn } from '@/lib/cn'
import { formatValue } from '@/lib/format'
import type { ValueFormat } from '@/lib/format'
import type { SeriesPoint } from '@/lib/mock-data'

type AreaChartProps = {
  data: SeriesPoint[]
  valueFormat: ValueFormat
  /** Describes the chart for screen readers; a data table follows it. */
  label: string
  height?: number
  className?: string
  /** Show the hover crosshair and tooltip. */
  interactive?: boolean
}

type XY = [number, number]

const PAD = { top: 20, right: 12, bottom: 28, left: 52 }
const EASE = [0.22, 1, 0.36, 1] as const

const round = (n: number) => Math.round(n * 10) / 10

/** Smooth line through points (Catmull-Rom converted to cubic Beziers). */
function smoothPath(points: XY[]): string {
  if (points.length < 2) return ''
  const tension = 0.16
  let d = `M${round(points[0][0])},${round(points[0][1])}`
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i - 1] ?? points[i]
    const p1 = points[i]
    const p2 = points[i + 1]
    const p3 = points[i + 2] ?? p2
    const c1x = p1[0] + (p2[0] - p0[0]) * tension
    const c1y = p1[1] + (p2[1] - p0[1]) * tension
    const c2x = p2[0] - (p3[0] - p1[0]) * tension
    const c2y = p2[1] - (p3[1] - p1[1]) * tension
    d += ` C${round(c1x)},${round(c1y)} ${round(c2x)},${round(c2y)} ${round(p2[0])},${round(p2[1])}`
  }
  return d
}

function niceScale(max: number, ticks = 4): { step: number; max: number } {
  const raw = max / ticks
  const magnitude = Math.pow(10, Math.floor(Math.log10(raw)))
  const normalized = raw / magnitude
  const step = (normalized <= 1 ? 1 : normalized <= 2 ? 2 : normalized <= 5 ? 5 : 10) * magnitude
  return { step, max: step * ticks }
}

export function AreaChart({ data, valueFormat, label, height = 240, className, interactive = true }: AreaChartProps) {
  const { ref, width } = useElementWidth(640)
  const [active, setActive] = useState<number | null>(null)

  const g = useMemo(() => {
    const innerW = Math.max(width - PAD.left - PAD.right, 1)
    const innerH = height - PAD.top - PAD.bottom
    const top = Math.max(...data.map((d) => d.high ?? d.value))
    const { step, max } = niceScale(top)
    const x = (i: number) => PAD.left + (i / Math.max(data.length - 1, 1)) * innerW
    const y = (v: number) => PAD.top + innerH - (v / max) * innerH

    const lastActual = data.reduce((acc, d, i) => (d.forecast ? acc : i), 0)
    const hasForecast = lastActual < data.length - 1
    const tail = data.slice(lastActual)

    const actual = data.slice(0, lastActual + 1).map((d, i): XY => [x(i), y(d.value)])
    const forecast = tail.map((d, i): XY => [x(lastActual + i), y(d.value)])
    const upper = tail.map((d, i): XY => [x(lastActual + i), y(d.high ?? d.value)])
    const lower = tail.map((d, i): XY => [x(lastActual + i), y(d.low ?? d.value)]).reverse()

    const baseY = y(0)
    const line = smoothPath(actual)
    const last = actual[actual.length - 1]
    const area = `${line} L${round(last[0])},${round(baseY)} L${round(actual[0][0])},${round(baseY)} Z`
    const band = hasForecast
      ? `M${[...upper, ...lower].map(([px, py]) => `${round(px)},${round(py)}`).join(' L')} Z`
      : ''

    const ticks = Array.from({ length: 5 }, (_, k) => ({ value: k * step, y: y(k * step) }))
    const labelEvery = Math.ceil(data.length / 6)

    return {
      innerW,
      innerH,
      x,
      y,
      lastActual,
      hasForecast,
      line,
      area,
      band,
      forecastLine: smoothPath(forecast),
      ticks,
      labelEvery,
      last,
      baseY,
    }
  }, [data, width, height])

  const handleMove = (event: PointerEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect()
    const index = Math.round(((event.clientX - rect.left - PAD.left) / g.innerW) * (data.length - 1))
    setActive(Math.max(0, Math.min(data.length - 1, index)))
  }

  const activePoint = active === null ? null : data[active]
  const activeX = active === null ? 0 : g.x(active)
  const tooltipOnLeft = activeX > width / 2

  return (
    <div
      ref={ref}
      role="group"
      aria-label={label}
      className={cn('relative touch-pan-y select-none', className)}
      style={{ height }}
      onPointerMove={interactive ? handleMove : undefined}
      onPointerLeave={interactive ? () => setActive(null) : undefined}
    >
      <svg width={width} height={height} className="absolute inset-0" aria-hidden="true">
        {g.hasForecast ? (
          <rect
            x={g.x(g.lastActual)}
            y={PAD.top}
            width={Math.max(width - PAD.right - g.x(g.lastActual), 0)}
            height={g.innerH}
            className="fill-wash"
          />
        ) : null}

        {g.ticks.map((tick) => (
          <g key={tick.value}>
            <line x1={PAD.left} x2={width - PAD.right} y1={tick.y} y2={tick.y} className="stroke-line" strokeWidth={1} />
            <text x={PAD.left - 10} y={tick.y + 4} textAnchor="end" className="fill-muted text-[11px]">
              {formatValue(tick.value, valueFormat, true)}
            </text>
          </g>
        ))}

        {data.map((d, i) =>
          i % g.labelEvery === 0 ? (
            <text
              key={d.label}
              x={g.x(i)}
              y={height - 8}
              textAnchor={i === data.length - 1 ? 'end' : 'middle'}
              className="fill-muted text-[11px]"
            >
              {d.label}
            </text>
          ) : null,
        )}

        {g.hasForecast ? (
          <text x={g.x(g.lastActual) + 8} y={PAD.top + 12} className="fill-muted text-[11px]">
            Forecast
          </text>
        ) : null}

        {g.hasForecast ? (
          <motion.path
            d={g.band}
            className="fill-accent/10"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 1 }}
          />
        ) : null}

        <motion.path
          d={g.area}
          className="fill-accent/10"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
        />
        <motion.path
          d={g.line}
          fill="none"
          className="stroke-accent"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
          variants={{
            hidden: { pathLength: 0 },
            visible: { pathLength: 1 },
          }}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: EASE }}
        />
        {g.hasForecast ? (
          <motion.path
            d={g.forecastLine}
            fill="none"
            className="stroke-accent"
            strokeWidth={2}
            strokeDasharray="5 5"
            strokeLinecap="round"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 1 }}
          />
        ) : null}

        <circle cx={g.last[0]} cy={g.last[1]} r={4} className="fill-accent stroke-white" strokeWidth={2} />

        {activePoint ? (
          <g>
            <line x1={activeX} x2={activeX} y1={PAD.top} y2={g.baseY} className="stroke-ink/25" strokeDasharray="3 3" />
            <circle
              cx={activeX}
              cy={g.y(activePoint.value)}
              r={5}
              className="fill-white stroke-accent"
              strokeWidth={2}
            />
          </g>
        ) : null}
      </svg>

      {activePoint ? (
        <div
          className="pointer-events-none absolute top-2 z-10 rounded-control border border-line bg-white px-2.5 py-1.5 text-xs"
          style={{
            left: tooltipOnLeft ? activeX - 12 : activeX + 12,
            transform: tooltipOnLeft ? 'translateX(-100%)' : undefined,
          }}
        >
          <div className="text-muted">
            {activePoint.label}
            {activePoint.forecast ? ', forecast' : ''}
          </div>
          <div className="font-semibold tabular-nums">{formatValue(activePoint.value, valueFormat)}</div>
          {activePoint.low !== undefined && activePoint.high !== undefined ? (
            <div className="tabular-nums text-muted">
              {formatValue(activePoint.low, valueFormat, true)} to {formatValue(activePoint.high, valueFormat, true)}
            </div>
          ) : null}
        </div>
      ) : null}

      <table className="sr-only">
        <caption>{label}</caption>
        <thead>
          <tr>
            <th scope="col">Period</th>
            <th scope="col">Value</th>
            <th scope="col">Type</th>
          </tr>
        </thead>
        <tbody>
          {data.map((d) => (
            <tr key={d.label}>
              <th scope="row">{d.label}</th>
              <td>{formatValue(d.value, valueFormat)}</td>
              <td>{d.forecast ? 'Forecast' : 'Actual'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
