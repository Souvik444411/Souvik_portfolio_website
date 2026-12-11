<div align="center">

<!-- Animated Futuristic Header Banner -->
<img src="https://capsule-render.vercel.app/api?type=waving&color=0:050508,45:1e3a8a,100:6d28d9&height=210&section=header&text=SOUVIK%20CHOWDHURY&fontSize=46&fontColor=f8fafc&fontAlignY=38&desc=Technology%20Entrepreneur%20%7C%20Engineer%20%7C%20Business%20Innovator&descAlignY=58&descSize=16&animation=fadeIn" width="100%" alt="Souvik Chowdhury Portfolio Banner" />

<!-- Animated Typing Tagline -->
<a href="https://souvikchowdhury.ascelstack.com">
  <img src="https://readme-typing-svg.demolab.com?font=Space+Grotesk&weight=600&size=20&duration=3000&pause=1200&color=60A5FA&center=true&vCenter=true&width=720&lines=Engineering+Possibilities.+Building+Enterprises.+Redefining+the+Future.;Co-Founder+%26+CFO+%40+AscelStack+%7C+B.Tech+CSE+(AI+%26+ML);Full-Stack+Systems+%E2%80%A2+AI+%26+Computer+Vision+%E2%80%A2+Web3" alt="Animated Tagline" />
</a>

<br />

