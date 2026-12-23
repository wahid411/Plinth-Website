import { cn } from '@/lib/cn'
import { PreviewFrame } from './PreviewFrame'

const entries = [
  {
    initials: 'ML',
    title: 'Credit note CN-0192 for $4,800',
    detail: 'Requested by Maya L. Needs approval from the finance lead.',
    state: 'Pending approval',
    time: '9:42 AM',
  },
  {
    initials: 'DR',
    title: 'Write-off of INV-4102 for $1,250',
    detail: 'Approved by Daniel R. Reason: customer closed, balance uncollectible.',
    state: 'Approved',
    time: 'Yesterday',
  },
  {
    initials: 'PS',
    title: 'Reminder policy edited',
    detail: 'Tone changed to firm after 30 days overdue by Priya S.',
    state: 'Logged',
    time: 'Dec 9',
  },
  {
    initials: 'JT',
    title: 'Journal entry JE-8841 posted to the ledger',
    detail: 'Created from the November revenue schedule. Reviewed by Jordan T.',
    state: 'Approved',
    time: 'Dec 1',
  },
]

/** Static mockup of the approvals queue and activity log. */
export function AuditPreview() {
  return (
    <PreviewFrame title="Approvals and activity" meta="Immutable log">
      <ul className="divide-y divide-line">
        {entries.map((entry) => (
          <li key={entry.title} className="flex gap-3 py-3.5 first:pt-0 last:pb-0">
            <span className="flex size-8 shrink-0 items-center justify-center rounded-full border border-line bg-wash text-xs font-medium text-ink-soft">
              {entry.initials}
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
                <p className="text-sm font-medium">{entry.title}</p>
                <span
                  className={cn(
                    'rounded-full px-2 py-0.5 text-xs font-medium',
                    entry.state === 'Pending approval' && 'bg-ink text-white',
                    entry.state === 'Approved' && 'bg-accent-soft text-accent-strong',
                    entry.state === 'Logged' && 'bg-wash-deep text-ink-soft',
                  )}
                >
                  {entry.state}
                </span>
              </div>
              <p className="mt-0.5 text-xs leading-relaxed text-muted">{entry.detail}</p>
              <p className="mt-1 text-xs tabular-nums text-muted">{entry.time}</p>
            </div>
          </li>
        ))}
      </ul>
    </PreviewFrame>
  )
}
