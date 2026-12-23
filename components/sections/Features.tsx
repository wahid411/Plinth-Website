import { AreaChart } from '@/components/charts/AreaChart'
import { StatusPill } from '@/components/previews/StatusPill'
import { CountUp } from '@/components/ui/CountUp'
import { Reveal } from '@/components/ui/Reveal'
import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { cn } from '@/lib/cn'
import { features } from '@/lib/content'
import type { Feature, FeatureVisual } from '@/lib/content'
import { formatUSD } from '@/lib/format'
import { cashSeries, invoiceRows } from '@/lib/mock-data'

const spanClasses: Record<Feature['span'], string> = {
  2: 'lg:col-span-2',
  3: 'lg:col-span-3',
  4: 'md:col-span-2 lg:col-span-4',
}

function InvoicesVisual() {
  return (
    <ul className="divide-y divide-line rounded-control border border-line bg-wash" aria-hidden="true">
      {invoiceRows.slice(0, 3).map((row) => (
        <li key={row.id} className="flex items-center justify-between gap-3 px-3 py-2.5 text-sm">
          <span className="min-w-0 truncate font-medium">{row.customer}</span>
          <span className="flex shrink-0 items-center gap-3">
            <span className="tabular-nums text-muted">{formatUSD(row.amount)}</span>
            <StatusPill status={row.status} />
          </span>
        </li>
      ))}
    </ul>
  )
}

function MatchVisual() {
  return (
    <div>
      <p className="text-4xl font-semibold tracking-display tabular-nums">
        <CountUp value={98.7} decimals={1} suffix="%" />
      </p>
      <p className="mt-1 text-sm text-muted">of payments matched without a person</p>
      <div className="mt-4 h-2 overflow-hidden rounded-full bg-wash-deep" aria-hidden="true">
        <div className="h-full rounded-full bg-accent" style={{ width: '98.7%' }} />
      </div>
    </div>
  )
}

function ForecastVisual() {
  return (
    <AreaChart
      data={cashSeries['12m'].points}
      valueFormat="moneyK"
      label="Monthly cash collected with a three-month forecast"
      height={170}
      interactive={false}
    />
  )
}

function Visual({ kind }: { kind: FeatureVisual }) {
  if (kind === 'invoices') return <InvoicesVisual />
  if (kind === 'match') return <MatchVisual />
  return <ForecastVisual />
}

export function Features() {
  return (
    <Section id="features" tone="wash">
      <SectionHeading id="features" title={features.title} description={features.description} />

      <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-6">
        {features.items.map((feature, i) => {
          const Icon = feature.icon
          return (
            <Reveal key={feature.title} delay={(i % 3) * 0.07} className={cn('flex', spanClasses[feature.span])}>
              <article className="group flex w-full flex-col rounded-card border border-line bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-line-strong sm:p-7">
                <span className="inline-flex size-10 items-center justify-center rounded-control border border-line bg-wash text-ink transition-colors duration-300 group-hover:border-accent/30 group-hover:bg-accent-soft group-hover:text-accent">
                  <Icon className="size-5" aria-hidden="true" strokeWidth={1.75} />
                </span>
                <h3 className="mt-5 text-xl font-semibold leading-snug tracking-tight">{feature.title}</h3>
                <p className="mt-2 max-w-md text-[15px] leading-relaxed text-muted">{feature.description}</p>
                {'visual' in feature && feature.visual ? (
                  <div className="mt-6 flex-1">
                    <Visual kind={feature.visual} />
                  </div>
                ) : null}
              </article>
            </Reveal>
          )
        })}
      </div>
    </Section>
  )
}
