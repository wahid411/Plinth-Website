import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'
import { Container } from './Container'

type SectionProps = {
  /** Used as the anchor id; the section heading must use `${id}-title`. */
  id: string
  tone?: 'white' | 'wash'
  children: ReactNode
  className?: string
}

export function Section({ id, tone = 'white', children, className }: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={cn('py-20 md:py-28', tone === 'wash' ? 'border-y border-line bg-wash' : 'bg-white', className)}
    >
      <Container>{children}</Container>
    </section>
  )
}
