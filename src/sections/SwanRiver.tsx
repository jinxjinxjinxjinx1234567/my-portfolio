import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function SwanRiver() {
  const sectionRef = useRef<HTMLElement>(null)
  const bloomImgRef = useRef<HTMLImageElement>(null)
  const swanRef = useRef<HTMLImageElement>(null)
  const mistTopRef = useRef<HTMLDivElement>(null)
  const textRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Bloom image fades OUT to white mist as user scrolls in
      if (bloomImgRef.current) {
        gsap.fromTo(bloomImgRef.current,
          { opacity: 1, y: 0, scale: 1 },
          {
            opacity: 0, y: '-15%', scale: 1.05,
            ease: 'none',
            scrollTrigger: { trigger: sectionRef.current, start: 'top bottom', end: '40% top', scrub: 1.5 },
          }
        )
      }

      // Swan fades IN from mist as user scrolls down
      if (swanRef.current) {
        gsap.fromTo(swanRef.current,
          { opacity: 0, y: '10%', scale: 1.03 },
          {
            opacity: 1, y: 0, scale: 1,
            ease: 'none',
            scrollTrigger: { trigger: sectionRef.current, start: '20% bottom', end: '70% top', scrub: 1.5 },
          }
        )
      }

      // Top mist fog fades out (clears to reveal swan)
      if (mistTopRef.current) {
        gsap.fromTo(mistTopRef.current,
          { opacity: 1 },
          {
            opacity: 0,
            ease: 'none',
            scrollTrigger: { trigger: sectionRef.current, start: '30% bottom', end: '80% top', scrub: 2 },
          }
        )
      }

      // Text entrance
      if (textRef.current) {
        gsap.fromTo(textRef.current,
          { opacity: 0, y: 40 },
          {
            opacity: 1, y: 0, duration: 2, ease: 'power2.out',
            scrollTrigger: { trigger: sectionRef.current, start: '50% top', toggleActions: 'play none none reverse' },
          }
        )
      }
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} id="transition" className="relative w-full overflow-hidden" style={{ height: '200vh' }}>

      {/* ── LAYER 1: Bloom image (fading out to mist) ── */}
      <div className="absolute inset-0 flex items-start justify-center" style={{ zIndex: 1, paddingTop: '5vh' }}>
        <img
          ref={bloomImgRef}
          src="/assets/frame-06-bloom.png"
          alt=""
          className="object-contain"
          style={{ height: '70vh', filter: 'sepia(25%) brightness(0.9)', opacity: 1 }}
        />
      </div>

      {/* ── LAYER 2: Swan image (fading in from mist) ── */}
      <div className="absolute inset-0 flex items-end justify-center" style={{ zIndex: 2 }}>
        <img
          ref={swanRef}
          src="/assets/swan-river.png"
          alt="Swan on misty river"
          className="object-cover w-full"
          style={{ height: '100vh', filter: 'sepia(15%) contrast(0.92) brightness(0.88)', opacity: 0 }}
        />
      </div>

      {/* ── LAYER 3: White mist overlay at top ── */}
      <div
        ref={mistTopRef}
        className="absolute top-0 left-0 w-full pointer-events-none"
        style={{
          zIndex: 5,
          height: '100%',
          background: 'linear-gradient(180deg, rgba(225,215,195,0.95) 0%, rgba(215,200,175,0.7) 25%, rgba(200,180,155,0.3) 55%, rgba(26,20,16,0.6) 80%, rgba(26,20,16,0.95) 100%)',
          opacity: 1,
        }}
      />

      {/* ── LAYER 4: Volumetric fog particles canvas ── */}
      <FogCanvas />

      {/* ── LAYER 5: Text content ── */}
      <div
        ref={textRef}
        className="absolute inset-0 flex flex-col items-center justify-center"
        style={{ zIndex: 10 }}
      >
        <div className="text-center px-6 max-w-[700px]" style={{ marginTop: '20vh' }}>
          {/* Main title */}
          <h2
            className="text-display text-sepia-cream"
            style={{
              fontSize: 'clamp(48px, 8vw, 96px)',
              textShadow: '0 2px 30px rgba(10,7,5,0.8), 0 0 80px rgba(10,7,5,0.5)',
            }}
          >
            Jinxuan Fu
          </h2>

          {/* Area of Interest */}
          <p
            className="font-display italic text-sepia-taupe mt-6"
            style={{
              fontSize: 'clamp(18px, 2.5vw, 26px)',
              letterSpacing: '0.04em',
              textShadow: '0 1px 15px rgba(10,7,5,0.9)',
            }}
          >
            Visual Concept Design
          </p>

          {/* Focus statement */}
          <p
            className="font-body text-sepia-taupe mt-8 leading-[1.85]"
            style={{
              fontSize: 'clamp(15px, 1.6vw, 18px)',
              textShadow: '0 1px 10px rgba(10,7,5,0.8)',
              maxWidth: '560px',
              margin: '32px auto 0',
            }}
          >
            I focus on exploring abstract concepts such as time, memory, and emotion through visual storytelling, world-building, and experimental video
          </p>

          {/* Scroll indicator */}
          <div className="flex items-center justify-center gap-4 mt-16">
            <div className="h-px bg-sepia-warm/40" style={{ width: '60px' }} />
            <p className="font-mono text-xs uppercase tracking-[0.15em] text-sepia-warm/50">scroll</p>
            <div className="h-px bg-sepia-warm/40" style={{ width: '60px' }} />
          </div>
        </div>
      </div>

      {/* ── LAYER 6: Vignette ── */}
      <div className="absolute inset-0 pointer-events-none" style={{ zIndex: 12, background: 'radial-gradient(ellipse at center, transparent 35%, rgba(10,7,5,0.5) 100%)' }} />
    </section>
  )
}

/* ── Volumetric Fog Particles ── */
function FogCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const c = canvasRef.current; if (!c) return
    const ctx = c.getContext('2d'); if (!ctx) return
    const dpr = window.devicePixelRatio || 1
    let W = c.offsetWidth, H = c.offsetHeight
    c.width = W * dpr; c.height = H * dpr; ctx.scale(dpr, dpr)

    interface FogP { x: number; y: number; r: number; vx: number; vy: number; opacity: number }
    const particles: FogP[] = Array.from({ length: 40 }, () => ({
      x: Math.random() * W,
      y: Math.random() * H * 0.6,
      r: Math.random() * 80 + 30,
      vx: (Math.random() - 0.5) * 0.15,
      vy: Math.random() * 0.08 + 0.02,
      opacity: Math.random() * 0.06 + 0.02,
    }))

    let anim: number
    const draw = () => {
      ctx.clearRect(0, 0, W, H)
      for (const p of particles) {
        p.x += p.vx; p.y += p.vy
        if (p.x < -100) p.x = W + 100; if (p.x > W + 100) p.x = -100
        if (p.y > H + 100) p.y = -100
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r)
        g.addColorStop(0, `rgba(220,205,180,${p.opacity})`)
        g.addColorStop(0.5, `rgba(210,190,160,${p.opacity * 0.5})`)
        g.addColorStop(1, 'rgba(210,190,160,0)')
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill()
      }
      anim = requestAnimationFrame(draw)
    }
    anim = requestAnimationFrame(draw)
    return () => cancelAnimationFrame(anim)
  }, [])

  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 4 }} />
}
