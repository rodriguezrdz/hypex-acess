import { MotionConfig } from 'framer-motion'
import { Footer } from '@/components/Footer'
import { Header } from '@/components/Header'
import { About } from '@/sections/About'
import { Contact } from '@/sections/Contact'
import { Credibility } from '@/sections/Credibility'
import { CTA } from '@/sections/CTA'
import { Hero } from '@/sections/Hero'
import { Process } from '@/sections/Process'
import { Projects } from '@/sections/Projects'
import { Services } from '@/sections/Services'
import { Team } from '@/sections/Team'
import { WhyHypex } from '@/sections/WhyHypex'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      {/* Link de acessibilidade: pular para o conteúdo */}
      <a
        href="#inicio"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-electric-500 focus:px-5 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white"
      >
        Pular para o conteúdo
      </a>

      <Header />

      <main id="conteudo">
        <Hero />
        <Credibility />
        <Services />
        <WhyHypex />
        <Process />
        <Projects />
        <Team />
        <About />
        <CTA />
        <Contact />
      </main>

      <Footer />
    </MotionConfig>
  )
}