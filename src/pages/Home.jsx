import Hero from '../components/Hero.jsx'
import Brands from '../components/Brands.jsx'
import About from '../components/About.jsx'
import Services from '../components/Services.jsx'
import Stats from '../components/Stats.jsx'
import Process from '../components/Process.jsx'
import Portfolio from '../components/Portfolio.jsx'
import Testimonials from '../components/Testimonials.jsx'
import CTA from '../components/CTA.jsx'

export default function Home() {
  return (
    <>
      <Hero />
      <Brands />
      <About />
      <Services />
      <Stats />
      <Process />
      <Portfolio />
      <Testimonials />
      <CTA />
    </>
  )
}
