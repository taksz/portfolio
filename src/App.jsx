import { useGithubStats } from './hooks/useGithubStats.js'
import { useActiveSection, useRevealAndSpotlight } from './hooks/usePageEffects.js'
import Nav, { NAV } from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import Marquee from './components/Marquee.jsx'
import About from './components/About.jsx'
import Projects from './components/Projects.jsx'
import Tools from './components/Tools.jsx'
import GithubStats from './components/GithubStats.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'

const SECTION_IDS = NAV.map(([id]) => id)

export default function App() {
  const stats = useGithubStats()
  const active = useActiveSection(SECTION_IDS)
  useRevealAndSpotlight()

  return (
    <>
      <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
      <div className="bg-glow" aria-hidden="true" />
      <Nav active={active} />
      <main id="conteudo" tabIndex={-1}>
        <Hero stats={stats} />
        <Marquee />
        <About />
        <Projects />
        <Tools />
        <GithubStats stats={stats} />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
