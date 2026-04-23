import { useEffect, useRef, useState, useCallback } from 'react'

/* Forest journey images + skill text overlay */
const FOREST_IMAGES = [
  '/assets/skill-forest-1.jpg',   // 0: initial forest entrance
  '/assets/skill-forest-2.png',   // 1: deeper forest — Skill 1
  '/assets/skill-forest-3.jpg',   // 2: deeper — Skill 2
  '/assets/skill-forest-4.jpg',   // 3: deeper — Skill 3
  '/assets/skill-forest-5.jpg',   // 4: two figures — Skill 4
  '/assets/skill-forest-6.jpg',   // 5: two figures raise hands — Skill 5
  '/assets/skill-forest-7.jpg',   // 6: become a tree
  '/assets/skill-forest-8.jpg',   // 7: tree sprouts flowers
  '/assets/skill-forest-9.png',   // 8: more flowers
  '/assets/skill-forest-10.png',  // 9: more flowers
  '/assets/skill-forest-11.jpg',  // 10: full bloom
]

const SKILLS = [
  null,
  { title: 'Concept Development', desc: 'Translating abstract ideas into clear creative directions' },
  { title: 'Narrative Thinking', desc: 'Structuring relationships between images, ideas, and emotional progression' },
  { title: 'Visual Composition', desc: 'Building atmosphere through rhythm, contrast, and visual coherence' },
  { title: 'Critical Reflection', desc: 'Evaluating work and identifying areas for improvement' },
  { title: 'Interdisciplinary Thinking', desc: 'Integrating literature, human behaviour, and visual design into cohesive practice' },
]
const FOREST_AUDIO = '/assets/forest-ambient.mp3'

