import { ArrowUpRight } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Reveal } from '@/components/ui/Reveal'
import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { integrations } from '@/lib/content'

/** Monogram tiles stand in for official logos. Swap in each vendor's SVG from its brand guidelines. */
function initials(name: string): string {
  const words = name.split(' ')
  return words.length > 1 ? `${words[0][0]}${words[1][0]}` : name.slice(0, 2)
}

export function Integrations() {
  return (
    <Section id="integrations">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-4">
          <SectionHeading id="integrations" layout="stacked" title={integrations.title} description={integrations.description}>
            <div className="mt-8">
              <Button href="#faq" variant="secondary">
                Browse all integrations
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </Button>
            </div>
          </SectionHeading>
        </div>

        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:col-span-8">
          {integrations.items.map((item, i) => (
            <li key={item.name}>
              <Reveal delay={(i % 3) * 0.06} className="h-full">
                <div className="flex h-full items-center gap-3 rounded-card border border-line bg-white p-4 transition duration-300 hover:-translate-y-0.5 hover:border-line-strong">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-control border border-line bg-wash text-sm font-semibold text-ink-soft">
                    {initials(item.name)}
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold">{item.name}</p>
                    <p className="truncate text-xs text-muted">{item.category}</p>
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  )
}