![React](https://img.shields.io/badge/React-19-050508?style=for-the-badge&logo=react&logoColor=60A5FA)
![Vite](https://img.shields.io/badge/Vite-8-050508?style=for-the-badge&logo=vite&logoColor=A78BFA)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-050508?style=for-the-badge&logo=tailwindcss&logoColor=38BDF8)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-Animated-050508?style=for-the-badge&logo=framer&logoColor=FFFFFF)
![JavaScript](https://img.shields.io/badge/JavaScript-JSX-050508?style=for-the-badge&logo=javascript&logoColor=FACC15)

<br />

[**Live Portfolio**](https://souvikchowdhury.ascelstack.com) · [**LinkedIn**](https://www.linkedin.com/in/souvik-chowdhury444411/) · [**GitHub**](https://github.com/Souvik444411) · [**Email**](mailto:souvikchowdhury@ascelstack.com)

</div>

---

## System Overview

A dark, futuristic personal portfolio engineered for **Souvik Chowdhury** using **React 19**, **Vite 8**, **JavaScript (JSX)**, **Tailwind CSS v4**, **Framer Motion**, and **Lucide React**. Inspired by the structured executive technology aesthetic of **AscelStack**, the interface combines deep black/charcoal glassmorphic surfaces with electric-blue and subtle-violet lighting, scroll-linked motion, and a strictly modular data-driven architecture.

---

## Architecture & Data Pipeline

```mermaid
flowchart LR
    subgraph DATA["Data Layer · src/data/"]
        D1["profile.js · navigation.js"]
        D2["about.js · education.js · journey.js"]
        D3["expertise.js · ventures.js · projects.js"]
        D4["upcomingProjects.js · leadership.js · learning.js"]
        D5["beyond.js · contact.js · theme.js"]
    end

    subgraph CORE["Reusable UI & Hooks"]
        UI["src/components/ui/<br/>Button · Card · Badge · AnimatedCounter"]
        LAY["src/components/layout/<br/>Navbar · Footer · SectionWrapper"]
        FX["src/components/effects/<br/>ScrollProgress · CursorGlow"]
        HK["src/hooks/<br/>useScrolled · useScrollSpy"]
    end

    subgraph VIEW["Sections & Shell"]
        SEC["src/sections/*.jsx<br/>(12 Modular Sections)"]
        APP["src/App.jsx<br/>MotionConfig + Root Layout"]
    end

    DATA --> SEC
    UI --> SEC
    HK --> LAY
    LAY --> APP
    FX --> APP
    SEC --> APP
```

---

## Futuristic Motion & Interaction Flow

```mermaid
sequenceDiagram
    autonumber
    actor User
    participant Browser as Viewport & Pointer
    participant Motion as Framer Motion Engine
    participant UI as Portfolio Interface

    User->>Browser: Loads Portfolio
    Browser->>Motion: Check prefers-reduced-motion
    Motion->>UI: Render Hero Stagger + Orbital Tech Rings
    User->>Browser: Scrolls Page
    Browser->>Motion: scrollYProgress & IntersectionObserver
    Motion->>UI: Animate Top ScrollProgress + Timeline Spines
    Motion->>UI: Update Navbar Active Pill (layoutId)
    Motion->>UI: Trigger AnimatedCounters & Section Reveals
    User->>Browser: Moves Desktop Pointer
    Browser->>Motion: pointermove (useMotionValue + useSpring)
    Motion->>UI: Update Ambient CursorGlow (Zero Re-renders)
```

---

## Interactive Section Telemetry

| # | Section | Anchor | Key Interactive Features |
| :---: | --- | --- | --- |
| 01 | **Hero** | `#home` | Staggered entrance, scroll-linked orbital parallax, ambient glows, portrait placeholder |
| 02 | **About Me** | `#about` | Editorial two-column bio + 4 core highlight cards |
| 03 | **Education** | `#education` | Scroll-animated vertical gradient timeline (`UEM Jaipur` & schooling) |
| 04 | **Professional Journey** | `#journey` | Category-filterable milestone timeline with animated spine & active nodes |
| 05 | **Technical Expertise** | `#expertise` | 9 domain cards with interactive category tabs (no arbitrary skill ratings) |
| 06 | **Business Ventures** | `#ventures` | Distinct venture cards (`AscelStack`, `Chowdhury And Co.`, `AQUALIS PURE`, `VIRTUX`) |
| 07 | **Featured Projects** | `#projects` | Prominent AI Sign Gesture Recognition HUD preview + 5 live website cards |
| 08 | **Projects in Development** | `#projects-roadmap` | Expandable accordion cards separating `SURAKSHA` from planned concepts |
| 09 | **Leadership & Community** | `#leadership` | Interactive Toastmasters executive timeline + Speech Society & ACM cards |
| 10 | **Learning & Recognition** | `#learning` | Scroll-triggered animated counters (`15+`, `10/10`, `107+`) & learning platforms |
| 11 | **Beyond Technology** | `#beyond` | Editorial reflection, 8 interest cards & spoken languages |
| 12 | **Contact** | `#contact` | Direct contact cards, social links & validated email-draft form |

---

## Folder Structure

```text
├── public/
│   └── favicon.svg                 # Custom SC monogram favicon
├── src/
│   ├── assets/                     # BrandMark & SocialIcons SVGs
│   ├── components/
│   │   ├── effects/                # ScrollProgress & desktop CursorGlow
│   │   ├── hero/                   # TechOrbVisual orbital graphic
│   │   ├── layout/                 # Navbar, Footer, SectionWrapper
│   │   ├── projects/               # AiProjectPreview & WebProjectPreview
│   │   └── ui/                     # AnimatedCounter, Badge, Button, Card, Container, Divider, SectionHeading, SocialLinks
│   ├── data/                       # Separated JS content & theme modules
│   ├── hooks/                      # useScrolled & useScrollSpy
│   ├── sections/                   # Modular React section components
│   ├── App.jsx                     # Root application shell
│   ├── index.css                   # Tailwind v4 theme tokens & glass utilities
│   └── main.jsx                    # Entry point
├── index.html                      # SEO, Open Graph & font configuration
└── vite.config.js                  # Vite + Tailwind v4 + vendor chunking
```

---

## Local Development & Build

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Lint codebase (oxlint)
npm run lint

# Build optimized production bundle
npm run build

# Preview production build
npm run preview
```

---

## License Recommendation

- **Code Open-Source (MIT)** + **Content Reserved**: Ideal if you want others to learn from the React + Tailwind + Framer Motion architecture while keeping your personal biography, ventures, and branding copyright © **Souvik Chowdhury**.
- **Private / All Rights Reserved**: Omit an open-source `LICENSE` file if you prefer to reserve all rights to both code and content.

<div align="center">
  <img src="https://capsule-render.vercel.app/api?type=waving&color=0:6d28d9,55:1e3a8a,100:050508&height=110&section=footer" width="100%" alt="Footer Wave" />
</div>
