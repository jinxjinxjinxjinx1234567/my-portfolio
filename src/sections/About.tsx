import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function About() {
  const sectionRef = useRef<HTMLElement>(null)
  const quoteRef = useRef<HTMLDivElement>(null)
  const bodyRef = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Title entrance
      gsap.fromTo(titleRef.current,
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.5, ease: 'power2.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 75%' } }
      )
      // Quote entrance
      gsap.fromTo(quoteRef.current,
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.4, ease: 'power2.out', delay: 0.2,
          scrollTrigger: { trigger: sectionRef.current, start: 'top 70%' } }
      )
      // Body stagger
      const bodyEls = bodyRef.current?.querySelectorAll('.gsap-reveal')
      if (bodyEls) {
        gsap.fromTo(bodyEls,
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 1.2, ease: 'power2.out', stagger: 0.12,
            scrollTrigger: { trigger: bodyRef.current, start: 'top 80%' } }
        )
      }
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative w-full"
      style={{ backgroundColor: '#0f0b08' }}
    >
      {/* Background image: flower sketch on cave wall (图8) */}
      <div className="absolute inset-0" style={{ zIndex: 1 }}>
        <img
          src="/assets/cave-bg.jpg"
          alt=""
          className="w-full h-full object-cover"
          style={{ filter: 'sepia(30%) contrast(0.85) brightness(0.5)', opacity: 0.7 }}
        />
      </div>

      {/* Dark overlay for readability */}
      <div className="absolute inset-0" style={{ zIndex: 2, background: 'rgba(8,5,3,0.55)' }} />

      {/* Top gradient fade from Hero */}
      <div className="absolute top-0 left-0 w-full pointer-events-none"
        style={{ height: '30vh', background: 'linear-gradient(180deg, rgba(16,12,8,0.8) 0%, transparent 100%)', zIndex: 3, marginTop: '-30vh' }} />

      {/* Content */}
      <div className="relative z-10 section-padding">
        <div className="max-w-[900px] mx-auto">

          {/* ── Plato's Allegory ── */}
          <div ref={quoteRef} className="min-h-[60vh] flex flex-col justify-center items-center text-center px-6 py-20">
            <p className="font-mono text-xs uppercase tracking-[0.15em] text-sepia-dim/60 mb-8">
              Plato's Allegory of the Cave
            </p>
            <blockquote
              className="font-display italic text-sepia-cream"
              style={{
                fontSize: 'clamp(20px, 3vw, 32px)',
                lineHeight: 1.6,
                textShadow: '0 2px 25px rgba(5,3,2,0.9), 0 0 60px rgba(5,3,2,0.4)',
                maxWidth: '720px',
              }}
            >
              "If people only remain within existing projections and known structures, they will be confined to a single reality"
            </blockquote>
            <div className="w-16 h-px bg-sepia-warm/30 mt-10" />
          </div>

          {/* ── About Me ── */}
          <div ref={bodyRef} className="space-y-12 pb-20">
            <h3
              ref={titleRef}
              className="font-display text-sepia-cream"
              style={{
                fontSize: 'clamp(28px, 4vw, 44px)',
                textShadow: '0 2px 20px rgba(5,3,2,0.8)',
                letterSpacing: '0.02em',
              }}
            >
              About Me
            </h3>

            <p className="font-body text-sepia-taupe text-base leading-[1.9] gsap-reveal" style={{ maxWidth: '680px' }}>
              For me, the most essential human behavior is exploration From exploring the depths of the ocean during the Age of Exploration, to the boundaries of the universe, and to the continuous advancement of artificial intelligence in contemporary times, humanity has always been trying to break through the boundaries of its own cognition
            </p>

            <p className="font-body text-sepia-taupe text-base leading-[1.9] gsap-reveal" style={{ maxWidth: '680px' }}>
              This exploration is not linear but more like a system that constantly branches, extends, and explores As the opening image presents, it is like a neural network, as well as the branches and roots of a tree — growing upwards while extending downwards, constantly branching in different directions
            </p>

            <p className="font-body text-sepia-taupe text-base leading-[1.9] gsap-reveal" style={{ maxWidth: '680px' }}>
              My undergraduate major was literature, with a focus on human behavior research, which allowed me to understand "how humans perceive the world" from the perspective of narrative and cognition During my master's studies, I entered the fields of interaction design and electronic art, translating this understanding into visual and video practice
            </p>

            <p className="font-body text-sepia-taupe text-base leading-[1.9] gsap-reveal" style={{ maxWidth: '680px' }}>
              This interdisciplinary background allows me to construct visual systems with internal logic, not only from the perspective of visual form but also from the perspective of "how humans explore and understand the unknown"
            </p>

            <p className="font-body text-sepia-taupe text-base leading-[1.9] gsap-reveal" style={{ maxWidth: '680px' }}>
              Based on this practical path, I have positioned myself in the fields of Visual Concept Design and Worldbuilding, focusing on abstract concepts driven by narrative
            </p>

            {/* ── Area of Interest label ── */}
            <div className="pt-10 border-t border-sepia-warm/10 gsap-reveal">
              <p className="text-label text-sepia-dim mb-3">AREA OF INTEREST</p>
              <p className="font-display italic text-sepia-cream" style={{ fontSize: '20px' }}>
                Visual Concept Design &middot; Worldbuilding
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
