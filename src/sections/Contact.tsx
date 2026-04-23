import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('#contact .gsap-reveal', { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.4, ease: 'power2.out', stagger: 0.2,
          scrollTrigger: { trigger: '#contact', start: 'top 80%' } })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} id="contact" className="relative w-full flex items-center justify-center" style={{ minHeight: '70vh', backgroundColor: '#14100c' }}>
      {/* Top gradient from Audience */}
      <div className="absolute top-0 left-0 w-full h-[15vh] pointer-events-none" style={{ background: 'linear-gradient(180deg, #14100c 0%, transparent 100%)', zIndex: 5 }} />

      <div id="contact" className="section-padding text-center relative z-10 max-w-[640px]">
        <p className="text-label text-sepia-dim mb-10 gsap-reveal">Contact Information</p>

        <a href="mailto:jifu0555@uni.sydney.edu.au" className="gsap-reveal inline-block font-mono text-sm text-sepia-cream hover:text-sepia-warm transition-colors duration-400 relative group">
          jifu0555@uni.sydney.edu.au
          <span className="absolute -bottom-1 left-0 w-0 h-px bg-sepia-warm transition-all duration-300 group-hover:w-full" />
        </a>

        <p className="font-display italic text-sepia-taupe mt-16 gsap-reveal" style={{ fontSize: 'clamp(18px, 2.5vw, 26px)', lineHeight: 1.5, textShadow: '0 1px 12px rgba(5,3,2,0.6)' }}>
          Thank you for watching
        </p>

        <p className="font-body text-sepia-taupe/70 mt-8 leading-[1.85] gsap-reveal" style={{ fontSize: '15px' }}>
          This portfolio is the starting point of my visual practice In the future, I will continue to expand to more projects to further refine my professional expression in concept development, world-building, and narrative visuals
        </p>

        <p className="font-display text-sepia-cream mt-20 gsap-reveal" style={{ fontSize: 'clamp(36px, 5vw, 56px)', opacity: 0.5 }}>
          Jinxuan Fu
        </p>
        <p className="font-mono text-xs text-sepia-dim mt-4 gsap-reveal">2026</p>
        <p className="font-mono text-xs text-sepia-dim/50 mt-8 gsap-reveal">All images are original</p>
      </div>
    </section>
  )
}
