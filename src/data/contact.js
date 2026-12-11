import { PROFILE } from '@/data/profile'

export const CONTACT_DATA = {
  eyebrow: '10 / Contact',
  title: "Have an Idea? Let's Build Something Meaningful.",
  description:
    'I am always interested in connecting with ambitious people, exploring innovative ideas, discussing technology and collaborating on meaningful projects.',
  cards: [
    {
      id: 'primary-email',
      label: 'Email',
      value: PROFILE.contact.ascelstackEmail,
      href: `mailto:${PROFILE.contact.ascelstackEmail}`,
      icon: 'Mail',
      external: false,
    },
    {
      id: 'alt-email',
      label: 'Alternative Email',
      value: PROFILE.contact.virtuxEmail,
      href: `mailto:${PROFILE.contact.virtuxEmail}`,
      icon: 'Mail',
      external: false,
    },
    {
      id: 'whatsapp',
      label: 'Phone / WhatsApp',
      value: PROFILE.contact.phone,
      href: 'https://wa.me/916294713465',
      icon: 'MessageCircle',
      external: true,
    },
    {
      id: 'location',
      label: 'Location',
      value: PROFILE.location,
      href: null,
      icon: 'MapPin',
      external: false,
    },
  ],
  socials: [
    {
      id: 'linkedin',
      label: 'LinkedIn',
      href: PROFILE.contact.linkedin,
    },
    {
      id: 'github',
      label: 'GitHub',
      href: PROFILE.contact.github,
    },
  ],
}
