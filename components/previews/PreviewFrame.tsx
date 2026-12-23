import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

type PreviewFrameProps = {
  title: string
  /** Small supporting text aligned to the right of the title bar. */
  meta?: string
  children: ReactNode
  className?: string
}

/** Shared window chrome for the product previews. */
export function PreviewFrame({ title, meta, children, className }: PreviewFrameProps) {
  return (
    <div className={cn('overflow-hidden rounded-card border border-line bg-white', className)}>
      <div className="flex items-center justify-between gap-3 border-b border-line bg-wash px-4 py-2.5">
        <span className="text-sm font-medium">{title}</span>
        {meta ? <span className="text-xs text-muted">{meta}</span> : null}
      </div>
      <div className="p-4 sm:p-5">{children}</div>
    </div>
  )
}
