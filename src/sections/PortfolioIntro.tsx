import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function PortfolioIntro() {
  const sectionRef = useRef<HTMLElement>(null)
  const textRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (textRef.current) {
        gsap.fromTo(textRef.current, { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 1.8, ease: 'power2.out',
            scrollTrigger: { trigger: sectionRef.current, start: 'top 60%', toggleActions: 'play none none reverse' } })
      }
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} id="portfolio" className="relative w-full overflow-hidden" style={{ height: '100vh' }}>
      {/* Swan image */}
      <div className="absolute inset-0" style={{ zIndex: 1 }}>
        <img src="/assets/swan-clear.jpg" alt="" className="w-full h-full object-cover" style={{ filter: 'sepia(5%) contrast(0.95) brightness(0.95)' }} />
      </div>
      {/* overlays */}
      <div className="absolute inset-0 pointer-events-none" style={{ zIndex: 3, background: 'linear-gradient(180deg, transparent 30%, rgba(5,3,2,0.35) 70%, rgba(5,3,2,0.6) 100%)' }} />
      <div className="absolute top-0 left-0 w-full h-[15vh] pointer-events-none" style={{ background: 'linear-gradient(180deg, #14100c 0%, transparent 100%)', zIndex: 5 }} />
      <div className="absolute bottom-0 left-0 w-full h-[15vh] pointer-events-none" style={{ background: 'linear-gradient(0deg, #14100c 0%, transparent 100%)', zIndex: 5 }} />
      {/* Text in UPPER half */}
      <div ref={textRef} className="absolute inset-0 flex flex-col items-center pointer-events-none" style={{ zIndex: 10 }}>
        <div className="text-center px-6 max-w-[680px]" style={{ marginTop: '18vh' }}>
          <p className="font-mono text-xs uppercase tracking-[0.18em] mb-8" style={{ color: '#7a6b5a' }}>Portfolio Introduction</p>
          <p className="font-body leading-[1.9]" style={{ fontSize: 'clamp(14px, 1.5vw, 17px)', color: '#5a4d40', textShadow: '0 1px 8px rgba(255,255,255,0.3)' }}>
            This portfolio primarily showcases my visual thinking and conceptual storytelling abilities Currently, the core content revolves around a relatively complete project
          </p>
          <p className="font-display mt-4" style={{ fontSize: 'clamp(28px, 4vw, 44px)', color: '#3d2b1f', letterSpacing: '0.06em', textShadow: '0 1px 6px rgba(255,255,255,0.2)' }}>
            Flicker
          </p>
        </div>
        <div className="flex items-center gap-4 mt-auto mb-16">
          <div className="h-px bg-sepia-warm/30" style={{ width: '50px' }} />
          <p className="font-mono text-xs uppercase tracking-[0.12em] text-sepia-dim/40">scroll</p>
          <div className="h-px bg-sepia-warm/30" style={{ width: '50px' }} />
        </div>
      </div>
    </section>
  )
}
