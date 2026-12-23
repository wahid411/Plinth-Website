import { formatUSD } from '@/lib/format'
import type { InvoiceRow } from '@/lib/mock-data'
import { StatusPill } from './StatusPill'

export function InvoiceTable({ rows }: { rows: InvoiceRow[] }) {
  return (
    <table className="w-full text-left text-sm">
      <caption className="sr-only">Recent invoices</caption>
      <thead>
        <tr className="border-b border-line text-xs text-muted">
          <th scope="col" className="hidden py-2.5 pl-4 pr-2 font-medium sm:table-cell">
            Invoice
          </th>
          <th scope="col" className="py-2.5 pl-4 pr-2 font-medium sm:pl-2">
            Customer
          </th>
          <th scope="col" className="px-2 py-2.5 text-right font-medium">
            Amount
          </th>
          <th scope="col" className="px-2 py-2.5 font-medium">
            Status
          </th>
          <th scope="col" className="hidden py-2.5 pl-2 pr-4 text-right font-medium md:table-cell">
            Due
          </th>
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr key={row.id} className="border-b border-line last:border-0">
            <td className="hidden py-3 pl-4 pr-2 tabular-nums text-muted sm:table-cell">{row.id}</td>
            <td className="py-3 pl-4 pr-2 font-medium sm:pl-2">{row.customer}</td>
            <td className="px-2 py-3 text-right tabular-nums">{formatUSD(row.amount)}</td>
            <td className="px-2 py-3">
              <StatusPill status={row.status} />
            </td>
            <td className="hidden py-3 pl-2 pr-4 text-right tabular-nums text-muted md:table-cell">{row.due}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
