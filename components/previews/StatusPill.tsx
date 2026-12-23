import { cn } from '@/lib/cn'
import type { InvoiceStatus } from '@/lib/mock-data'

const styles: Record<InvoiceStatus, { label: string; className: string }> = {
  paid: { label: 'Paid', className: 'bg-accent-soft text-accent-strong' },
  sent: { label: 'Sent', className: 'bg-wash-deep text-ink-soft' },
  scheduled: { label: 'Scheduled', className: 'border border-line bg-white text-muted' },
  overdue: { label: 'Overdue', className: 'bg-ink text-white' },
}

export function StatusPill({ status }: { status: InvoiceStatus }) {
  const style = styles[status]
  return (
    <span className={cn('inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium', style.className)}>
      {style.label}
    </span>
  )
}
