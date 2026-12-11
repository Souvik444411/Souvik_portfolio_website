import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Mail,
  MapPin,
  MessageCircle,
  Send,
} from 'lucide-react'
import { GitHubIcon, LinkedInIcon } from '@/assets/SocialIcons'
import { SectionWrapper } from '@/components/layout/SectionWrapper'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { CONTACT_DATA } from '@/data/contact'
import { PROFILE } from '@/data/profile'
import { MOTION_EASE, MOTION_VIEWPORT } from '@/data/theme'

const CARD_ICONS = {
  Mail,
  MessageCircle,
  MapPin,
}

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validateForm(values) {
  const errors = {}
  if (!values.name.trim()) {
    errors.name = 'Please enter your name.'
  }
  if (!values.email.trim()) {
    errors.email = 'Please enter your email address.'
  } else if (!EMAIL_REGEX.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.'
  }
  if (!values.subject.trim()) {
    errors.subject = 'Please enter a subject.'
  }
  if (!values.message.trim() || values.message.trim().length < 10) {
    errors.message = 'Please enter a message of at least 10 characters.'
  }
  return errors
}

export function ContactSection() {
  const [form, setForm] = useState(INITIAL_FORM)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState(null)
  const prefersReducedMotion = useReducedMotion()

  const handleChange = (field) => (event) => {
    const value = event.target.value
    setForm((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }))
    }
    if (status) {
      setStatus(null)
    }
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const validationErrors = validateForm(form)

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      setStatus({
        type: 'error',
        text: 'Please review the highlighted fields before continuing.',
      })
      return
    }

    const mailtoSubject = encodeURIComponent(form.subject.trim())
    const mailtoBody = encodeURIComponent(
      `Name: ${form.name.trim()}\nEmail: ${form.email.trim()}\n\n${form.message.trim()}`,
    )
    const mailtoUrl = `mailto:${PROFILE.contact.ascelstackEmail}?subject=${mailtoSubject}&body=${mailtoBody}`

    window.location.href = mailtoUrl

    setStatus({
      type: 'success',
      text: `Your email client has been opened with a pre-filled draft to ${PROFILE.contact.ascelstackEmail}. No backend server is connected, so please send the draft from your mail app or reach out directly via WhatsApp.`,
    })
  }

  const inputBaseClass =
    'w-full rounded-xl border bg-white/[0.03] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 transition-colors focus:outline-none focus:ring-2'

  return (
    <SectionWrapper id="contact" withDivider={false}>
      <SectionHeading
        eyebrow={CONTACT_DATA.eyebrow}
        title={CONTACT_DATA.title}
        description={CONTACT_DATA.description}
      />

      <div className="mt-12 grid gap-8 lg:grid-cols-12">
        {/* Left Column — Contact Information Cards & Socials */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={MOTION_VIEWPORT}
          transition={{ duration: 0.45, ease: MOTION_EASE }}
          className="space-y-4 lg:col-span-5"
        >
          {CONTACT_DATA.cards.map((card) => {
            const Icon = CARD_ICONS[card.icon] || Mail
            const content = (
              <Card
                interactive={Boolean(card.href)}
                padding="sm"
                className="flex items-center justify-between gap-3"
              >
                <div className="flex min-w-0 items-center gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-blue-400/25 bg-blue-500/10 text-blue-300">
                    <Icon className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-mono text-[11px] tracking-wider text-zinc-500 uppercase">
                      {card.label}
                    </p>
                    <p className="mt-0.5 truncate text-sm font-medium text-zinc-100">
                      {card.value}
                    </p>
                  </div>
                </div>
                {card.href && (
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-zinc-400" />
                )}
              </Card>
            )

            if (!card.href) {
              return <div key={card.id}>{content}</div>
            }

            return (
              <a
                key={card.id}
                href={card.href}
                target={card.external ? '_blank' : undefined}
                rel={card.external ? 'noopener noreferrer' : undefined}
                className="block rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
              >
                {content}
              </a>
            )
          })}

          {/* LinkedIn & GitHub Links */}
          <div className="grid grid-cols-2 gap-3 pt-1">
            {CONTACT_DATA.socials.map((social) => {
              const Icon = social.id === 'linkedin' ? LinkedInIcon : GitHubIcon
              return (
                <a
                  key={social.id}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-panel glass-panel-interactive flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-xs font-medium text-zinc-200 hover:text-white"
                >
                  <Icon className="h-4 w-4 text-blue-400" />
                  <span>{social.label}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-zinc-400" />
                </a>
              )
            })}
          </div>
        </motion.div>

        {/* Right Column — Validated Contact Form */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={MOTION_VIEWPORT}
          transition={{ duration: 0.45, delay: 0.08, ease: MOTION_EASE }}
          className="lg:col-span-7"
        >
          <Card padding="lg">
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-xs font-medium text-zinc-300"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={form.name}
                    onChange={handleChange('name')}
                    placeholder="Your name"
                    aria-invalid={Boolean(errors.name)}
                    className={`${inputBaseClass} ${
                      errors.name
                        ? 'border-rose-400/60 focus:ring-rose-400/30'
                        : 'border-white/10 focus:border-blue-400/50 focus:ring-blue-400/20'
                    }`}
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-xs text-rose-400">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-xs font-medium text-zinc-300"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange('email')}
                    placeholder="you@example.com"
                    aria-invalid={Boolean(errors.email)}
                    className={`${inputBaseClass} ${
                      errors.email
                        ? 'border-rose-400/60 focus:ring-rose-400/30'
                        : 'border-white/10 focus:border-blue-400/50 focus:ring-blue-400/20'
                    }`}
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-rose-400">{errors.email}</p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-1.5 block text-xs font-medium text-zinc-300"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={form.subject}
                  onChange={handleChange('subject')}
                  placeholder="Project inquiry, collaboration, or advisory"
                  aria-invalid={Boolean(errors.subject)}
                  className={`${inputBaseClass} ${
                    errors.subject
                      ? 'border-rose-400/60 focus:ring-rose-400/30'
                      : 'border-white/10 focus:border-blue-400/50 focus:ring-blue-400/20'
                  }`}
                />
                {errors.subject && (
                  <p className="mt-1.5 text-xs text-rose-400">{errors.subject}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-xs font-medium text-zinc-300"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  value={form.message}
                  onChange={handleChange('message')}
                  placeholder="Share details about your idea, timeline, or how we can collaborate..."
                  aria-invalid={Boolean(errors.message)}
                  className={`${inputBaseClass} resize-y ${
                    errors.message
                      ? 'border-rose-400/60 focus:ring-rose-400/30'
                      : 'border-white/10 focus:border-blue-400/50 focus:ring-blue-400/20'
                  }`}
                />
                {errors.message && (
                  <p className="mt-1.5 text-xs text-rose-400">{errors.message}</p>
                )}
              </div>

              {status && (
                <div
                  role="status"
                  className={`flex items-start gap-2.5 rounded-xl border p-3.5 text-xs leading-relaxed ${
                    status.type === 'success'
                      ? 'border-emerald-400/30 bg-emerald-500/10 text-emerald-200'
                      : 'border-rose-400/30 bg-rose-500/10 text-rose-200'
                  }`}
                >
                  {status.type === 'success' ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  ) : (
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
                  )}
                  <p>{status.text}</p>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <p className="text-xs text-zinc-500">
                  Opens a pre-filled email draft to {PROFILE.contact.ascelstackEmail}
                </p>
                <Button type="submit" variant="primary" size="lg">
                  <Send className="h-4 w-4" />
                  Draft Email Message
                </Button>
              </div>
            </form>
          </Card>
        </motion.div>
      </div>
    </SectionWrapper>
  )
}
