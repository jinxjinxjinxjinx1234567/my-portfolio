import { useEffect } from 'react'
import Lenis from '@studio-freight/lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import FilmGrain from '../components/FilmGrain'
import Navigation from '../components/Navigation'
import Hero from '../sections/Hero'
import About from '../sections/About'
import PortfolioIntro from '../sections/PortfolioIntro'
import Flicker from '../sections/Flicker'
import Reflection from '../sections/Reflection'
import Skills from '../sections/Skills'
import Audience from '../sections/Audience'
import Contact from '../sections/Contact'

gsap.registerPlugin(ScrollTrigger)

export default function Home() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.4,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    })
    lenis.on('scroll', ScrollTrigger.update)
    gsap.ticker.add((time) => { lenis.raf(time * 1000) })
    gsap.ticker.lagSmoothing(0)
    return () => { lenis.destroy() }
  }, [])

  return (
    <div className="relative">
      <FilmGrain />
      <Navigation />
      <main>
        {/* Hero: frost glass tree interaction */}
        <Hero />

        {/* About: Plato's Cave + full bio */}
        <About />

        {/* Portfolio Intro: swan river */}
        <PortfolioIntro />

        {/* Flicker: project showcase */}
        <Flicker />

        {/* Reflection */}
        <Reflection />

        {/* Skills: Rusty Lake style click-to-reveal */}
        <Skills />

        {/* Audience */}
        <Audience />

        {/* Contact */}
        <Contact />
      </main>
    </div>
  )
}
