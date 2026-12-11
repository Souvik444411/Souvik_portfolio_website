import { motion, useReducedMotion } from 'framer-motion'
import { Globe } from 'lucide-react'
import { GitHubIcon, InstagramIcon, LinkedInIcon } from '@/assets/SocialIcons'
import { PROFILE } from '@/data/profile'

const HERO_SOCIALS = [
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
    label: 'Portfolio',
    href: PROFILE.portfolioUrl,
    icon: Globe,
  },
]

export function SocialLinks({ className = '' }) {
  const prefersReducedMotion = useReducedMotion()

  return (
    <div className={`flex flex-wrap items-center gap-2.5 ${className}`}>
      {HERO_SOCIALS.map((item) => {
        const Icon = item.icon
        return (
          <motion.a
            key={item.label}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={item.label}
            title={item.label}
            whileHover={prefersReducedMotion ? undefined : { y: -2, scale: 1.04 }}
            whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
            transition={{ duration: 0.16 }}
            className="glass-panel inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-medium text-zinc-300 transition-colors duration-200 hover:border-blue-400/35 hover:text-white hover:shadow-[0_0_20px_-6px_rgba(59,130,246,0.45)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
          >
            <Icon className="h-4 w-4 text-blue-400" />
            <span>{item.label}</span>
          </motion.a>
        )
      })}
    </div>
  )
}
