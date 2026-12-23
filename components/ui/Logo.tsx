import { cn } from '@/lib/cn'

/** Two stacked blocks: a base and the thing it carries. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <rect x="3" y="14" width="18" height="7" rx="2" className="fill-ink" />
      <rect x="7" y="4" width="10" height="8" rx="2" className="fill-accent" />
    </svg>
  )
}

export function Logo({ className }: { className?: string }) {
  return (
    <a href="#top" aria-label="Plinth, back to top" className={cn('inline-flex items-center gap-2', className)}>
      <LogoMark className="size-6" />
      <span className="text-[17px] font-semibold tracking-tight">Plinth</span>
    </a>
  )
}
