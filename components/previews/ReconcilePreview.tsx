import { Check } from 'lucide-react'
import { cn } from '@/lib/cn'
import { matchRows } from '@/lib/mock-data'
import { PreviewFrame } from './PreviewFrame'

export function ReconcilePreview() {
  return (
    <PreviewFrame title="Reconciliation" meta="Bank feed, synced 2 minutes ago">
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="text-xs text-muted">Matched automatically this month</p>
          <p className="mt-1 text-3xl font-semibold tracking-tight tabular-nums">
            1,284 <span className="text-lg font-medium text-muted">of 1,301</span>
          </p>
        </div>
        <p className="text-sm font-medium tabular-nums text-accent-strong">98.7%</p>
      </div>
      <div className="mt-3 h-2 overflow-hidden rounded-full bg-wash-deep" aria-hidden="true">
        <div className="h-full rounded-full bg-accent" style={{ width: '98.7%' }} />
      </div>

      <ul className="mt-6 divide-y divide-line rounded-control border border-line">
        {matchRows.map((row) => {
          const needsReview = row.confidence < 90
          return (
            <li key={row.bank} className="grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-2 px-3 py-3 text-sm sm:grid-cols-[1.4fr_1fr_auto_auto]">
              <div className="min-w-0">
                <p className="truncate font-medium">{row.bank}</p>
                <p className="text-xs text-muted sm:hidden">{row.invoice}</p>
              </div>
              <p className="hidden truncate tabular-nums text-muted sm:block">{row.invoice}</p>
              <p className="text-right font-medium tabular-nums">{row.amount}</p>
              <div className="col-span-2 flex items-center gap-2 sm:col-span-1 sm:justify-end">
                <div className="h-1.5 w-16 overflow-hidden rounded-full bg-wash-deep" aria-hidden="true">
                  <div className={cn('h-full rounded-full', needsReview ? 'bg-ink' : 'bg-accent')} style={{ width: `${row.confidence}%` }} />
                </div>
                <span className="w-9 text-xs tabular-nums text-muted">{row.confidence}%</span>
                {needsReview ? (
                  <span className="rounded-full bg-ink px-2 py-0.5 text-xs font-medium text-white">Review</span>
                ) : (
                  <span className="inline-flex size-5 items-center justify-center rounded-full bg-accent-soft text-accent-strong">
                    <Check className="size-3" aria-hidden="true" strokeWidth={2.5} />
                    <span className="sr-only">Matched</span>
                  </span>
                )}
              </div>
            </li>
          )
        })}
      </ul>
    </PreviewFrame>
  )
}
