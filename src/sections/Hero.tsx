import { useEffect, useRef, useState, useCallback } from 'react'

/* 6 tree frames */
const FRAMES = [
  '/assets/t-01.jpg', // 0: opening texture
  '/assets/t-02.jpg', // 1: first branch
  '/assets/t-03.jpg', // 2: more branches
  '/assets/t-04.jpg', // 3: denser
  '/assets/t-06.jpg', // 4: very dense
  '/assets/t-07.jpg', // 5: fully dense canopy
]
const TREE_GROW_SFX = '/assets/tree-grow-sfx.mp3'

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null)
  const fogCanvasRef = useRef<HTMLCanvasElement>(null)
  const bgRefs = useRef<(HTMLDivElement | null)[]>([])
  const nameRef = useRef<HTMLDivElement>(null)
  const promptRef = useRef<HTMLDivElement>(null)
  const audioRef = useRef<HTMLAudioElement>(null)
  const [treeState, setTreeState] = useState(0)
  const [loaded, setLoaded] = useState(false)
  const mouseRef = useRef({ x: -1000, y: -1000 })
  const lastPosRef = useRef<{ x: number; y: number } | null>(null)
  const rafRef = useRef(0)

  useEffect(() => {
    let c = 0
    FRAMES.forEach((s) => {
      const img = new Image()
      img.onload = () => { c++; if (c >= 6) setLoaded(true) }
      img.onerror = () => { c++; if (c >= 6) setLoaded(true) }
      img.src = s
    })
  }, [])

  useEffect(() => {
    if (!loaded || !fogCanvasRef.current) return
    const c = fogCanvasRef.current, ctx = c.getContext('2d')
    if (!ctx) return
    const dpr = window.devicePixelRatio || 1, W = c.offsetWidth, H = c.offsetHeight
    c.width = W * dpr; c.height = H * dpr; ctx.scale(dpr, dpr)

    ctx.fillStyle = '#2a2420'; ctx.fillRect(0, 0, W, H)
    const id = ctx.getImageData(0, 0, c.width, c.height)
    for (let i = 0; i < id.data.length; i += 4) {
      const n = (Math.random() - 0.5) * 45
      id.data[i] += n + 8; id.data[i+1] += n + 2; id.data[i+2] += n - 4
    }
    ctx.putImageData(id, 0, 0)

    ctx.globalCompositeOperation = 'destination-out'
    const streaks = [
      { x1: W*0.04, y1: H*0.02, cx: W*0.01, cy: H*0.25, x2: W*0.06, y2: H*0.6, w: 8 },
      { x1: W*0.15, y1: H*0.0, cx: W*0.18, cy: H*0.3, x2: W*0.12, y2: H*0.7, w: 4 },
      { x1: W*0.86, y1: H*0.02, cx: W*0.9, cy: H*0.24, x2: W*0.83, y2: H*0.58, w: 9 },
      { x1: W*0.96, y1: H*0.1, cx: W*0.93, cy: H*0.34, x2: W*0.97, y2: H*0.65, w: 4.5 },
      { x1: W*0.36, y1: H*0.08, cx: W*0.4, cy: H*0.35, x2: W*0.33, y2: H*0.78, w: 3.5 },
      { x1: W*0.64, y1: H*0.04, cx: W*0.67, cy: H*0.18, x2: W*0.6, y2: H*0.5, w: 5.5 },
      { x1: W*0.06, y1: H*0.48, cx: W*0.04, cy: H*0.7, x2: W*0.1, y2: H*0.92, w: 3 },
      { x1: W*0.5, y1: H*0.4, cx: W*0.54, cy: H*0.62, x2: W*0.47, y2: H*0.9, w: 3.5 },
      { x1: W*0.78, y1: H*0.55, cx: W*0.82, cy: H*0.76, x2: W*0.75, y2: H*0.96, w: 4 },
      { x1: W*0.25, y1: H*0.62, cx: W*0.28, cy: H*0.8, x2: W*0.22, y2: H*0.98, w: 2.5 },
      { x1: W*0.72, y1: H*0.15, cx: W*0.75, cy: H*0.38, x2: W*0.7, y2: H*0.72, w: 3 },
      { x1: W*0.44, y1: H*0.55, cx: W*0.47, cy: H*0.75, x2: W*0.41, y2: H*0.95, w: 2 },
    ]
    streaks.forEach((s) => {
      const g = ctx.createLinearGradient(s.x1, s.y1, s.x2, s.y2)
      g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(0.1, 'rgba(0,0,0,0.3)')
      g.addColorStop(0.5, 'rgba(0,0,0,0.48)'); g.addColorStop(0.88, 'rgba(0,0,0,0.22)')
      g.addColorStop(1, 'rgba(0,0,0,0)')
      ctx.strokeStyle = g; ctx.lineWidth = s.w; ctx.lineCap = 'round'
      ctx.beginPath(); ctx.moveTo(s.x1, s.y1); ctx.quadraticCurveTo(s.cx, s.cy, s.x2, s.y2); ctx.stroke()
    })
    for (let i = 0; i < 80; i++) {
      const dx = Math.random() * W, dy = Math.random() * H, dr = Math.random() * 7 + 2
      const dg = ctx.createRadialGradient(dx, dy, 0, dx, dy, dr)
      dg.addColorStop(0, 'rgba(0,0,0,0.4)'); dg.addColorStop(1, 'rgba(0,0,0,0)')
      ctx.fillStyle = dg; ctx.beginPath(); ctx.arc(dx, dy, dr, 0, Math.PI * 2); ctx.fill()
    }
    ctx.globalCompositeOperation = 'source-over'
  }, [loaded])

  useEffect(() => {
    if (!fogCanvasRef.current || treeState !== 0) return
    const c = fogCanvasRef.current, ctx = c.getContext('2d')
    if (!ctx) return
    const erase = (x: number, y: number, rad: number) => {
      ctx.globalCompositeOperation = 'destination-out'
      const g = ctx.createRadialGradient(x, y, 0, x, y, rad)
      g.addColorStop(0, 'rgba(0,0,0,1)'); g.addColorStop(0.3, 'rgba(0,0,0,0.75)'); g.addColorStop(1, 'rgba(0,0,0,0)')
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, rad, 0, Math.PI * 2); ctx.fill()
      ctx.globalCompositeOperation = 'source-over'
    }
    let cx = -1000, cy = -1000
    const tick = () => {
      const tx = mouseRef.current.x, ty = mouseRef.current.y
      cx += (tx - cx) * 0.06; cy += (ty - cy) * 0.06
      if (lastPosRef.current) {
        const d = Math.hypot(cx - lastPosRef.current.x, cy - lastPosRef.current.y)
        const steps = Math.ceil(d / 4)
        for (let i = 0; i <= steps; i++) {
          const t = i / steps
          erase(lastPosRef.current.x + (cx - lastPosRef.current.x) * t, lastPosRef.current.y + (cy - lastPosRef.current.y) * t, 170)
        }
      }
      lastPosRef.current = { x: cx, y: cy }
      rafRef.current = requestAnimationFrame(tick)
    }
    rafRef.current = requestAnimationFrame(tick)
    const onM = (e: MouseEvent) => { const r = c.getBoundingClientRect(); mouseRef.current = { x: e.clientX - r.left, y: e.clientY - r.top } }
    const onT = (e: TouchEvent) => { e.preventDefault(); const r = c.getBoundingClientRect(); const t = e.touches[0]; mouseRef.current = { x: t.clientX - r.left, y: t.clientY - r.top } }
    c.addEventListener('mousemove', onM); c.addEventListener('touchmove', onT, { passive: false })
    return () => { cancelAnimationFrame(rafRef.current); c.removeEventListener('mousemove', onM); c.removeEventListener('touchmove', onT) }
  }, [treeState])

  useEffect(() => { const t = setTimeout(() => { if (promptRef.current) promptRef.current.style.opacity = '0.5' }, 2500); return () => clearTimeout(t) }, [loaded])

  const startGrowth = useCallback(() => {
    if (treeState !== 0) return
    setTreeState(1)
    // Play tree grow sound effect
    if (audioRef.current) {
      audioRef.current.volume = 0.7
      audioRef.current.currentTime = 0
      audioRef.current.play().catch(() => {})
      // Fade out after 6 seconds
      setTimeout(() => {
        const fade = () => {
          if (!audioRef.current) return
          if (audioRef.current.volume > 0.02) {
            audioRef.current.volume -= 0.02
            setTimeout(fade, 100)
          } else {
            audioRef.current.pause()
          }
        }
        fade()
      }, 6000)
    }
    const b = bgRefs.current
    if (fogCanvasRef.current) { fogCanvasRef.current.style.transition = 'opacity 8s ease-out'; fogCanvasRef.current.style.opacity = '0.1' }
    if (promptRef.current) { promptRef.current.style.transition = 'opacity 0.8s ease-out'; promptRef.current.style.opacity = '0' }
    setTimeout(() => { if (b[1]) b[1].style.opacity = '1' }, 500)
    setTimeout(() => { if (b[2]) b[2].style.opacity = '1' }, 1100)
    setTimeout(() => { if (b[3]) b[3].style.opacity = '1' }, 1800)
    setTimeout(() => { if (b[4]) b[4].style.opacity = '1' }, 2600)
    setTimeout(() => {
      if (b[5]) b[5].style.opacity = '1'
      if (fogCanvasRef.current) { fogCanvasRef.current.style.transition = 'opacity 3s ease-out'; fogCanvasRef.current.style.opacity = '0' }
    }, 3500)
    setTimeout(() => { if (nameRef.current) { nameRef.current.style.transition = 'opacity 2.5s ease-out'; nameRef.current.style.opacity = '1' } }, 5000)
  }, [treeState])

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative w-full"
      style={{ height: '100dvh', backgroundColor: '#5c5248' }}
    >
      {/* BACKGROUND IMAGE LAYERS — with bottom gradient blend overlay */}
      {FRAMES.map((src, i) => (
        <div
          key={i}
          ref={(el) => { bgRefs.current[i] = el }}
          className="absolute inset-0"
          style={{
            zIndex: i + 1,
            opacity: i === 0 ? 0.85 : 0,
            transition: 'opacity 2s ease-in-out',
            pointerEvents: 'none',
          }}
        >
          <img
            src={src}
            alt=""
            className="absolute inset-0 w-full h-full"
            style={{
              objectFit: 'cover',
              objectPosition: 'center center',
            }}
          />
          {/* Bottom gradient blend — matches the dark zone color */}
          <div
            className="absolute bottom-0 left-0 w-full pointer-events-none"
            style={{
              height: '28%',
              background: 'linear-gradient(to bottom, transparent 0%, rgba(92,82,72,0.4) 60%, rgba(92,82,72,0.85) 100%)',
              zIndex: 2,
              mixBlendMode: 'multiply',
            }}
          />
        </div>
      ))}

      {/* Frost glass canvas */}
      <canvas
        ref={fogCanvasRef}
        className="absolute inset-0 w-full h-full"
        style={{ zIndex: 10, cursor: 'crosshair' }}
      />

      {/* Click target */}
      <div
        className="absolute inset-0"
        style={{ zIndex: 15, cursor: 'pointer' }}
        onClick={startGrowth}
        onTouchStart={(e) => { e.preventDefault(); startGrowth() }}
      />

      {/* Prompt */}
      <div
        ref={promptRef}
        className="absolute bottom-20 left-1/2 -translate-x-1/2 font-mono text-xs uppercase tracking-[0.14em]"
        style={{ zIndex: 20, color: 'rgba(200,185,165,0.45)', opacity: 0, transition: 'opacity 2s ease-out', pointerEvents: 'none' }}
      >
        Click to let the tree grow
      </div>

      {/* Name */}
      <div
        ref={nameRef}
        className="absolute inset-0 flex items-center justify-center pointer-events-none"
        style={{ zIndex: 25, opacity: 0 }}
      >
        <div className="text-center">
          <h1
            className="font-display text-[#f0e6d6]"
            style={{
              fontSize: 'clamp(48px, 9vw, 100px)',
              textShadow: '0 2px 40px rgba(40,30,20,0.6), 0 0 80px rgba(40,30,20,0.35)',
              letterSpacing: '0.04em'
            }}
          >
            Jinxuan Fu
          </h1>
          <p
            className="font-display italic text-[#c4b5a0] mt-3"
            style={{
              fontSize: 'clamp(14px, 2vw, 20px)',
              textShadow: '0 1px 16px rgba(40,30,20,0.5)',
              letterSpacing: '0.06em'
            }}
          >
            Visual Concept Design
          </p>
        </div>
      </div>

      {/* Tree grow sound effect */}
      <audio ref={audioRef} src={TREE_GROW_SFX} preload="auto" />
    </section>
  )
}
