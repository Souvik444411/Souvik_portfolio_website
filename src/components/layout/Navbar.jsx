import { useMemo, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { BrandMark } from '@/assets/BrandMark'
import { Container } from '@/components/ui/Container'
import { CONTACT_NAV_ITEM, NAV_ITEMS } from '@/data/navigation'
import { PROFILE } from '@/data/profile'
import { MOTION_EASE } from '@/data/theme'
import { useScrolled } from '@/hooks/useScrolled'
import { useScrollSpy } from '@/hooks/useScrollSpy'

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const isScrolled = useScrolled(16)
  const prefersReducedMotion = useReducedMotion()

  const sectionIds = useMemo(
    () => [...NAV_ITEMS.map((item) => item.id), CONTACT_NAV_ITEM.id],
    [],
  )
  const activeId = useScrollSpy(sectionIds, 'home')

  const handleNavClick = (event, href) => {
    const targetId = href.replace('#', '')
    const target = document.getElementById(targetId)
    if (target) {
      event.preventDefault()
      target.scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
        block: 'start',
      })
      window.history.replaceState(null, '', href)
    }
    setMobileOpen(false)
  }

  const isContactActive = activeId === CONTACT_NAV_ITEM.id

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'border-b border-white/[0.08] bg-[#050508]/80 shadow-[0_10px_36px_-10px_rgba(0,0,0,0.6)] backdrop-blur-xl'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <Container>
        <nav
          className="flex h-16 items-center justify-between gap-4 sm:h-[4.25rem]"
          aria-label="Primary navigation"
        >
          {/* Logo: SC Monogram + Name */}
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, '#home')}
            className="group flex items-center gap-2.5 rounded-xl py-1 pr-2 text-sm font-semibold tracking-tight text-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
          >
            <BrandMark className="h-8 w-8 shrink-0 transition-transform duration-200 group-hover:scale-105" />
            <span className="font-display text-sm font-semibold tracking-tight text-white/95 transition-colors group-hover:text-white sm:text-[15px]">
              {PROFILE.name}
            </span>
          </a>

          {/* Desktop Navigation Links */}
          <ul className="hidden items-center gap-0.5 rounded-full border border-white/[0.07] bg-white/[0.02] p-1 backdrop-blur-md lg:flex">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id
              return (
                <li key={item.id} className="relative">
                  <a
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href)}
                    className={`relative z-10 block whitespace-nowrap rounded-full px-2.5 py-1.5 text-xs font-medium transition-colors duration-200 xl:px-3 ${
                      isActive ? 'text-white' : 'text-zinc-400 hover:text-zinc-100'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-pill"
                        transition={{ duration: 0.24, ease: MOTION_EASE }}
                        className="absolute inset-0 -z-10 rounded-full border border-blue-400/25 bg-blue-500/15 shadow-[0_0_16px_-4px_rgba(59,130,246,0.45)]"
                      />
                    )}
                    {item.label}
                  </a>
                </li>
              )
            })}
          </ul>

          {/* Right Actions: Highlighted Contact CTA + Mobile Hamburger */}
          <div className="flex items-center gap-2">
            <motion.a
              href={CONTACT_NAV_ITEM.href}
              onClick={(e) => handleNavClick(e, CONTACT_NAV_ITEM.href)}
              whileHover={prefersReducedMotion ? undefined : { y: -1 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
              className={`group hidden items-center gap-1.5 rounded-full border px-4 py-1.5 text-xs font-medium transition-all duration-200 sm:inline-flex ${
                isContactActive
                  ? 'border-blue-400/60 bg-gradient-to-r from-blue-600/35 to-violet-600/30 text-white shadow-[0_0_24px_-4px_rgba(59,130,246,0.65)]'
                  : 'border-blue-400/35 bg-gradient-to-r from-blue-600/20 to-violet-600/15 text-blue-100 shadow-[0_0_20px_-6px_rgba(59,130,246,0.45)] hover:border-blue-400/55 hover:from-blue-600/30 hover:to-violet-600/25 hover:text-white'
              }`}
            >
              <span>{CONTACT_NAV_ITEM.label}</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </motion.a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex h-10 w-10 touch-manipulation items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-zinc-300 transition-colors hover:border-white/20 hover:bg-white/[0.08] hover:text-white lg:hidden"
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-menu"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </nav>
      </Container>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-menu"
            initial={prefersReducedMotion ? false : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: MOTION_EASE }}
            className="overflow-hidden border-t border-white/[0.08] bg-[#050508]/95 backdrop-blur-xl lg:hidden"
          >
            <Container className="py-4">
              <ul className="grid grid-cols-2 gap-1.5">
                {NAV_ITEMS.map((item) => {
                  const isActive = activeId === item.id
                  return (
                    <li key={item.id}>
                      <a
                        href={item.href}
                        onClick={(e) => handleNavClick(e, item.href)}
                        className={`block rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
                          isActive
                            ? 'border border-blue-400/25 bg-blue-500/15 text-white'
                            : 'text-zinc-400 hover:bg-white/[0.04] hover:text-zinc-100'
                        }`}
                      >
                        {item.label}
                      </a>
                    </li>
                  )
                })}
              </ul>

              <div className="mt-3 border-t border-white/[0.06] pt-3">
                <a
                  href={CONTACT_NAV_ITEM.href}
                  onClick={(e) => handleNavClick(e, CONTACT_NAV_ITEM.href)}
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-blue-400/35 bg-gradient-to-r from-blue-600/25 to-violet-600/20 px-4 py-2.5 text-sm font-medium text-white shadow-[0_0_20px_-6px_rgba(59,130,246,0.45)] transition-colors hover:border-blue-400/55"
                >
                  <span>{CONTACT_NAV_ITEM.label}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
