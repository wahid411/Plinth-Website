export type ValueFormat = 'moneyK' | 'percent' | 'days' | 'number'

const numberFormat = new Intl.NumberFormat('en-US')

function trim(value: number, digits: number): string {
  return String(Number(value.toFixed(digits)))
}

/**
 * Formats chart values. `compact` is used for axis ticks, the full form for tooltips and labels.
 * moneyK expects values in thousands of dollars.
 */
export function formatValue(value: number, format: ValueFormat, compact = false): string {
  switch (format) {
    case 'moneyK':
      if (value >= 1000) return compact ? `$${trim(value / 1000, 1)}M` : `$${(value / 1000).toFixed(2)}M`
      return `$${Math.round(value)}k`
    case 'percent':
      return Number.isInteger(value) ? `${value}%` : `${value.toFixed(1)}%`
    case 'days':
      return `${Math.round(value)}d`
    default:
      return numberFormat.format(value)
  }
}

export function formatUSD(value: number): string {
  return `$${numberFormat.format(value)}`
}
