import { MotionConfig } from 'framer-motion'
import { CursorGlow } from '@/components/effects/CursorGlow'
import { ScrollProgress } from '@/components/effects/ScrollProgress'
import { Footer } from '@/components/layout/Footer'
import { Navbar } from '@/components/layout/Navbar'
import { AboutSection } from '@/sections/AboutSection'
import { BeyondSection } from '@/sections/BeyondSection'
import { ContactSection } from '@/sections/ContactSection'
import { EducationSection } from '@/sections/EducationSection'
import { ExpertiseSection } from '@/sections/ExpertiseSection'
import { HeroSection } from '@/sections/HeroSection'
import { JourneySection } from '@/sections/JourneySection'
import { LeadershipSection } from '@/sections/LeadershipSection'
import { LearningSection } from '@/sections/LearningSection'
import { ProjectsSection } from '@/sections/ProjectsSection'
import { UpcomingProjectsSection } from '@/sections/UpcomingProjectsSection'
import { VenturesSection } from '@/sections/VenturesSection'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="relative flex min-h-screen flex-col bg-[#050508] text-slate-50">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-xl focus:border focus:border-blue-400/50 focus:bg-[#0b0c12] focus:px-4 focus:py-2 focus:text-xs focus:font-medium focus:text-white focus:shadow-lg"
        >
          Skip to main content
        </a>
        <ScrollProgress />
        <CursorGlow />
        <Navbar />
        <main id="main-content" className="flex-1">
          <HeroSection />
          <AboutSection />
          <EducationSection />
          <JourneySection />
          <ExpertiseSection />
          <VenturesSection />
          <ProjectsSection />
          <UpcomingProjectsSection />
          <LeadershipSection />
          <LearningSection />
          <BeyondSection />
          <ContactSection />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  )
}