export default function Skills() {
  const sectionRef = useRef<HTMLElement>(null)
  const imgRefs = useRef<(HTMLImageElement | null)[]>([])
  const audioRef = useRef<HTMLAudioElement>(null)
  const [step, setStep] = useState(0)
  const [showText, setShowText] = useState(false)
  const [textVisible, setTextVisible] = useState(false)
  const [autoPlaying, setAutoPlaying] = useState(false)
  const [loaded, setLoaded] = useState(false)

  // Preload images
  useEffect(() => {
    let c = 0
    FOREST_IMAGES.forEach((s) => {
      const img = new Image()
      img.onload = () => { c++; if (c >= 11) setLoaded(true) }
      img.onerror = () => { c++; if (c >= 11) setLoaded(true) }
      img.src = s
    })
  }, [])

  // Forest ambient audio: play when section is visible, fade out when not
  useEffect(() => {
    const section = sectionRef.current
    if (!section) return
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!audioRef.current) return
          if (entry.isIntersecting && entry.intersectionRatio > 0.3) {
            audioRef.current.volume = 0.4
            audioRef.current.play().catch(() => {})
          } else {
            // Fade out
            const fade = () => {
              if (!audioRef.current) return
              if (audioRef.current.volume > 0.02) {
                audioRef.current.volume -= 0.02
                setTimeout(fade, 80)
              } else {
                audioRef.current.pause()
              }
            }
            fade()
          }
        })
      },
      { threshold: [0, 0.3, 0.5, 1] }
    )
    observer.observe(section)
    return () => observer.disconnect()
  }, [])

  // Show skill text after forest image transitions in
  useEffect(() => {
    if (step >= 1 && step <= 5) {
      setShowText(false)
      setTextVisible(false)
      // Fade in text after image transition
      const t1 = setTimeout(() => setShowText(true), 800)
      const t2 = setTimeout(() => setTextVisible(true), 1000)
      return () => { clearTimeout(t1); clearTimeout(t2) }
    } else {
      setShowText(false)
      setTextVisible(false)
    }
  }, [step])

  // Auto-play tree transformation after Skill 5
  useEffect(() => {
    if (step === 6 && autoPlaying) {
      const delays = [800, 1600, 2400, 3200, 4000]
      const timers = delays.map((d, i) =>
        setTimeout(() => {
          if (imgRefs.current[6 + i]) {
            imgRefs.current[6 + i]!.style.opacity = '1'
          }
        }, d)
      )
      return () => timers.forEach(clearTimeout)
    }
  }, [step, autoPlaying])

  const handleClick = useCallback(() => {
    if (step < 5) {
      // Steps 0-4: click to advance to next forest + show skill
      const next = step + 1
      setStep(next)
      if (imgRefs.current[next]) {
        imgRefs.current[next]!.style.opacity = '1'
      }
    } else if (step === 5) {
      // Step 5: click to start tree transformation
      setStep(6)
      if (imgRefs.current[6]) {
        imgRefs.current[6]!.style.opacity = '1'
      }
      // Start auto-play after a brief pause
      setTimeout(() => setAutoPlaying(true), 500)
    }
  }, [step])

  const currentSkill = step >= 1 && step <= 5 ? SKILLS[step] : null

  return (
    <section
      ref={sectionRef}
      id="skills"
      className="relative w-full overflow-hidden"
      style={{ height: '100dvh', backgroundColor: '#1a1410' }}
    >
      {/* Forest background layers */}
      {FOREST_IMAGES.map((src, i) => (
        <img
          key={i}
          ref={(el) => { imgRefs.current[i] = el }}
          src={src}
          alt=""
          className="absolute inset-0 w-full h-full"
          style={{
            objectFit: 'cover',
            objectPosition: 'center center',
            opacity: i === 0 ? 1 : 0,
            transition: i >= 6 && i <= 10 ? 'opacity 1.5s ease-in-out' : 'opacity 2s ease-in-out',
            zIndex: i + 1,
            pointerEvents: 'none',
          }}
        />
      ))}

      {/* Click area (steps 0-5 only) */}
      {step <= 5 && (
        <div
          className="absolute inset-0"
          style={{ zIndex: 20, cursor: 'pointer' }}
          onClick={handleClick}
        />
      )}

      {/* Skill text overlay */}
      {showText && currentSkill && (
        <div
          className="absolute inset-0 flex items-center justify-center pointer-events-none"
          style={{
            zIndex: 15,
            opacity: textVisible ? 1 : 0,
            transition: 'opacity 1.5s ease-out',
          }}
        >
          <div className="text-center max-w-xl px-8">
            <h3
              className="font-display text-[#f0e6d6] mb-4"
              style={{
                fontSize: 'clamp(22px, 3.5vw, 38px)',
                textShadow: '0 2px 30px rgba(0,0,0,0.9), 0 0 60px rgba(0,0,0,0.6)',
                letterSpacing: '0.03em',
                lineHeight: 1.2,
              }}
            >
              {currentSkill.title}
            </h3>
            <p
              className="text-[#c4b5a0] font-body leading-relaxed"
              style={{
                fontSize: 'clamp(13px, 1.6vw, 17px)',
                textShadow: '0 1px 12px rgba(0,0,0,0.9), 0 0 30px rgba(0,0,0,0.5)',
                opacity: 0.85,
              }}
            >
              {currentSkill.desc}
            </p>
          </div>
        </div>
      )}

      {/* Hint text */}
      {step <= 5 && (
        <div
          className="absolute bottom-16 left-1/2 -translate-x-1/2 font-mono text-xs uppercase tracking-[0.14em] pointer-events-none"
          style={{
            zIndex: 18,
            color: step === 0 ? 'rgba(200,185,165,0.35)' : 'rgba(200,185,165,0.25)',
            opacity: loaded ? 1 : 0,
            transition: 'opacity 2s ease-out',
          }}
        >
          {step === 0 ? 'click to enter the forest' : step === 5 ? 'click to continue' : 'click to go deeper'}
        </div>
      )}

      {/* "My Skills" section title */}
      <div
        className="absolute top-10 left-1/2 -translate-x-1/2 font-mono text-xs uppercase tracking-[0.2em] pointer-events-none"
        style={{
          zIndex: 18,
          color: 'rgba(200,185,165,0.3)',
        }}
      >
        My Skills
      </div>

      {/* Forest ambient audio */}
      <audio ref={audioRef} src={FOREST_AUDIO} loop preload="auto" />
    </section>
  )
}
