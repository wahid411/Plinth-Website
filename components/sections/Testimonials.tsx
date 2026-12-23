import { Reveal } from '@/components/ui/Reveal'
import { Badge } from '@/components/ui/Badge'
import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { cn } from '@/lib/cn'
import { testimonials } from '@/lib/content'

function initialsOf(name: string): string {
  return name
    .split(' ')
    .map((part) => part[0])
    .slice(0, 2)
    .join('')
}

export function Testimonials() {
  return (
    <Section id="testimonials">
      <SectionHeading id="testimonials" layout="stacked" title={testimonials.title} />

      <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {testimonials.items.map((item, i) => {
          const featured = 'featured' in item && item.featured
          return (
            <Reveal key={item.name} delay={(i % 3) * 0.07} className={cn('flex', featured && 'lg:col-span-2')}>
              <figure
                className={cn(
                  'flex w-full flex-col justify-between rounded-card border bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-line-strong sm:p-7',
                  featured ? 'border-line-strong' : 'border-line',
                )}
              >
                <blockquote>
                  <p
                    className={cn(
                      'leading-relaxed text-ink',
                      featured ? 'text-xl font-medium tracking-tight sm:text-2xl sm:leading-snug' : 'text-[15px] text-ink-soft',
                    )}
                  >
                    {item.quote}
                  </p>
                </blockquote>
                <figcaption className="mt-8 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <span
                      className="flex size-10 shrink-0 items-center justify-center rounded-full border border-line bg-wash text-sm font-medium text-ink-soft"
                      aria-hidden="true"
                    >
                      {initialsOf(item.name)}
                    </span>
                    <div className="text-sm">
                      <p className="font-semibold">{item.name}</p>
                      <p className="text-muted">
                        {item.role}, {item.company}
                      </p>
                    </div>
                  </div>
                  {'metric' in item && item.metric ? <Badge tone="accent">{item.metric}</Badge> : null}
                </figcaption>
              </figure>
            </Reveal>
          )
        })}
      </div>
    </Section>
  )
}
