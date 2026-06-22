import AnimatedBackground from './components/ui/AnimatedBackground'
import ScrollProgress from './components/ui/ScrollProgress'
import Navbar from './components/ui/Navbar'
import TechMarquee from './components/ui/TechMarquee'

import Hero from './components/sections/Hero'
import Founder from './components/sections/Founder'
import Problem from './components/sections/Problem'
import WhyHowWhat from './components/sections/WhyHowWhat'
import WhatIsCampusCode from './components/sections/WhatIsCampusCode'
import LearningLabs from './components/sections/LearningLabs'
import PlatformJourney from './components/sections/PlatformJourney'
import Features from './components/sections/Features'
import Technology from './components/sections/Technology'
import Comparison from './components/sections/Comparison'
import BusinessModel from './components/sections/BusinessModel'
import MarketVision from './components/sections/MarketVision'
import CTA from './components/sections/CTA'
import Footer from './components/sections/Footer'

export default function App() {
  return (
    <div className="relative min-h-screen">
      <AnimatedBackground />
      <ScrollProgress />
      <Navbar />

      <main>
        <Hero />
        <TechMarquee />
        <Founder />
        <Problem />
        <WhyHowWhat />
        <WhatIsCampusCode />
        <LearningLabs />
        <PlatformJourney />
        <Features />
        <Technology />
        <Comparison />
        <BusinessModel />
        <MarketVision />
        <CTA />
      </main>

      <Footer />
    </div>
  )
}
