'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { Check } from 'lucide-react'
import { useState } from 'react'
import type { KeyboardEvent } from 'react'
import { CollectionsPreview } from '@/components/previews/CollectionsPreview'
import { ForecastPreview } from '@/components/previews/ForecastPreview'
import { ReconcilePreview } from '@/components/previews/ReconcilePreview'
import { ReportsPreview } from '@/components/previews/ReportsPreview'
import { Reveal } from '@/components/ui/Reveal'
import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { cn } from '@/lib/cn'
import { showcase } from '@/lib/content'
import type { ShowcaseViewId } from '@/lib/content'

const previews = {
  collections: CollectionsPreview,
  forecast: ForecastPreview,
  reconciliation: ReconcilePreview,
  reports: ReportsPreview,
}

const EASE = [0.22, 1, 0.36, 1] as const

export function ProductShowcase() {
  const views = showcase.views
  const [activeId, setActiveId] = useState<ShowcaseViewId>('collections')
  const active = views.find((view) => view.id === activeId) ?? views[0]
  const ActivePreview = previews[active.id]

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const keys = ['ArrowDown', 'ArrowRight', 'ArrowUp', 'ArrowLeft', 'Home', 'End']
    if (!keys.includes(event.key)) return
    event.preventDefault()
    const index = views.findIndex((view) => view.id === activeId)
    let next = index
    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') next = (index + 1) % views.length
    else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') next = (index - 1 + views.length) % views.length
    else if (event.key === 'Home') next = 0
    else next = views.length - 1
    setActiveId(views[next].id)
    document.getElementById(`showcase-tab-${views[next].id}`)?.focus()
  }

  return (
    <Section id="product">
      <SectionHeading id="product" title={showcase.title} description={showcase.description} />

      <div className="mt-14 grid gap-8 lg:grid-cols-12 lg:gap-12">
        <Reveal className="lg:col-span-4">
          <div
            role="tablist"
            aria-label="Product views"
            onKeyDown={onKeyDown}
            className="-mx-1 flex gap-1 overflow-x-auto px-1 pb-1 lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0 lg:pb-0"
          >
            {views.map((view) => {
              const selected = view.id === activeId
              const Icon = view.icon
              return (
                <button
                  key={view.id}
                  id={`showcase-tab-${view.id}`}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  aria-controls="showcase-panel"
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActiveId(view.id)}
                  className={cn(
                    'relative flex shrink-0 items-center gap-3 rounded-control px-4 py-3 text-left text-sm font-medium transition-colors duration-200',
                    selected ? 'bg-wash text-ink' : 'text-muted hover:bg-wash hover:text-ink',
                  )}
                >
                  {selected ? (
                    <motion.span
                      layoutId="showcase-indicator"
                      className="absolute inset-y-2 left-0 w-0.5 rounded-full bg-accent"
                      transition={{ type: 'spring', stiffness: 500, damping: 38 }}
                    />
                  ) : null}
                  <Icon className="size-4" aria-hidden="true" strokeWidth={1.75} />
                  {view.label}
                </button>
              )
            })}
          </div>

          <div className="mt-6 min-h-[11rem]" aria-live="polite">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={active.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25, ease: EASE }}
              >
                <h3 className="text-xl font-semibold tracking-tight">{active.label}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{active.summary}</p>
                <ul className="mt-4 space-y-2 text-sm text-ink-soft">
                  {active.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2.5">
                      <Check className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" strokeWidth={2.25} />
                      {bullet}
                    </li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="lg:col-span-8">
          <div
            role="tabpanel"
            id="showcase-panel"
            aria-labelledby={`showcase-tab-${active.id}`}
            tabIndex={0}
            className="lg:min-h-[36rem]"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={active.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3, ease: EASE }}
              >
                <ActivePreview />
              </motion.div>
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </Section>
  )
}
