'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { Send } from 'lucide-react'
import { useState } from 'react'
import { BarChart } from '@/components/charts/BarChart'
import { cn } from '@/lib/cn'
import { PreviewFrame } from './PreviewFrame'

const riskRows = [
  { name: 'Oakline Systems', open: '$32,900', risk: 78 },
  { name: 'Quillfold Press', open: '$14,200', risk: 71 },
  { name: 'Brightwell Health', open: '$7,250', risk: 46 },
]

const prompts = [
  {
    id: 'risk',
    chip: 'Late payers next month',
    question: 'Which customers are most likely to pay late next month?',
    sources: '214 invoices and 12 months of payment history',
  },
  {
    id: 'forecast',
    chip: 'Forecast vs actual',
    question: 'How did collections compare to forecast last quarter?',
    sources: '3 monthly forecasts and 1,301 payments',
  },
  {
    id: 'segments',
    chip: 'Days to pay by segment',
    question: 'Show days to pay by customer segment.',
    sources: '1,284 paid invoices from the last 90 days',
  },
] as const

type PromptId = (typeof prompts)[number]['id']

function Answer({ id }: { id: PromptId }) {
  if (id === 'risk') {
    return (
      <ul className="divide-y divide-line rounded-control border border-line">
        {riskRows.map((row) => (
          <li key={row.name} className="grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-1.5 px-3 py-2.5 text-sm sm:grid-cols-[1.2fr_auto_1fr]">
            <span className="font-medium">{row.name}</span>
            <span className="text-right tabular-nums text-muted">{row.open} open</span>
            <span className="col-span-2 flex items-center gap-2 sm:col-span-1">
              <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-wash-deep" aria-hidden="true">
                <span className="block h-full rounded-full bg-ink" style={{ width: `${row.risk}%` }} />
              </span>
              <span className="w-20 text-right text-xs tabular-nums text-muted">{row.risk}% likely</span>
            </span>
          </li>
        ))}
      </ul>
    )
  }
  if (id === 'forecast') {
    return (
      <div>
        <BarChart
          height={170}
          valueFormat="moneyK"
          label="Forecast and actual collections for last quarter, in thousands of dollars"
          data={[
            { label: 'Forecast', value: 5100, tone: 'ink' },
            { label: 'Actual', value: 5300, tone: 'accent' },
          ]}
        />
        <p className="mt-2 text-sm text-ink-soft">Actual collections finished 3.9% above forecast, inside the expected range.</p>
      </div>
    )
  }
  return (
    <BarChart
      height={170}
      valueFormat="days"
      label="Average days to pay by customer segment"
      data={[
        { label: 'Small business', value: 38, tone: 'ink' },
        { label: 'Mid-market', value: 31, tone: 'ink' },
        { label: 'Enterprise', value: 27, tone: 'accent' },
      ]}
    />
  )
}

export function AskPreview() {
  const [selected, setSelected] = useState(0)
  const current = prompts[selected]

  return (
    <PreviewFrame title="Ask Plinth" meta="Answers use your live data">
      <div className="flex items-center justify-between gap-3 rounded-control border border-line-strong bg-white px-3.5 py-3 text-sm">
        <span className="min-w-0 font-medium">{current.question}</span>
        <Send className="size-4 shrink-0 text-muted" aria-hidden="true" />
      </div>

      <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Example questions">
        {prompts.map((prompt, i) => (
          <button
            key={prompt.id}
            type="button"
            aria-pressed={selected === i}
            onClick={() => setSelected(i)}
            className={cn(
              'rounded-full border px-3 py-1 text-xs font-medium transition-colors duration-200',
              selected === i ? 'border-ink bg-ink text-white' : 'border-line bg-white text-ink-soft hover:border-line-strong hover:bg-wash',
            )}
          >
            {prompt.chip}
          </button>
        ))}
      </div>

      <div className="mt-5 min-h-[14rem]" aria-live="polite">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <Answer id={current.id} />
            <p className="mt-3 text-xs text-muted">Based on {current.sources}.</p>
          </motion.div>
        </AnimatePresence>
      </div>
    </PreviewFrame>
  )
}
