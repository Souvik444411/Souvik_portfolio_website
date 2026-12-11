import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUp, Mail } from 'lucide-react'
import { BrandMark } from '@/assets/BrandMark'
import { GitHubIcon, InstagramIcon, LinkedInIcon } from '@/assets/SocialIcons'
import { Container } from '@/components/ui/Container'
import { Divider } from '@/components/ui/Divider'
import { CONTACT_NAV_ITEM, NAV_ITEMS } from '@/data/navigation'
import { PROFILE } from '@/data/profile'

const CURRENT_YEAR = new Date().getFullYear()

const SOCIAL_LINKS = [
  {
    label: 'LinkedIn',
    href: PROFILE.contact.linkedin,
    icon: LinkedInIcon,
  },
  {
    label: 'GitHub',
    href: PROFILE.contact.github,
    icon: GitHubIcon,
  },
  {
    label: 'Instagram',
    href: PROFILE.contact.instagram,
    icon: InstagramIcon,
  },
  {
    label: 'Email',
    href: `mailto:${PROFILE.contact.ascelstackEmail}`,
    icon: Mail,
  },
]

const FOOTER_LINKS = [...NAV_ITEMS, CONTACT_NAV_ITEM]

export function Footer() {
  const prefersReducedMotion = useReducedMotion()

  const handleBackToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    })
  }

  return (
    <footer className="bg-[#050508] pb-12 pt-4">
      <Container>
        <Divider className="mb-10 opacity-60" />

        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Brand & Tagline */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <BrandMark className="h-9 w-9 shrink-0" />
              <div>
                <p className="font-display text-base font-semibold tracking-tight text-white">
                  {PROFILE.name}
                </p>
                <p className="text-xs text-zinc-400">{PROFILE.location}</p>
              </div>
            </div>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-zinc-400">
              {PROFILE.headlineTagline}
            </p>
          </div>

          {/* Navigation Shortcuts */}
          <div className="lg:col-span-4">
            <p className="font-mono text-[11px] tracking-wider text-zinc-500 uppercase">
              Navigation
            </p>
            <ul className="mt-3 grid grid-cols-2 gap-x-6 gap-y-2 sm:grid-cols-3 lg:grid-cols-2">
              {FOOTER_LINKS.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className="text-xs font-medium text-zinc-400 transition-colors hover:text-white"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Socials & Back to Top */}
          <div className="flex flex-col justify-between gap-4 lg:col-span-3 lg:items-end">
            <div className="flex items-center gap-2">
              {SOCIAL_LINKS.map((item) => {
                const Icon = item.icon
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    target={item.href.startsWith('http') ? '_blank' : undefined}
                    rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    aria-label={item.label}
                    title={item.label}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-zinc-400 transition-all duration-200 hover:border-blue-400/35 hover:bg-blue-500/10 hover:text-white"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                )
              })}
            </div>

            <motion.button
              type="button"
              onClick={handleBackToTop}
              whileHover={prefersReducedMotion ? undefined : { y: -2 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
              className="inline-flex w-fit cursor-pointer items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-xs font-medium text-zinc-300 transition-colors hover:border-blue-400/35 hover:bg-blue-500/10 hover:text-white"
            >
              <ArrowUp className="h-3.5 w-3.5 text-blue-400" />
              <span>Back to Top</span>
            </motion.button>
          </div>
        </div>

        {/* Copyright Row */}
        <div className="mt-10 flex flex-col justify-between gap-2 border-t border-white/[0.06] pt-6 text-xs text-zinc-500 sm:flex-row sm:items-center">
          <p>
            &copy; {CURRENT_YEAR} {PROFILE.name}. All rights reserved.
          </p>
          <p className="font-mono text-[11px] text-zinc-500">
            {PROFILE.contact.ascelstackEmail}
          </p>
        </div>
      </Container>
    </footer>
  )
}
