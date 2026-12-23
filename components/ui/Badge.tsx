import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

type BadgeProps = {
  children: ReactNode
  tone?: 'neutral' | 'accent' | 'ink'
  className?: string
}

const tones = {
  neutral: 'border border-line bg-white text-ink-soft',
  accent: 'bg-accent-soft text-accent-strong',
  ink: 'bg-ink text-white',
} as const

export function Badge({ children, tone = 'neutral', className }: BadgeProps) {
  return (
    <span
      className={cn('inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium', tones[tone], className)}
    >
      {children}
    </span>
  )
}
