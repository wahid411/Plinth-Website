import { Container } from '@/components/ui/Container'
import { Logo } from '@/components/ui/Logo'
import { footer } from '@/lib/content'

const socialClass =
  'inline-flex size-9 items-center justify-center rounded-control border border-line text-ink-soft transition-colors duration-200 hover:border-line-strong hover:bg-white hover:text-ink'

function SocialLinks() {
  return (
    <ul className="flex gap-2">
      <li>
        <a href="#top" className={socialClass} aria-label="Plinth on X">
          <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <path d="M5 4.5 19 19.5M19 4.5 5 19.5" />
          </svg>
        </a>
      </li>
      <li>
        <a href="#top" className={socialClass} aria-label="Plinth on LinkedIn">
          <svg viewBox="0 0 24 24" className="size-4" aria-hidden="true">
            <rect x="2" y="2" width="20" height="20" rx="4" className="fill-current" />
            <text x="12" y="17" textAnchor="middle" fontSize="12" fontWeight="700" className="fill-white">
              in
            </text>
          </svg>
        </a>
      </li>
      <li>
        <a href="#top" className={socialClass} aria-label="Plinth on YouTube">
          <svg viewBox="0 0 24 24" className="size-4" aria-hidden="true">
            <rect x="2" y="5" width="20" height="14" rx="4" className="fill-current" />
            <path d="M10 9.2v5.6l4.8-2.8z" className="fill-white" />
          </svg>
        </a>
      </li>
    </ul>
  )
}

export function Footer() {
  return (
    <footer id="resources" aria-label="Site footer" className="border-t border-line bg-wash pt-16">
      <Container>
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo />
            <p className="mt-4 max-w-xs text-[15px] leading-relaxed text-muted">{footer.blurb}</p>
            <p className="mt-6 flex items-center gap-2 text-sm text-ink-soft">
              <span className="size-2 rounded-full bg-accent" aria-hidden="true" />
              All systems operational
            </p>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-8">
            {footer.columns.map((column) => (
              <div key={column.title}>
                <h2 className="text-sm font-semibold">{column.title}</h2>
                <ul className="mt-4 space-y-3 text-sm">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <a href={link.href} className="text-muted transition-colors duration-200 hover:text-ink">
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="mt-14 flex flex-col gap-5 border-t border-line py-6 text-sm text-muted md:flex-row md:items-center md:justify-between">
          <p>&copy; {new Date().getFullYear()} Plinth, Inc. All rights reserved.</p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {footer.legal.map((link) => (
              <li key={link.label}>
                <a href={link.href} className="transition-colors duration-200 hover:text-ink">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <SocialLinks />
        </div>
      </Container>
    </footer>
  )
}
