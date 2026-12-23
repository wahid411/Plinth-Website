/**
 * Sample data that powers the product previews.
 * Every customer, invoice and figure here is invented for demonstration.
 */

export type SeriesPoint = {
  label: string
  value: number
  low?: number
  high?: number
  forecast?: boolean
}

export type RangeKey = '30d' | '90d' | '12m'

function build(labels: string[], actual: number[], forecast: Array<[number, number, number]>): SeriesPoint[] {
  const points: SeriesPoint[] = actual.map((value, i) => ({ label: labels[i], value }))
  forecast.forEach(([value, low, high], i) => {
    points.push({ label: labels[actual.length + i], value, low, high, forecast: true })
  })
  return points
}

/** Values are in thousands of dollars. */
export const cashSeries: Record<RangeKey, { points: SeriesPoint[]; delta: number; caption: string }> = {
  '30d': {
    points: build(
      ['Nov 14', 'Nov 17', 'Nov 20', 'Nov 23', 'Nov 26', 'Nov 29', 'Dec 2', 'Dec 5', 'Dec 8', 'Dec 11', 'Dec 14', 'Dec 17', 'Dec 20', 'Dec 23'],
      [118, 126, 121, 139, 148, 142, 156, 151, 163, 170, 167],
      [
        [174, 160, 188],
        [181, 163, 199],
        [188, 166, 210],
      ],
    ),
    delta: 12.4,
    caption: 'collected in the last 30 days',
  },
  '90d': {
    points: build(
      ['Sep 21', 'Sep 28', 'Oct 5', 'Oct 12', 'Oct 19', 'Oct 26', 'Nov 2', 'Nov 9', 'Nov 16', 'Nov 23', 'Nov 30', 'Dec 7', 'Dec 14', 'Dec 21', 'Dec 28', 'Jan 4', 'Jan 11'],
      [352, 368, 361, 389, 402, 396, 418, 431, 424, 447, 455, 462, 470],
      [
        [481, 462, 500],
        [492, 465, 519],
        [498, 462, 534],
        [509, 466, 552],
      ],
    ),
    delta: 9.8,
    caption: 'collected in the last 90 days',
  },
  '12m': {
    points: build(
      ['Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb'],
      [1120, 1180, 1165, 1290, 1340, 1325, 1450, 1510, 1580],
      [
        [1640, 1570, 1710],
        [1710, 1600, 1820],
        [1790, 1640, 1940],
      ],
    ),
    delta: 41.1,
    caption: 'collected in the last 12 months',
  },
}

export const rangeOptions: Array<{ value: RangeKey; label: string }> = [
  { value: '30d', label: '30 days' },
  { value: '90d', label: '90 days' },
  { value: '12m', label: '12 months' },
]

export function sumActual(points: SeriesPoint[]): number {
  return points.reduce((total, point) => (point.forecast ? total : total + point.value), 0)
}

/** Days sales outstanding by month after onboarding. */
export const dsoSeries: SeriesPoint[] = [52, 51, 52, 50, 48, 44, 41, 38, 36, 34, 32, 31].map((value, i) => ({
  label: `M${i + 1}`,
  value,
}))

export type InvoiceStatus = 'paid' | 'sent' | 'scheduled' | 'overdue'

export type InvoiceRow = {
  id: string
  customer: string
  amount: number
  status: InvoiceStatus
  due: string
}

export const invoiceRows: InvoiceRow[] = [
  { id: 'INV-4821', customer: 'Halcyon Freight', amount: 18400, status: 'paid', due: 'Dec 12' },
  { id: 'INV-4820', customer: 'Brightwell Health', amount: 7250, status: 'sent', due: 'Dec 18' },
  { id: 'INV-4817', customer: 'Oakline Systems', amount: 32900, status: 'overdue', due: 'Dec 2' },
  { id: 'INV-4815', customer: 'Lumora Studio', amount: 4980, status: 'scheduled', due: 'Dec 22' },
  { id: 'INV-4812', customer: 'Tessellate Labs', amount: 12600, status: 'paid', due: 'Dec 9' },
]

/** Open balances by age, in thousands of dollars. */
export const agingBuckets: Array<{ label: string; value: number; tone: 'accent' | 'ink' }> = [
  { label: 'Current', value: 286, tone: 'accent' },
  { label: '1 to 30', value: 74, tone: 'ink' },
  { label: '31 to 60', value: 32, tone: 'ink' },
  { label: '61 to 90', value: 14, tone: 'ink' },
  { label: '90+', value: 6, tone: 'ink' },
]

export const worklist = [
  { customer: 'Oakline Systems', balance: '$32,900', action: 'Call today', note: '12 days overdue' },
  { customer: 'Quillfold Press', balance: '$14,200', action: 'Escalate to owner', note: '38 days overdue' },
  { customer: 'Brightwell Health', balance: '$7,250', action: 'Reminder queued', note: 'Due in 4 days' },
]

export const matchRows = [
  { bank: 'ACH credit HALCYON FRT', invoice: 'INV-4821', amount: '$18,400', confidence: 99 },
  { bank: 'Wire TESSELLATE LABS', invoice: 'INV-4812', amount: '$12,600', confidence: 98 },
  { bank: 'ACH credit LUMORA', invoice: 'INV-4798', amount: '$3,150', confidence: 91 },
  { bank: 'Card payout BRIGHTWELL', invoice: 'INV-4790, INV-4802', amount: '$9,880', confidence: 74 },
]

/** Annual recurring revenue by plan, in thousands of dollars. */
export const planRevenue = [
  { label: 'Starter', value: 210 },
  { label: 'Growth', value: 640 },
  { label: 'Scale', value: 880 },
  { label: 'Enterprise', value: 1240 },
]

export const topCustomers = [
  { name: 'Halcyon Freight', plan: 'Enterprise', arr: '$184k', change: '+12%' },
  { name: 'Tessellate Labs', plan: 'Scale', arr: '$96k', change: '+8%' },
  { name: 'Oakline Systems', plan: 'Scale', arr: '$88k', change: '0%' },
  { name: 'Lumora Studio', plan: 'Growth', arr: '$41k', change: '+21%' },
]

export const sparklines = {
  collected: [118, 126, 121, 139, 148, 142, 156, 151, 163, 170],
  outstanding: [470, 462, 455, 449, 441, 436, 428, 421, 417, 412],
  dso: [38, 37, 37, 36, 35, 34, 33, 33, 32, 31],
  accuracy: [91, 92, 93, 93, 94, 95, 95, 96, 96, 96.2],
}
