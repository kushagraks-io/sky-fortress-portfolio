'use client'

import { useEffect, useState, useRef, useCallback } from 'react'

// Sections
import HeroSection from '@/components/sections/Hero'
import AboutSection from '@/components/sections/About'
import SkillsSection from '@/components/sections/Skills'
import ExperienceSection from '@/components/sections/Experience'
import ProjectsSection from '@/components/sections/Projects'
import ResearchSection from '@/components/sections/Research'
import CertificationsSection from '@/components/sections/Certifications'
import AchievementsSection from '@/components/sections/Achievements'
import GitHubSection from '@/components/sections/GitHub'
import ContactSection from '@/components/sections/Contact'

// UI
import Navigation from '@/components/ui/Navigation'
import AIAssistant from '@/components/ui/AIAssistant'
import LoadingScreen from '@/components/ui/LoadingScreen'

import { PERSONAL } from '@/lib/constants'

export default function HomePage() {
  const [loading, setLoading] = useState(true)
  const [fadeOut, setFadeOut] = useState(false)

  // DOM refs for cursor — NO state updates = no re-renders
  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)
  const cursorTarget = useRef({ x: 0, y: 0 })
  const cursorRing = useRef({ x: 0, y: 0 })
  const rafRef = useRef<number>(0)
  const lenisRaf = useRef<number>(0)

  const handleLoadComplete = useCallback(() => {
    setFadeOut(true)
    setTimeout(() => setLoading(false), 600)
  }, [])

  // Lenis smooth scroll — only after loading
  useEffect(() => {
    if (loading) return
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    let lenis: any = null

    const init = async () => {
      try {
        const LenisModule = await import('lenis')
        const LenisClass = LenisModule.default || LenisModule
        lenis = new LenisClass({
          duration: 1.2,
          easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
          smoothWheel: true,
          wheelMultiplier: 0.8,
        })
        const raf = (time: number) => {
          lenis.raf(time)
          lenisRaf.current = requestAnimationFrame(raf)
        }
        lenisRaf.current = requestAnimationFrame(raf)
      } catch { /* graceful skip */ }
    }

    init()
    return () => {
      cancelAnimationFrame(lenisRaf.current)
      lenis?.destroy?.()
    }
  }, [loading])

  // Custom cursor — direct DOM manipulation, zero React re-renders
  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      cursorTarget.current = { x: e.clientX, y: e.clientY }
      // Move dot instantly
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${e.clientX - 5}px, ${e.clientY - 5}px)`
      }
    }
    window.addEventListener('mousemove', onMouseMove, { passive: true })

    // Ring follows with lag — RAF loop updating DOM directly
    const loop = () => {
      cursorRing.current.x += (cursorTarget.current.x - cursorRing.current.x) * 0.12
      cursorRing.current.y += (cursorTarget.current.y - cursorRing.current.y) * 0.12
      if (ringRef.current) {
        ringRef.current.style.transform = `translate(${cursorRing.current.x - 16}px, ${cursorRing.current.y - 16}px)`
      }
      rafRef.current = requestAnimationFrame(loop)
    }
    rafRef.current = requestAnimationFrame(loop)

    return () => {
      window.removeEventListener('mousemove', onMouseMove)
      cancelAnimationFrame(rafRef.current)
    }
  }, [])

  return (
    <>
      {/* Custom cursor — DOM-only, no React state */}
      <div className="pointer-events-none fixed inset-0 z-[9999] hidden md:block" aria-hidden>
        <div
          ref={dotRef}
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: 10,
            height: 10,
            borderRadius: '50%',
            background: '#38BDF8',
            boxShadow: '0 0 8px #38BDF8',
            pointerEvents: 'none',
            willChange: 'transform',
          }}
        />
        <div
          ref={ringRef}
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: 32,
            height: 32,
            borderRadius: '50%',
            border: '1.5px solid rgba(56,189,248,0.5)',
            pointerEvents: 'none',
            willChange: 'transform',
          }}
        />
      </div>

      {/* Loading screen */}
      {loading && (
        <div style={{ transition: 'opacity 0.6s ease', opacity: fadeOut ? 0 : 1, pointerEvents: fadeOut ? 'none' : 'auto' }}>
          <LoadingScreen onComplete={handleLoadComplete} />
        </div>
      )}

      {/* Main content — simple fade-in via CSS, not Framer Motion */}
      <main
        style={{
          opacity: loading ? 0 : 1,
          transition: 'opacity 0.8s ease',
          display: loading ? 'none' : 'block',
        }}
      >
        <Navigation />
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ExperienceSection />
        <ProjectsSection />
        <ResearchSection />
        <CertificationsSection />
        <AchievementsSection />
        <GitHubSection />
        <ContactSection />

        <footer className="relative py-10 border-t border-white/5" style={{ background: '#020408' }}>
          <div className="container-xl flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <span className="text-xl">🏰</span>
              <span className="font-grotesk font-bold text-white/60">&lt;{PERSONAL.name}/&gt;</span>
            </div>
            <p className="font-inter text-xs text-white/30 text-center">
              Built with curiosity, caffeine &amp; code · {new Date().getFullYear()}
            </p>
            <div className="flex items-center gap-4">
              <a href={`https://github.com/${PERSONAL.github}`} target="_blank" rel="noopener noreferrer"
                className="text-white/30 hover:text-white/70 text-sm transition-colors font-inter">GitHub</a>
              <a href={PERSONAL.linkedin} target="_blank" rel="noopener noreferrer"
                className="text-white/30 hover:text-white/70 text-sm transition-colors font-inter">LinkedIn</a>
              <a href={`mailto:${PERSONAL.email}`}
                className="text-white/30 hover:text-white/70 text-sm transition-colors font-inter">Email</a>
            </div>
          </div>
        </footer>

        <AIAssistant />
      </main>
    </>
  )
}
