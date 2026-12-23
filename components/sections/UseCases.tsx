import { Check } from 'lucide-react'
import { Reveal } from '@/components/ui/Reveal'
import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { solutions } from '@/lib/content'

export function UseCases() {
  return (
    <Section id="solutions" tone="wash">
      <SectionHeading id="solutions" title={solutions.title} description={solutions.description} />

      <div className="mt-14 grid gap-4 md:grid-cols-2">
        {solutions.items.map((item, i) => {
          const Icon = item.icon
          return (
            <Reveal key={item.team} delay={(i % 2) * 0.08} className="flex">
              <article className="flex w-full flex-col rounded-card border border-line bg-white transition duration-300 hover:-translate-y-1 hover:border-line-strong">
                <div className="flex-1 p-6 sm:p-7">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex size-10 items-center justify-center rounded-control border border-line bg-wash">
                      <Icon className="size-5" aria-hidden="true" strokeWidth={1.75} />
                    </span>
                    <p className="text-sm font-medium text-muted">{item.team}</p>
                  </div>
                  <h3 className="mt-5 text-xl font-semibold leading-snug tracking-tight">{item.title}</h3>
                  <ul className="mt-4 space-y-2.5 text-[15px] text-ink-soft">
                    {item.outcomes.map((outcome) => (
                      <li key={outcome} className="flex items-start gap-2.5">
                        <Check className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" strokeWidth={2.25} />
                        {outcome}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="flex items-baseline gap-3 border-t border-line px-6 py-4 sm:px-7">
                  <span className="text-2xl font-semibold tracking-display tabular-nums">{item.metric.value}</span>
                  <span className="text-sm text-muted">{item.metric.label}</span>
                </div>
              </article>
            </Reveal>
          )
        })}
      </div>
    </Section>
  )
}
