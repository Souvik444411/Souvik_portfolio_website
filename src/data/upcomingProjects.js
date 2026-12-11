export const UPCOMING_PROJECTS_DATA = {
  eyebrow: '06B / Roadmap & R&D',
  title: 'Projects in Development & Concepts',
  description:
    'Active product development and early-stage architectural concepts—clearly separated from completed and live releases.',
  inDevelopment: [
    {
      id: 'suraksha',
      title: 'SURAKSHA',
      subtitle: "Women's Safety Initiative",
      stage: 'In Development',
      stageTone: 'electric',
      summary:
        "Women's safety initiative. Planned web and mobile application with SOS alerts, trusted-contact notifications, live location sharing and emergency assistance.",
      plannedFeatures: [
        'SOS alerts',
        'Trusted-contact notifications',
        'Live location sharing',
        'Emergency helpline integration',
        'Safety maps',
        'Emergency management dashboard',
      ],
      targetPlatform: 'Combined Web & Mobile Application',
      icon: 'ShieldAlert',
    },
  ],
  concepts: [
    {
      id: 'gaming-cafe-platform',
      title: 'Gaming Café Management & Booking Platform',
      subtitle: 'Operations & Reservation Concept',
      stage: 'Concept',
      stageTone: 'violet',
      summary:
        'Concept involving gaming reservations, session tracking, QR-based table identification and digital food ordering.',
      plannedFeatures: [
        'PC and PS5 reservations',
        'Table booking & QR-based table identification',
        'Real-time session tracking',
        'Digital food ordering & online menu',
        'Customer feedback & pricing/service info',
      ],
      targetPlatform: 'Web Management & Customer Portal',
      icon: 'Gamepad2',
    },
    {
      id: 'business-productivity-saas',
      title: 'Business & Productivity Tools SaaS',
      subtitle: 'Utility Suite Concept',
      stage: 'Concept',
      stageTone: 'violet',
      summary:
        'Concept for cheque printing, invoice generation, quotation maker, letterhead generator, résumé builder and PDF utilities.',
      plannedFeatures: [
        'Cheque printing & invoice generation',
        'Quotation maker & letterhead generator',
        'Email templates & résumé builder',
        'PDF utilities',
      ],
      targetPlatform: 'SaaS Web Application',
      icon: 'FileSpreadsheet',
    },
    {
      id: 'toastmasters-club-website',
      title: 'Toastmasters Club Website',
      subtitle: 'Community Web Initiative',
      stage: 'Planned Initiative',
      stageTone: 'neutral',
      summary:
        'Planned website initiative for club information, members, achievements and meeting details.',
      plannedFeatures: [
        'Home, About & Achievements',
        'Executive Committee & Members',
        'Memories, Meeting Details & Location',
      ],
      targetPlatform: 'Next.js · Tailwind CSS · Vercel (Discussed)',
      icon: 'Globe',
    },
  ],
}
