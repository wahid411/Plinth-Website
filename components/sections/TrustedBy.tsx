import { Star } from 'lucide-react'
import { Container } from '@/components/ui/Container'
import { Reveal } from '@/components/ui/Reveal'
import { cn } from '@/lib/cn'
import { trustedBy } from '@/lib/content'
import type { GlyphKind } from '@/lib/content'

function Glyph({ kind }: { kind: GlyphKind }) {
  const common = 'size-5 shrink-0'
  switch (kind) {
    case 'circle':
      return (
        <svg viewBox="0 0 20 20" className={common} aria-hidden="true">
          <circle cx="10" cy="10" r="8" className="fill-current" />
        </svg>
      )
    case 'triangle':
      return (
        <svg viewBox="0 0 20 20" className={common} aria-hidden="true">
          <path d="M10 2.5 18 17H2z" className="fill-current" />
        </svg>
      )
    case 'square':
      return (
        <svg viewBox="0 0 20 20" className={common} aria-hidden="true">
          <rect x="3" y="3" width="14" height="14" rx="2" className="fill-current" />
        </svg>
      )
    case 'diamond':
      return (
        <svg viewBox="0 0 20 20" className={common} aria-hidden="true">
          <path d="M10 1.5 18.5 10 10 18.5 1.5 10z" className="fill-current" />
        </svg>
      )
    case 'bars':
      return (
        <svg viewBox="0 0 20 20" className={common} aria-hidden="true">
          <rect x="2" y="9" width="4" height="9" rx="1" className="fill-current" />
          <rect x="8" y="4" width="4" height="14" rx="1" className="fill-current" />
          <rect x="14" y="12" width="4" height="6" rx="1" className="fill-current" />
        </svg>
      )
    default:
      return (
        <svg viewBox="0 0 20 20" className={common} aria-hidden="true">
          <circle cx="10" cy="10" r="7" fill="none" className="stroke-current" strokeWidth="3" />
        </svg>
      )
  }
}

export function TrustedBy() {
  return (
    <section aria-label="Customers" className="border-y border-line bg-white py-12 md:py-14">
      <Container>
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-4">
            <p className="max-w-sm text-base font-medium leading-snug text-ink">{trustedBy.title}</p>
            <div className="mt-3 flex items-center gap-2 text-sm text-muted">
              <span className="flex" aria-hidden="true">
                {Array.from({ length: 5 }, (_, i) => (
                  <Star key={i} className="size-4 fill-ink text-ink" />
                ))}
              </span>
              <span>
                {trustedBy.rating.score} from {trustedBy.rating.reviews} reviews
              </span>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-8">
            <ul className="grid grid-cols-2 gap-x-6 gap-y-6 sm:grid-cols-3 lg:grid-cols-3 xl:grid-cols-6">
              {trustedBy.companies.map((company) => (
                <li
                  key={company.name}
                  className="flex items-center gap-2 text-ink/55 transition-colors duration-200 hover:text-ink"
                >
                  <Glyph kind={company.glyph} />
                  <span className={cn('text-lg', company.className)}>{company.name}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}
