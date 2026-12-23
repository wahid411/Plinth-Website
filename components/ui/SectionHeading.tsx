import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'
import { Reveal } from './Reveal'

type SectionHeadingProps = {
  /** Section id; the heading gets `${id}-title` so the section can reference it. */
  id: string
  title: string
  description?: string
  /** `split` puts the description beside the title on large screens. */
  layout?: 'split' | 'stacked'
  className?: string
  children?: ReactNode
}

export function SectionHeading({ id, title, description, layout = 'split', className, children }: SectionHeadingProps) {
  const split = layout === 'split'
  return (
    <Reveal className={cn(split && 'grid items-end gap-5 lg:grid-cols-12 lg:gap-12', className)}>
      <h2
        id={`${id}-title`}
        className={cn(
          'text-balance text-3xl font-semibold leading-[1.08] tracking-display sm:text-4xl lg:text-[2.75rem]',
          split && 'lg:col-span-7',
        )}
      >
        {title}
      </h2>
      {description ? (
        <p className={cn('text-lg leading-relaxed text-muted', split ? 'lg:col-span-5 lg:pb-1' : 'mt-4 max-w-xl')}>
          {description}
        </p>
      ) : null}
      {children}
    </Reveal>
  )
}
