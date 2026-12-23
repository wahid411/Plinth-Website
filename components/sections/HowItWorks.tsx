import { Clock } from 'lucide-react'
import { Reveal } from '@/components/ui/Reveal'
import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { cn } from '@/lib/cn'
import { howItWorks } from '@/lib/content'

export function HowItWorks() {
  const last = howItWorks.steps.length - 1
  return (
    <Section id="how-it-works" tone="wash">
      <SectionHeading id="how-it-works" title={howItWorks.title} description={howItWorks.description} />

      <ol className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {howItWorks.steps.map((step, i) => {
          const Icon = step.icon
          return (
            <li
              key={step.title}
              className={cn(
                'relative',
                i < last && 'lg:after:absolute lg:after:-right-4 lg:after:top-[2.6rem] lg:after:h-px lg:after:w-4 lg:after:bg-line-strong',
              )}
            >
              <Reveal delay={i * 0.08} className="h-full">
                <article className="flex h-full flex-col rounded-card border border-line bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-line-strong">
                  <div className="flex items-center justify-between">
                    <span className="flex size-9 items-center justify-center rounded-full bg-ink text-sm font-semibold tabular-nums text-white">
                      {i + 1}
                    </span>
                    <Icon className="size-5 text-muted" aria-hidden="true" strokeWidth={1.75} />
                  </div>
                  <h3 className="mt-6 text-lg font-semibold leading-snug tracking-tight">{step.title}</h3>
                  <p className="mt-2 flex-1 text-[15px] leading-relaxed text-muted">{step.description}</p>
                  <p className="mt-6 flex items-center gap-2 border-t border-line pt-4 text-sm font-medium text-ink-soft">
                    <Clock className="size-4 text-accent" aria-hidden="true" strokeWidth={1.75} />
                    {step.time}
                  </p>
                </article>
              </Reveal>
            </li>
          )
        })}
      </ol>
    </Section>
  )
}
