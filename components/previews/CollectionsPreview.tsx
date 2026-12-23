import { BarChart } from '@/components/charts/BarChart'
import { agingBuckets, worklist } from '@/lib/mock-data'
import { PreviewFrame } from './PreviewFrame'

const summary = [
  { label: 'Open balance', value: '$412k' },
  { label: 'Overdue', value: '$126k' },
  { label: 'Average days late', value: '9' },
]

export function CollectionsPreview() {
  return (
    <PreviewFrame title="Collections" meta="Open balances as of today">
      <dl className="grid grid-cols-3 gap-px overflow-hidden rounded-control border border-line bg-line">
        {summary.map((item) => (
          <div key={item.label} className="flex flex-col-reverse bg-white px-3 py-3 sm:px-4">
            <dt className="mt-0.5 text-xs text-muted">{item.label}</dt>
            <dd className="text-xl font-semibold tracking-tight tabular-nums">{item.value}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-6">
        <p className="mb-3 text-sm font-medium">Open balance by age</p>
        <BarChart data={agingBuckets} valueFormat="moneyK" label="Open balance by age, in thousands of dollars" />
      </div>

      <div className="mt-6">
        <p className="text-sm font-medium">Today&apos;s worklist</p>
        <ul className="mt-2 divide-y divide-line rounded-control border border-line">
          {worklist.map((row) => (
            <li key={row.customer} className="flex items-center justify-between gap-3 px-3 py-2.5 text-sm">
              <div className="min-w-0">
                <p className="truncate font-medium">{row.customer}</p>
                <p className="text-xs text-muted">{row.note}</p>
              </div>
              <div className="shrink-0 text-right">
                <p className="font-medium tabular-nums">{row.balance}</p>
                <p className="text-xs text-muted">{row.action}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </PreviewFrame>
  )
}
