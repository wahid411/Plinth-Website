import { Check } from 'lucide-react'
import { DashboardPreview } from '@/components/previews/DashboardPreview'
import { Button } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'
import { CountUp } from '@/components/ui/CountUp'
import { Reveal } from '@/components/ui/Reveal'
import { hero, links } from '@/lib/content'

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="bg-white pb-16 pt-28 md:pb-24 md:pt-36">
      <Container>
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-7">
            <h1
              id="hero-title"
              className="text-balance text-[2.75rem] font-semibold leading-[1.02] tracking-display sm:text-6xl lg:text-[4.5rem]"
            >
              {hero.title}
            </h1>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-5 lg:pt-3">
            <p className="text-lg leading-relaxed text-muted">{hero.description}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button href={links.trial} size="lg">
                Start free trial
              </Button>
              <Button href={links.demo} size="lg" variant="secondary">
                Book a demo
              </Button>
            </div>
            <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm text-ink-soft">
              {hero.trustPoints.map((point) => (
                <li key={point} className="flex items-center gap-1.5">
                  <Check className="size-4 text-accent" aria-hidden="true" strokeWidth={2.25} />
                  {point}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal delay={0.2} className="mt-14 md:mt-20">
          <DashboardPreview />
        </Reveal>

        <Reveal className="mt-10">
          <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-card border border-line bg-line lg:grid-cols-4">
            {hero.stats.map((stat) => (
              <div key={stat.label} className="flex flex-col-reverse bg-white p-5 sm:p-6">
                <dt className="mt-1 text-sm text-muted">{stat.label}</dt>
                <dd className="text-3xl font-semibold tracking-display tabular-nums sm:text-4xl">
                  <CountUp value={stat.value} prefix={stat.prefix} suffix={stat.suffix} decimals={stat.decimals} />
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </Container>
    </section>
  )
}
