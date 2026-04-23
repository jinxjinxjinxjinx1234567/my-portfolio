import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function Audience() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('#audience .gsap-reveal', { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.2, ease: 'power2.out', stagger: 0.15,
          scrollTrigger: { trigger: '#audience', start: 'top 80%' } })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} id="audience" className="relative w-full" style={{ backgroundColor: '#14100c' }}>
      {/* Background image */}
      <div className="absolute inset-0 pointer-events-none" style={{ zIndex: 1 }}>
        <img src="/assets/audience-bg.jpg?v=2" alt="" className="w-full h-full object-cover"
          style={{ filter: 'sepia(10%) contrast(0.85) brightness(0.35)' }} />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, rgba(20,16,12,0.7) 0%, transparent 30%, transparent 70%, rgba(20,16,12,0.8) 100%)' }} />
      </div>

      <div id="audience" className="section-padding relative" style={{ zIndex: 10 }}>
        <div className="max-w-[1200px] mx-auto">
          <p className="text-label text-sepia-dim mb-8 gsap-reveal">AUDIENCE</p>
          <p className="font-body text-sepia-taupe text-[15px] leading-[1.9] gsap-reveal max-w-[700px]">
            The primary target audience for this portfolio is creative studios, visual design teams, and recruiters or collaborators interested in concept design, world-building, narrative visuals, and game visual development Compared to roles focused on functionality or commercialization, these audiences value creators' independent conceptual abilities, clear visual judgment, stable aesthetic direction, and the potential to develop abstract ideas into complete visual systems
          </p>
        </div>
      </div>
    </section>
  )
}
