import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function Flicker() {
  const sectionRef = useRef<HTMLElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('#flicker-h .gsap-reveal', { y: 50, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.2, ease: 'power2.out', stagger: 0.15, scrollTrigger: { trigger: '#flicker-h', start: 'top 80%' } })
      gsap.fromTo('#flicker-s1 .gsap-reveal', { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: 'power2.out', stagger: 0.12, scrollTrigger: { trigger: '#flicker-s1', start: 'top 80%' } })
      gsap.fromTo('#flicker-s2 .gsap-reveal', { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: 'power2.out', stagger: 0.12, scrollTrigger: { trigger: '#flicker-s2', start: 'top 80%' } })
      gsap.fromTo('#flicker-v', { y: 60, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.5, ease: 'power2.out', scrollTrigger: { trigger: '#flicker-v', start: 'top 80%' } })
      gsap.fromTo('#flicker-star .gsap-reveal', { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: 'power2.out', stagger: 0.1, scrollTrigger: { trigger: '#flicker-star', start: 'top 80%' } })
    }, sectionRef)

    const video = videoRef.current
    if (video) {
      const observer = new IntersectionObserver(
        (entries) => { entries.forEach((entry) => { if (entry.isIntersecting) video.play().catch(() => {}); else video.pause() }) },
        { threshold: 0.3 }
      )
      observer.observe(video)
      return () => observer.disconnect()
    }
    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} id="flicker" className="relative w-full" style={{ backgroundColor: '#14100c' }}>

      {/* ====== HEADER: tree-v3 as background with top/bottom gradient bridges ====== */}
      <div id="flicker-h" className="relative w-full min-h-[85vh] flex items-center justify-center"
        style={{
          backgroundImage: 'url(/assets/tree-v3.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}>
        {/* base dark overlay */}
        <div className="absolute inset-0 bg-[rgba(8,5,3,0.45)]" />
        {/* top gradient: bridge from Portfolio Intro (#14100c) */}
        <div className="absolute top-0 left-0 w-full h-[20vh] pointer-events-none"
          style={{ background: 'linear-gradient(180deg, #14100c 0%, transparent 100%)', zIndex: 2 }} />
        {/* bottom gradient: bridge to Story 1 (#1a1410) */}
        <div className="absolute bottom-0 left-0 w-full h-[35vh] pointer-events-none"
          style={{ background: 'linear-gradient(0deg, #1a1410 0%, rgba(20,16,12,0.6) 40%, transparent 100%)', zIndex: 2 }} />
        {/* text */}
        <div className="relative z-10 text-center px-6">
          <p className="text-label text-sepia-dim mb-6 gsap-reveal">PROJECT</p>
          <h2 className="text-display text-sepia-cream gsap-reveal" style={{ fontSize: 'clamp(64px, 10vw, 120px)' }}>Flicker</h2>
          <p className="font-display italic text-sepia-taupe mt-4 gsap-reveal" style={{ fontSize: 'clamp(16px, 2vw, 22px)' }}>
            An experimental short film about memory, time, and consciousness
          </p>
        </div>
      </div>

      {/* ====== STORY 1: image 11 right, text left ====== */}
      <div id="flicker-s1" className="section-padding">
        <div className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-start">
          <div className="space-y-8 order-2 md:order-1">
            <p className="text-label text-sepia-dim gsap-reveal">THE STORY</p>
            <p className="font-body text-sepia-taupe text-[15px] leading-[1.9] gsap-reveal">
              This is an experimental short film about an unnamed protagonist (the viewer themselves) traversing memory fragments through consciousness wandering, seeking a complete self-definition The protagonist first navigates childhood's slow time, then lingers in first snow Upon immersion, logical paradoxes strike — fish swimming mid-air and sudden mirror interrogations converge all spatiotemporal fragments into the present
            </p>
            <p className="font-body text-sepia-taupe text-[15px] leading-[1.9] gsap-reveal">
              Every real-world sensation reignites, revealing existence as embracing all temporal selves The film simulates memory wandering, blending surreal visuals with fragmented stream-of-consciousness narrative
            </p>
          </div>
          {/* image 11: NO CROP */}
          <div className="order-1 md:order-2 gsap-reveal flex items-center justify-center" style={{ backgroundColor: '#0f0b08' }}>
            <img src="/assets/flicker-flower.jpg" alt="Flicker — The Deliberate Lie"
              className="object-contain w-auto max-h-[65vh]" style={{ filter: 'sepia(10%) contrast(0.92)' }} />
          </div>
        </div>
      </div>

      {/* ====== STORY 2: image 12 left, text right ====== */}
      <div id="flicker-s2" className="section-padding" style={{ backgroundColor: '#16120e' }}>
        <div className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-start">
          {/* image 12: NO CROP, on LEFT */}
          <div className="gsap-reveal flex items-center justify-center" style={{ backgroundColor: '#0f0b08' }}>
            <img src="/assets/flicker-whale.jpg" alt="Flicker — The Scripted Dream"
              className="object-contain w-auto max-h-[65vh]" style={{ filter: 'sepia(8%) contrast(0.93)' }} />
          </div>
          <div className="space-y-8">
            <p className="text-label text-sepia-dim gsap-reveal">CORE THEME</p>
            <p className="font-body text-sepia-taupe text-[15px] leading-[1.9] gsap-reveal">
              Nostalgia and future-longing manipulate the timeline, suffocating the present; only resonating with 'now' constitutes being The concept links non-chronological scenes via pseudo-temporal constructs, replacing traditional conflict with philosophical dialogues
            </p>
            <p className="font-body text-sepia-taupe text-[15px] leading-[1.9] gsap-reveal">
              The film's visual language draws from experimental cinema — double exposures, intentional light leaks, and slow dissolves create a hazy, memory-like texture Each frame is designed to feel like a half-remembered moment, suspended between reality and dream
            </p>
          </div>
        </div>
      </div>

      {/* ====== VIDEO ====== */}
      <div id="flicker-v" className="section-padding">
        <div className="max-w-[1100px] mx-auto">
          <p className="text-label text-sepia-dim text-center mb-10">THE FILM</p>
          <div className="relative w-full" style={{ aspectRatio: '16/9', backgroundColor: '#0a0705' }}>
            <video ref={videoRef} src="/assets/flicker-video.mp4"
              className="w-full h-full object-contain" muted loop playsInline preload="metadata" controls
              style={{ filter: 'sepia(5%) contrast(0.95)' }} />
          </div>
          <p className="font-mono text-xs text-sepia-dim text-center mt-6 tracking-wider uppercase">Flicker &middot; Experimental Short Film &middot; 2025</p>
        </div>
      </div>

      {/* ====== STAR: Situation / Task / Action / Result ====== */}
      <div id="flicker-star" className="section-padding" style={{ backgroundColor: '#14100c' }}>
        <div className="max-w-[1200px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-14">
            <div className="gsap-reveal">
              <p className="text-label text-sepia-dim mb-5">SITUATION</p>
              <p className="font-body text-sepia-taupe text-[15px] leading-[1.85]">
                The project began with a limitation: conventional film structures rely on linear storytelling, which does not accurately reflect how memory and time are experienced in reality
              </p>
            </div>
            <div className="gsap-reveal">
              <p className="text-label text-sepia-dim mb-5">TASK</p>
              <p className="font-body text-sepia-taupe text-[15px] leading-[1.85]">
                My goal was to design a visual system that could represent fragmented temporal perception, allowing the audience to experience time rather than simply follow it
              </p>
            </div>
            <div className="gsap-reveal">
              <p className="text-label text-sepia-dim mb-5">ACTION</p>
              <p className="font-body text-sepia-taupe text-[15px] leading-[1.85]">
                I developed a set of visual strategies to construct this system Montage was used to disrupt continuity, while jump cuts introduced intentional temporal breaks Repetition and variation of visual elements created internal coherence without relying on narrative causality I also treated sound as a structural layer, using J-cuts to guide perception across fragmented sequences
              </p>
            </div>
            <div className="gsap-reveal">
              <p className="text-label text-sepia-dim mb-5">RESULT</p>
              <p className="font-body text-sepia-taupe text-[15px] leading-[1.85]">
                The project resulted in a perception-driven visual structure that enhances immersion and emotional resonance It also revealed a key design challenge: balancing abstraction with readability, which will inform future iterations of my work
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
