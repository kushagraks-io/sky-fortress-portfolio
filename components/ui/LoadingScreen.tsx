'use client'

import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'

export default function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  const progressRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let progress = 0
    const interval = setInterval(() => {
      progress += 12
      if (progress >= 100) {
        progress = 100
        clearInterval(interval)
        if (progressRef.current) {
          progressRef.current.style.width = '100%'
        }
        setTimeout(() => {
          onComplete()
        }, 300)
        return
      }
      if (progressRef.current) {
        progressRef.current.style.width = `${progress}%`
      }
    }, 60)

    const fallback = setTimeout(() => {
      clearInterval(interval)
      onComplete()
    }, 3000)

    return () => {
      clearInterval(interval)
      clearTimeout(fallback)
    }
  }, [onComplete])

  const ambientOrbs = Array.from({ length: 5 }, (_, i) => ({
    id: i,
    width: 200 + i * 50,
    left: `${12 + i * 18}%`,
    top: `${15 + (i % 3) * 22}%`,
  }))

  const particles = Array.from({ length: 15 }, (_, i) => ({
    id: i,
    size: 2 + (i % 3),
    left: `${(i * 7.7 + 5) % 100}%`,
    top: `${(i * 11.3 + 12) % 100}%`,
    dur: 3.5 + (i % 3) * 1.2, // Numeric value (seconds) for Framer Motion
    delay: (i % 4) * 0.8, // Numeric value (seconds) for Framer Motion
  }))

  return (
    <div
      className="loading-screen"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 1000,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        background: '#060B14',
        backgroundImage: 'radial-gradient(ellipse at 20% 50%, rgba(56,189,248,0.08) 0%, transparent 50%), radial-gradient(ellipse at 80% 50%, rgba(245,158,11,0.06) 0%, transparent 50%)',
      }}
    >
      {/* Ambient orbs */}
      <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none' }}>
        {ambientOrbs.map((orb) => (
          <motion.div
            key={orb.id}
            style={{
              position: 'absolute',
              borderRadius: '50%',
              filter: 'blur(60px)',
              opacity: 0.12,
              width: `${orb.width}px`,
              height: `${orb.width}px`,
              background: orb.id % 2 === 0
                ? 'radial-gradient(circle, #38BDF8, transparent)'
                : 'radial-gradient(circle, #F59E0B, transparent)',
              left: orb.left,
              top: orb.top,
            }}
            animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.18, 0.1] }}
            transition={{ duration: 4 + orb.id, repeat: Infinity, ease: 'easeInOut', delay: orb.id * 0.3 }}
          />
        ))}
      </div>

      {/* Center content */}
      <div style={{ textAlign: 'center', marginBottom: '3rem', position: 'relative', zIndex: 10 }}>
        <motion.div
          style={{ fontSize: '5rem', marginBottom: '1.5rem', display: 'inline-block' }}
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          🏰
        </motion.div>

        <h1
          style={{
            fontFamily: 'Space Grotesk, sans-serif',
            fontSize: 'clamp(2rem, 6vw, 3rem)',
            fontWeight: 700,
            marginBottom: '0.5rem',
            background: 'linear-gradient(135deg, #38BDF8, #67E8F9, #F59E0B)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}
        >
          Sky Fortress
        </h1>

        <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.8rem', letterSpacing: '0.2em', textTransform: 'uppercase', fontFamily: 'Inter, sans-serif' }}>
          Entering the Ancient Realm...
        </p>
      </div>

      {/* Progress bar */}
      <div style={{ position: 'relative', zIndex: 10 }}>
        <div style={{ width: '280px', height: '2px', background: 'rgba(255,255,255,0.08)', borderRadius: '2px', overflow: 'hidden' }}>
          <div
            ref={progressRef}
            style={{
              height: '100%',
              borderRadius: '2px',
              background: 'linear-gradient(90deg, #38BDF8, #F59E0B, #10B981)',
              width: '0%',
              transition: 'width 0.1s ease',
              boxShadow: '0 0 8px rgba(56,189,248,0.7)',
            }}
          />
        </div>

        <div style={{ marginTop: '0.75rem', display: 'flex', justifyContent: 'space-between', color: 'rgba(255,255,255,0.25)', fontSize: '0.7rem', fontFamily: 'Inter, sans-serif' }}>
          <span>Summoning the fortress</span>
          <span>Loading assets...</span>
        </div>
      </div>

      {/* Floating particles using deterministic layout to avoid hydration issues */}
      {particles.map((p) => (
        <motion.div
          key={p.id}
          style={{
            position: 'absolute',
            borderRadius: '50%',
            width: `${p.size}px`,
            height: `${p.size}px`,
            background: p.id % 3 === 0 ? '#38BDF8' : p.id % 3 === 1 ? '#F59E0B' : '#10B981',
            left: p.left,
            top: p.top,
            pointerEvents: 'none',
          }}
          animate={{ y: [0, -80], opacity: [0, 0.8, 0], scale: [0.5, 1, 0.2] }}
          transition={{ duration: p.dur, repeat: Infinity, delay: p.delay, ease: 'easeOut' }}
        />
      ))}
    </div>
  )
}
