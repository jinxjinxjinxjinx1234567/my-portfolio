import { useEffect, useRef } from 'react'

/* ================================================================== */
/*  Lightweight Perlin Noise (classic implementation)                 */
/* ================================================================== */
const PERM = new Uint8Array(512)
const GRAD = [
  [1,1],[-1,1],[1,-1],[-1,-1],
  [1,0],[-1,0],[0,1],[0,-1],
]
function initPerm() {
  const p = new Uint8Array(256)
  for (let i = 0; i < 256; i++) p[i] = i
  // Shuffle
  for (let i = 255; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[p[i], p[j]] = [p[j], p[i]]
  }
  for (let i = 0; i < 512; i++) PERM[i] = p[i & 255]
}
initPerm()

function fade(t: number) { return t * t * t * (t * (t * 6 - 15) + 10) }
function lerp(a: number, b: number, t: number) { return a + t * (b - a) }

function noise3D(x: number, y: number, z: number): number {
  const X = Math.floor(x) & 255
  const Y = Math.floor(y) & 255
  const Z = Math.floor(z) & 255
  x -= Math.floor(x)
  y -= Math.floor(y)
  z -= Math.floor(z)
  const u = fade(x), v = fade(y), w = fade(z)

  const g = (hash: number) => GRAD[hash & 7]
  const dot = (h: number[], dx: number, dy: number, dz: number) => h[0]*dx + (h[1]||0)*dy + (h[2]||0)*dz

  const aaa = g(PERM[PERM[PERM[X]+Y]+Z])
  const aba = g(PERM[PERM[PERM[X]+Y+1]+Z])
  const aab = g(PERM[PERM[PERM[X]+Y]+Z+1])
  const abb = g(PERM[PERM[PERM[X]+Y+1]+Z+1])
  const baa = g(PERM[PERM[PERM[X+1]+Y]+Z])
  const bba = g(PERM[PERM[PERM[X+1]+Y+1]+Z])
  const bab = g(PERM[PERM[PERM[X+1]+Y]+Z+1])
  const bbb = g(PERM[PERM[PERM[X+1]+Y+1]+Z+1])

  return lerp(
    lerp(
      lerp(dot(aaa, x, y, z), dot(baa, x-1, y, z), u),
      lerp(dot(aba, x, y-1, z), dot(bba, x-1, y-1, z), u),
      v
    ),
    lerp(
      lerp(dot(aab, x, y, z-1), dot(bab, x-1, y, z-1), u),
      lerp(dot(abb, x, y-1, z-1), dot(bbb, x-1, y-1, z-1), u),
      v
    ),
    w
  )
}

/* ================================================================== */
/*  PARTICLE FALL – Canvas port of p5 stair-waterway effect           */
/* ================================================================== */
interface Drop {
  x: number
  y: number
  g: number   // gravity accumulator
  s: number   // size
}

export default function ParticleFall() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const animRef = useRef<number>(0)

  useEffect(() => {
    const canvas = canvasRef.current
    const container = containerRef.current
    if (!canvas || !container) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    // Seed perlin with fixed seed for reproducibility
    const W = 720
    const H = Math.min(2400, window.innerHeight * 3)
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    canvas.width = W * dpr
    canvas.height = H * dpr
    ctx.scale(dpr, dpr)

    const MAX_PARTICLES = W * 9
    const particles: (Drop | undefined)[] = new Array(MAX_PARTICLES)
    let time = 0

    /* ---- Gaussian blur helper ---- */
    const blurCanvas = document.createElement('canvas')
    blurCanvas.width = W; blurCanvas.height = H
    const blurCtx = blurCanvas.getContext('2d')!

    const draw = () => {
      // Fade previous frame for trail effect
      ctx.fillStyle = 'rgba(10, 7, 5, 0.035)'
      ctx.fillRect(0, 0, W, H)

      // Apply subtle blur via downsample + upsample
      blurCtx.drawImage(canvas, 0, 0, W, H, 0, 0, W * 0.5, H * 0.5)
      ctx.drawImage(blurCanvas, 0, 0, W * 0.5, H * 0.5, 0, 0, W, H)

      ctx.strokeStyle = 'rgba(196, 168, 130, 0.7)'

      // ---- Spawn 9 particles per frame ----
      let i = 9
      while (i--) {
        const index = time % MAX_PARTICLES
        particles[index] = {
          x: (time * 99) % W,
          y: 0,
          g: 0,
          s: 2.5,
        }
        time++
      }

      // ---- Update & render ----
      for (let idx = 0; idx < particles.length; idx++) {
        const p = particles[idx]
        if (!p) continue

        p.s *= 0.997
        if (p.s < 0.1) { particles[idx] = undefined; continue }

        ctx.lineWidth = p.s
        ctx.beginPath()
        ctx.moveTo(p.x, p.y)

        const N = noise3D(p.x / W, p.y / 9, time / W)

        // Horizontal motion
        if (N > 0.4) {
          p.x += 0
        } else {
          if ((N % 0.1) > 0.05) p.x += 1
          else p.x -= 1
          p.g = 0
        }

        // Vertical motion
        if (N > 0.4) {
          p.g += 0.5
          p.y += p.g
        } else {
          p.y += 0.5
        }

        ctx.lineTo(p.x, p.y)
        ctx.stroke()

        // Remove if off-screen
        if (p.y > H) particles[idx] = undefined
      }

      animRef.current = requestAnimationFrame(draw)
    }

    animRef.current = requestAnimationFrame(draw)
    return () => cancelAnimationFrame(animRef.current)
  }, [])

  return (
    <div
      ref={containerRef}
      id="transition"
      className="relative w-full"
      style={{
        height: '250vh',
        background: 'linear-gradient(180deg, #1a1410 0%, #0a0705 30%, #0a0705 70%, #1a1410 100%)',
      }}
    >
      <canvas
        ref={canvasRef}
        style={{
          position: 'absolute',
          top: 0,
          left: '50%',
          transform: 'translateX(-50%)',
          width: '720px',
          height: '100%',
          maxWidth: '100vw',
        }}
      />
      {/* Fade overlays for smooth blending */}
      <div
        className="absolute top-0 left-0 w-full h-[15vh] pointer-events-none"
        style={{ background: 'linear-gradient(180deg, #1a1410 0%, transparent 100%)' }}
      />
      <div
        className="absolute bottom-0 left-0 w-full h-[15vh] pointer-events-none"
        style={{ background: 'linear-gradient(0deg, #1a1410 0%, transparent 100%)' }}
      />
    </div>
  )
}
