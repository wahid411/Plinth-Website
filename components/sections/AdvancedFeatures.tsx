import { Check } from 'lucide-react'
import { AgentPreview } from '@/components/previews/AgentPreview'
import { AskPreview } from '@/components/previews/AskPreview'
import { AuditPreview } from '@/components/previews/AuditPreview'
import { WorkflowPreview } from '@/components/previews/WorkflowPreview'
import { Reveal } from '@/components/ui/Reveal'
import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { cn } from '@/lib/cn'
import { advanced } from '@/lib/content'
import type { AdvancedPreviewKey } from '@/lib/content'

/** Static mockups are hidden from assistive tech because the copy beside them says the same thing. */
function Preview({ kind }: { kind: AdvancedPreviewKey }) {
  if (kind === 'ask') return <AskPreview />
  return (
    <div aria-hidden="true">
      {kind === 'agent' ? <AgentPreview /> : null}
      {kind === 'workflow' ? <WorkflowPreview /> : null}
      {kind === 'audit' ? <AuditPreview /> : null}
    </div>
  )
}

export function AdvancedFeatures() {
  return (
    <Section id="advanced">
      <SectionHeading id="advanced" title={advanced.title} description={advanced.description} />

      <div className="mt-16 space-y-20 md:space-y-28">
        {advanced.rows.map((row, i) => {
          const Icon = row.icon
          const flipped = i % 2 === 1
          return (
            <div key={row.title} className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
              <Reveal className={cn('lg:col-span-5', flipped && 'lg:order-2')}>
                <span className="inline-flex size-10 items-center justify-center rounded-control border border-line bg-wash">
                  <Icon className="size-5" aria-hidden="true" strokeWidth={1.75} />
                </span>
                <h3 className="mt-5 text-2xl font-semibold leading-tight tracking-display sm:text-3xl">{row.title}</h3>
                <p className="mt-3 text-[17px] leading-relaxed text-muted">{row.description}</p>
                <ul className="mt-6 space-y-2.5 text-[15px] text-ink-soft">
                  {row.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2.5">
                      <Check className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" strokeWidth={2.25} />
                      {bullet}
                    </li>
                  ))}
                </ul>
              </Reveal>
              <Reveal delay={0.1} className={cn('lg:col-span-7', flipped && 'lg:order-1')}>
                <Preview kind={row.preview} />
              </Reveal>
            </div>
          )
        })}
      </div>
    </Section>
  )
}
