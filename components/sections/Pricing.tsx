'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { Check, Minus } from 'lucide-react'
import { useState } from 'react'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Reveal } from '@/components/ui/Reveal'
import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { SegmentedControl } from '@/components/ui/SegmentedControl'
import { cn } from '@/lib/cn'
import { links, pricing } from '@/lib/content'
import type { Billing } from '@/lib/content'
import { formatUSD } from '@/lib/format'

const billingOptions: Array<{ value: Billing; label: string }> = [
  { value: 'monthly', label: 'Monthly' },
  { value: 'yearly', label: 'Yearly' },
]

export function Pricing() {
  const [billing, setBilling] = useState<Billing>('yearly')

  return (
    <Section id="pricing" tone="wash">
      <SectionHeading id="pricing" title={pricing.title} description={pricing.description} />

      <Reveal className="mt-10 flex flex-wrap items-center gap-3">
        <SegmentedControl
          options={billingOptions}
          value={billing}
          onChange={setBilling}
          label="Billing period"
          layoutId="billing-toggle"
          size="md"
        />
        <Badge tone="accent">{pricing.yearlyDiscount}</Badge>
      </Reveal>

      <div className="mt-8 grid gap-4 lg:grid-cols-3">
        {pricing.plans.map((plan, i) => (
          <Reveal key={plan.name} delay={i * 0.08} className="flex">
            <article
              className={cn(
                'flex w-full flex-col rounded-card border bg-white p-6 sm:p-7',
                plan.recommended ? 'border-ink ring-1 ring-ink' : 'border-line',
              )}
            >
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-xl font-semibold tracking-tight">{plan.name}</h3>
                {plan.recommended ? <Badge tone="ink">Most popular</Badge> : null}
              </div>
              <p className="mt-2 min-h-[2.75rem] text-[15px] leading-relaxed text-muted">{plan.description}</p>

              <div className="mt-6 h-[4.25rem]">
                {plan.price ? (
                  <>
                    <div className="flex items-baseline gap-2">
                      <AnimatePresence mode="wait" initial={false}>
                        <motion.span
                          key={billing}
                          className="text-5xl font-semibold tracking-display tabular-nums"
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -8 }}
                          transition={{ duration: 0.18 }}
                        >
                          ${plan.price[billing]}
                        </motion.span>
                      </AnimatePresence>
                      <span className="text-sm text-muted">per month</span>
                    </div>
                    <p className="mt-1.5 text-sm text-muted">
                      {billing === 'yearly' ? `Billed yearly, ${formatUSD(plan.price.yearly * 12)} per year` : 'Billed monthly'}
                    </p>
                  </>
                ) : (
                  <>
                    <p className="text-5xl font-semibold tracking-display">Custom</p>
                    <p className="mt-1.5 text-sm text-muted">Annual contract with volume pricing</p>
                  </>
                )}
              </div>

              <Button
                href={plan.price ? links.trial : links.demo}
                variant={plan.recommended ? 'primary' : 'secondary'}
                size="lg"
                className="mt-6 w-full"
              >
                {plan.cta}
              </Button>

              <ul className="mt-7 space-y-3 border-t border-line pt-6 text-[15px] text-ink-soft">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5">
                    <Check className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" strokeWidth={2.25} />
                    {feature}
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-16">
        <h3 className="text-xl font-semibold tracking-tight">Compare plans</h3>
        <div className="mt-5 overflow-x-auto rounded-card border border-line bg-white">
          <table className="w-full min-w-[40rem] border-collapse text-left text-sm">
            <caption className="sr-only">Feature comparison across Starter, Growth and Enterprise plans</caption>
            <thead>
              <tr className="border-b border-line bg-wash">
                <th scope="col" className="w-2/5 px-5 py-4 font-medium text-muted">
                  Feature
                </th>
                {pricing.plans.map((plan) => (
                  <th
                    key={plan.name}
                    scope="col"
                    className={cn('px-5 py-4 font-semibold', plan.recommended && 'text-accent-strong')}
                  >
                    {plan.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {pricing.comparison.map((row) => (
                <tr key={row.feature} className="border-b border-line last:border-0">
                  <th scope="row" className="px-5 py-3.5 font-normal text-ink-soft">
                    {row.feature}
                  </th>
                  {row.values.map((value, i) => (
                    <td key={pricing.plans[i].name} className="px-5 py-3.5">
                      {value === true ? (
                        <>
                          <Check className="size-4 text-accent" aria-hidden="true" strokeWidth={2.25} />
                          <span className="sr-only">Included</span>
                        </>
                      ) : value === false ? (
                        <>
                          <Minus className="size-4 text-line-strong" aria-hidden="true" />
                          <span className="sr-only">Not included</span>
                        </>
                      ) : (
                        <span className="tabular-nums">{value}</span>
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Reveal>
    </Section>
  )
}
