'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'
import { Logo } from '@/components/ui/Logo'
import { useActiveSection } from '@/hooks/useActiveSection'
import { cn } from '@/lib/cn'
import { links, navLinks } from '@/lib/content'

const watchedIds = navLinks.map((link) => link.id)

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const active = useActiveSection(watchedIds)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open])

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300',
        scrolled || open ? 'border-line bg-white/90 backdrop-blur-md' : 'border-transparent bg-transparent',
      )}
    >
      <Container className={cn('flex items-center justify-between gap-6 transition-[height] duration-300', scrolled ? 'h-14' : 'h-16')}>
        <Logo />

        <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={link.href}
              aria-current={active === link.id ? 'true' : undefined}
              className={cn(
                'rounded-control px-3 py-2 text-sm font-medium transition-colors duration-200',
                active === link.id ? 'bg-wash-deep text-ink' : 'text-ink-soft hover:bg-wash-deep hover:text-ink',
              )}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <Button href={links.login} variant="ghost">
            Log in
          </Button>
          <Button href={links.trial}>Start free trial</Button>
        </div>

        <button
          type="button"
          className="inline-flex size-10 items-center justify-center rounded-control text-ink hover:bg-wash-deep md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
        </button>
      </Container>

      <AnimatePresence initial={false}>
        {open ? (
          <motion.div
            id="mobile-menu"
            className="overflow-hidden border-t border-line bg-white md:hidden"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          >
            <Container className="py-4">
              <nav aria-label="Mobile" className="flex flex-col">
                {navLinks.map((link) => (
                  <a
                    key={link.id}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="rounded-control px-3 py-3 text-base font-medium text-ink-soft hover:bg-wash-deep hover:text-ink"
                  >
                    {link.label}
                  </a>
                ))}
              </nav>
              <div className="mt-3 grid gap-2 border-t border-line pt-4">
                <Button href={links.login} variant="secondary" onClick={() => setOpen(false)}>
                  Log in
                </Button>
                <Button href={links.trial} onClick={() => setOpen(false)}>
                  Start free trial
                </Button>
              </div>
            </Container>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  )
}
