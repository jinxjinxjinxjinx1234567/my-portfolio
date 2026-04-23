import { useEffect, useRef, useState } from 'react'

const NAV_LINKS = [
  { label: 'ABOUT', target: 'about' },
  { label: 'FLICKER', target: 'flicker' },
  { label: 'SKILLS', target: 'skills' },
  { label: 'AUDIENCE', target: 'audience' },
  { label: 'CONTACT', target: 'contact' },
]

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('')
  const navRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > window.innerHeight * 0.8)

      const sections = NAV_LINKS.map((l) => document.getElementById(l.target))
      const scrollPos = window.scrollY + 200

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i]
        if (section && section.offsetTop <= scrollPos) {
          setActiveSection(NAV_LINKS[i].target)
          break
        }
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollTo = (id: string) => {
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <nav
      ref={navRef}
      className="fixed top-0 left-0 w-full z-50 transition-all duration-700"
      style={{
        backgroundColor: scrolled ? 'rgba(26, 20, 16, 0.85)' : 'transparent',
        backdropFilter: scrolled ? 'blur(12px)' : 'none',
        WebkitBackdropFilter: scrolled ? 'blur(12px)' : 'none',
      }}
    >
      <div className="flex items-center justify-between h-16 px-6 md:px-12 max-w-[1400px] mx-auto">
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="font-mono text-xs uppercase tracking-[0.1em] text-sepia-dim hover:text-sepia-cream transition-colors duration-400"
        >
          JINXUAN FU
        </button>

        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <button
              key={link.target}
              onClick={() => scrollTo(link.target)}
              className="relative font-mono text-xs uppercase tracking-[0.1em] text-sepia-dim hover:text-sepia-cream transition-colors duration-400 group"
            >
              {link.label}
              <span
                className="absolute -bottom-1 left-0 h-px bg-sepia-warm transition-all duration-300"
                style={{
                  width: activeSection === link.target ? '100%' : '0%',
                }}
              />
            </button>
          ))}
        </div>
      </div>
    </nav>
  )
}
