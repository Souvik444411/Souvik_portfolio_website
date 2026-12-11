# Souvik Chowdhury — Personal Portfolio Website

> **Technology Entrepreneur | Engineer | Business Innovator**  
> *Engineering Possibilities. Building Enterprises. Redefining the Future.*

A modern, responsive personal portfolio built with **React 19**, **Vite 8**, **JavaScript (JSX)**, **Tailwind CSS v4**, **Framer Motion**, and **Lucide React**. Designed with a deep black/charcoal futuristic aesthetic, electric-blue and subtle-violet accents, glassmorphic surfaces, and a modular data-driven architecture.

---

## Architecture & Data Flow

```mermaid
flowchart LR
    D["src/data/*.js<br/>(Structured Content)"] --> S["src/sections/*.jsx<br/>(Page Sections)"]
    UI["src/components/ui/*.jsx<br/>(Button, Card, Badge, Counter)"] --> S
    L["src/components/layout/*.jsx<br/>(Navbar, Footer, SectionWrapper)"] --> APP["src/App.jsx<br/>(MotionConfig Shell)"]
    FX["src/components/effects/*.jsx<br/>(ScrollProgress, CursorGlow)"] --> APP
    H["src/hooks/*.js<br/>(useScrolled, useScrollSpy)"] --> L
    S --> APP
```

---

## Animation & Interaction Pipeline

```mermaid
flowchart TD
    RM["MotionConfig reducedMotion='user'"] --> HERO["HeroSection<br/>Staggered Entrance + Scroll Parallax"]
    RM --> NAV["Navbar<br/>Transparent-to-Glass + layoutId Pill"]
    RM --> TIMELINE["Education & Journey Timelines<br/>useScroll + useTransform Spine"]
    RM --> CARDS["Ventures & Projects<br/>Interactive Hover Lift & Expandable Cards"]
    RM --> COUNTERS["Learning & Recognition<br/>useInView Animated Number Counters"]
    RM --> CURSOR["Desktop CursorGlow<br/>pointer:fine + useSpring Spotlight"]
```

---

## Portfolio Sections

| Section | Anchor | Highlights |
| --- | --- | --- |
| **Hero** | `#home` | Positioning, tagline, location indicator, CTAs, social links & animated orbital visual |
| **About Me** | `#about` | Editorial biography & 4 core highlights |
| **Education** | `#education` | Vertical timeline covering UEM Jaipur (B.Tech CSE AI & ML) and schooling |
| **Professional Journey** | `#journey` | Interactive filterable milestone timeline with scroll-animated connecting line |
| **Technical Expertise** | `#expertise` | 9 technology categories with domain filters (no arbitrary skill ratings) |
| **Business Ventures** | `#ventures` | AscelStack, Chowdhury And Co., AQUALIS PURE, and VIRTUX GAMING HUB |
| **Featured Projects** | `#projects` | Prominent AI Sign Gesture Recognition System & 5 live web platforms |
| **Projects in Development & Concepts** | `#projects-roadmap` | Expandable roadmap cards separating SURAKSHA from planned concepts |
| **Leadership & Community** | `#leadership` | UEM Jaipur Toastmasters Club, The Speech Society, and ACM UEM Jaipur |
| **Achievements & Learning** | `#learning` | Animated counters (`15+`, `10/10`, `107+`) & continuous learning platforms |
| **Beyond Technology** | `#beyond` | Personal interests, business mindset & languages (`Bengali`, `English`, `Hindi`) |
| **Contact** | `#contact` | Direct contact cards, social links & validated email-draft contact form |

---

## Project Structure

```text
├── public/
│   └── favicon.svg                 # SC monogram favicon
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
│   ├── index.css                   # Tailwind v4 theme tokens & utilities
│   └── main.jsx                    # Entry point
├── index.html                      # SEO, Open Graph & font configuration
└── vite.config.js                  # Vite + Tailwind v4 + vendor chunking
```

---

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Start local development server
npm run dev

# 3. Lint all source files
npm run lint

# 4. Build production bundle
npm run build

# 5. Preview production build locally
npm run preview
```

---

## License Recommendation

Because this repository contains both **reusable React/Tailwind code** and **personal portfolio content** (biography, ventures, and contact details), consider one of these two options:
- **Code Open-Source (MIT License)** + **Content Reserved**: Add an `MIT` `LICENSE` for the codebase while noting that personal biography, branding, and venture details remain copyright © Souvik Chowdhury.
- **All Rights Reserved (Private / Personal Portfolio)**: Keep the repository without an open-source license if you do not want others reusing the codebase or design.
