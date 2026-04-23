import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function Reflection() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('#reflection .gsap-reveal', { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.2, ease: 'power2.out', stagger: 0.15,
          scrollTrigger: { trigger: '#reflection', start: 'top 80%' } })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} id="reflection" className="relative w-full" style={{ backgroundColor: '#1a1410' }}>
      {/* Top gradient from Flicker video section */}
      <div className="absolute top-0 left-0 w-full h-[20vh] pointer-events-none" style={{ background: 'linear-gradient(180deg, #14100c 0%, transparent 100%)', zIndex: 5 }} />

      <div id="reflection" className="section-padding relative z-10">
        <div className="max-w-[680px] mx-auto">
          <p className="text-label text-sepia-dim mb-10 gsap-reveal">REFLECTION</p>
          <p className="font-body text-sepia-taupe text-[15px] leading-[1.9] gsap-reveal">
            Working on Flicker made me realise that creating an experimental project is not only about producing striking visuals, but also about deciding how much meaning should remain open to interpretation During the process, I became more aware of my own tendency to prioritise atmosphere and conceptual intensity This was valuable, because it showed me where my strengths lie, but it also forced me to confront the limits of my approach I learned that when a project is highly intuitive, the designer still needs to make deliberate decisions about pacing, emphasis, and audience entry points
          </p>
        </div>
      </div>
    </section>
  )
}
