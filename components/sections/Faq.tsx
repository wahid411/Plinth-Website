'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { Plus } from 'lucide-react'
import { useState } from 'react'
import { Button } from '@/components/ui/Button'
import { Reveal } from '@/components/ui/Reveal'
import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { cn } from '@/lib/cn'
import { faq, links } from '@/lib/content'

export function Faq() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <Section id="faq">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-4">
          <SectionHeading id="faq" layout="stacked" title={faq.title} description={faq.description}>
            <div className="mt-8">
              <Button href={links.demo} variant="secondary">
                Contact sales
              </Button>
            </div>
          </SectionHeading>
        </div>

        <Reveal delay={0.1} className="lg:col-span-8">
          <div className="border-t border-line">
            {faq.items.map((item, i) => {
              const isOpen = open === i
              return (
                <div key={item.question} className="border-b border-line">
                  <h3>
                    <button
                      type="button"
                      id={`faq-button-${i}`}
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${i}`}
                      onClick={() => setOpen(isOpen ? null : i)}
                      className="flex w-full items-center justify-between gap-6 py-5 text-left text-lg font-medium tracking-tight transition-colors duration-200 hover:text-accent-strong"
                    >
                      {item.question}
                      <Plus
                        className={cn('size-5 shrink-0 text-muted transition-transform duration-300', isOpen && 'rotate-45')}
                        aria-hidden="true"
                      />
                    </button>
                  </h3>
                  <AnimatePresence initial={false}>
                    {isOpen ? (
                      <motion.div
                        id={`faq-panel-${i}`}
                        role="region"
                        aria-labelledby={`faq-button-${i}`}
                        className="overflow-hidden"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      >
                        <p className="max-w-2xl pb-6 text-[16px] leading-relaxed text-muted">{item.answer}</p>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </div>
              )
            })}
          </div>
        </Reveal>
      </div>
    </Section>
  )
}
