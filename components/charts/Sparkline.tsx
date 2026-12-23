type SparklineProps = {
  values: number[]
  width?: number
  height?: number
  className?: string
}

/** Tiny trend line for stat tiles. Decorative: the number beside it carries the meaning. */
export function Sparkline({ values, width = 88, height = 28, className }: SparklineProps) {
  const min = Math.min(...values)
  const max = Math.max(...values)
  const span = max - min || 1
  const points = values.map((value, i) => {
    const x = (i / Math.max(values.length - 1, 1)) * width
    const y = height - 2 - ((value - min) / span) * (height - 4)
    return `${Math.round(x * 10) / 10},${Math.round(y * 10) / 10}`
  })

  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} className={className} aria-hidden="true">
      <polyline
        points={points.join(' ')}
        fill="none"
        className="stroke-accent"
        strokeWidth={1.75}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
