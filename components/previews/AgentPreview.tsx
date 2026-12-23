import { Badge } from '@/components/ui/Badge'
import { PreviewFrame } from './PreviewFrame'

const reasons = [
  'Paid on time for 10 of the last 12 invoices',
  'Last reminder on Nov 28 was opened, with no reply',
  'Promised payment on Dec 9 has not arrived',
]

/** Static mockup of an AI-drafted reminder waiting for approval. */
export function AgentPreview() {
  return (
    <PreviewFrame title="Draft reply" meta="Oakline Systems, INV-4817">
      <div className="flex flex-wrap items-center gap-2">
        <Badge>12 days overdue</Badge>
        <Badge>Dispute risk: low</Badge>
        <Badge tone="accent">Tone: friendly and direct</Badge>
      </div>

      <div className="mt-4 rounded-control border border-line bg-wash p-4 text-sm leading-relaxed">
        <p className="text-xs text-muted">To: accounts@oakline.example</p>
        <p className="mt-1 font-medium">Invoice INV-4817 is 12 days past due</p>
        <p className="mt-3 text-ink-soft">
          Hi Dana, a quick note that invoice INV-4817 for $32,900 was due on December 2. I know year-end gets busy. Could
          you confirm a payment date this week? The payment link is below if that is easier.
        </p>
        <p className="mt-3 text-ink-soft">Thanks, the Acme Cloud finance team</p>
      </div>

      <div className="mt-4">
        <p className="text-xs font-medium text-muted">Why this message</p>
        <ul className="mt-2 space-y-1.5 text-sm text-ink-soft">
          {reasons.map((reason) => (
            <li key={reason} className="flex gap-2.5">
              <span className="mt-2 size-1 shrink-0 rounded-full bg-accent" aria-hidden="true" />
              {reason}
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        <span className="inline-flex h-9 items-center rounded-control bg-ink px-3.5 text-sm font-medium text-white">
          Approve and send
        </span>
        <span className="inline-flex h-9 items-center rounded-control border border-line-strong px-3.5 text-sm font-medium">
          Edit draft
        </span>
        <span className="inline-flex h-9 items-center rounded-control px-3.5 text-sm font-medium text-muted">Skip</span>
      </div>
    </PreviewFrame>
  )
}
