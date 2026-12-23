import { AreaChart } from '@/components/charts/AreaChart'
import { RingGauge } from '@/components/charts/RingGauge'
import { Sparkline } from '@/components/charts/Sparkline'
import { CountUp } from '@/components/ui/CountUp'
import { Reveal } from '@/components/ui/Reveal'
import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { performance as results } from '@/lib/content'
import { dsoSeries } from '@/lib/mock-data'

export function Performance() {
  return (
    <Section id="performance" tone="wash">
      <SectionHeading id="performance" title={results.title} description={results.description} />

      <div className="mt-14 grid gap-4 lg:grid-cols-12">
        <Reveal className="lg:col-span-8">
          <div className="h-full rounded-card border border-line bg-white p-6 sm:p-7">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <h3 className="text-sm font-medium text-muted">Days to pay, month by month after onboarding</h3>
                <p className="mt-2 text-4xl font-semibold tracking-display tabular-nums">
                  <CountUp value={31} suffix=" days" />
                  <span className="ml-3 text-base font-medium text-muted">down from 52</span>
                </p>
              </div>
            </div>
            <div className="mt-6">
              <AreaChart data={dsoSeries} valueFormat="days" label="Average days to pay, month by month after onboarding" height={260} />
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="lg:col-span-4">
          <div className="flex h-full flex-col items-center justify-center rounded-card border border-line bg-white p-6 text-center sm:p-7">
            <RingGauge value={87} size={168} stroke={10}>
              <span className="text-4xl font-semibold tracking-display tabular-nums">
                <CountUp value={87} suffix="%" />
              </span>
            </RingGauge>
            <h3 className="mt-6 text-lg font-semibold tracking-tight">Invoices paid on time</h3>
            <p className="mt-1 max-w-[16rem] text-sm leading-relaxed text-muted">Up from 71% before customers started using Plinth.</p>
          </div>
        </Reveal>

        <ul className="grid gap-4 sm:grid-cols-2 lg:col-span-12 lg:grid-cols-4">
          {results.stats.map((stat, i) => {
            const Icon = stat.icon
            return (
              <li key={stat.label}>
                <Reveal delay={i * 0.07} className="h-full">
                  <div className="flex h-full flex-col rounded-card border border-line bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-line-strong">
                    <div className="flex items-center justify-between gap-3">
                      <Icon className="size-5 text-muted" aria-hidden="true" strokeWidth={1.75} />
                      <Sparkline values={stat.spark} />
                    </div>
                    <p className="mt-6 text-4xl font-semibold tracking-display tabular-nums">
                      <CountUp value={stat.value} decimals={stat.decimals} suffix={stat.suffix} />
                    </p>
                    <h3 className="mt-2 text-[15px] font-medium">{stat.label}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted">{stat.note}</p>
                  </div>
                </Reveal>
              </li>
            )
          })}
        </ul>
      </div>
    </Section>
  )
}
