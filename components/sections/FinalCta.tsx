import { Button } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'
import { Reveal } from '@/components/ui/Reveal'
import { finalCta, links } from '@/lib/content'

export function FinalCta() {
  return (
    <section id="cta" aria-labelledby="cta-title" className="bg-white pb-20 md:pb-28">
      <Container>
        <Reveal>
          <div className="grid items-end gap-8 rounded-card bg-ink px-6 py-14 text-white sm:px-12 sm:py-16 lg:grid-cols-12 lg:gap-12 lg:px-16 lg:py-20">
            <h2
              id="cta-title"
              className="text-balance text-4xl font-semibold leading-[1.05] tracking-display sm:text-5xl lg:col-span-7"
            >
              {finalCta.title}
            </h2>
            <div className="lg:col-span-5">
              <p className="text-lg leading-relaxed text-white/70">{finalCta.description}</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button href={links.trial} variant="inverse" size="lg">
                  Start free trial
                </Button>
                <Button href={links.demo} variant="outlineInverse" size="lg">
                  Book a demo
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
