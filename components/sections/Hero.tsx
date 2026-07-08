'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { PERSONAL } from '@/lib/constants'

// CSS particles with GPU animation
function Particle({ x, y, color, size, delay, dur }: { x: number; y: number; color: string; size: number; delay: number; dur: number }) {
  return (
    <div
      className="absolute rounded-full pointer-events-none"
      style={{
        left: `${x}%`,
        top: `${y}%`,
        width: `${size}px`,
        height: `${size}px`,
        backgroundColor: color,
        opacity: 0,
        transform: 'translateY(0)',
        animation: `floatUp ${dur}s linear infinite`,
        animationDelay: `${delay}s`,
        willChange: 'transform, opacity',
      }}
    />
  )
}

export default function HeroSection() {
  const containerRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '25%'])
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0])
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.95])

  // Reduced star count & using deterministic positions to avoid hydration mismatch
  const stars = Array.from({ length: 45 }, (_, i) => ({
    id: i,
    left: `${(i * 17.3 + 3.1) % 100}%`,
    top: `${(i * 23.7 + 7.9) % 75}%`,
    size: 0.8 + (i % 3) * 0.4,
    dur: `${2.5 + (i % 4) * 0.7}s`,
    delay: `${(i % 5) * 0.6}s`,
  }))

  // Reduced particle count with deterministic coordinates
  const particles = Array.from({ length: 15 }, (_, i) => ({
    x: (i * 21.1 + 13) % 100,
    y: 80 + (i % 3) * 5,
    color: i % 3 === 0 ? '#38BDF8' : i % 3 === 1 ? '#F59E0B' : '#10B981',
    size: 2.5 + (i % 3) * 0.8,
    delay: (i % 5) * 0.8,
    dur: 5 + (i % 4) * 0.9,
  }))

  // Banners utilizing simple CSS
  const banners = [
    { left: '8%',  top: '12%', color: '#38BDF8', height: 80, delay: 0 },
    { left: '12%', top: '10%', color: '#F59E0B', height: 100, delay: 0.5 },
    { left: '88%', top: '14%', color: '#10B981', height: 75, delay: 1 },
    { left: '92%', top: '11%', color: '#38BDF8', height: 90, delay: 0.3 },
  ]

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, #060B14 0%, #0A1628 30%, #0D2044 60%, #0A1628 100%)',
      }}
    >
      {/* CSS animation definitions */}
      <style jsx global>{`
        @keyframes floatUp {
          0% { transform: translateY(0); opacity: 0; }
          15% { opacity: 0.7; }
          85% { opacity: 0.7; }
          100% { transform: translateY(-100px); opacity: 0; }
        }
        @keyframes customTwinkle {
          0%, 100% { opacity: 0.15; }
          50% { opacity: 0.95; }
        }
        @keyframes cssWave {
          0%, 100% { transform: skewX(-2deg) scaleX(0.98); }
          50% { transform: skewX(2deg) scaleX(1.02); }
        }
      `}</style>

      {/* Atmospheric background */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Sky gradient orbs (no motion.div continuous animation, just static glows to save CPU) */}
        <div
          className="absolute rounded-full blur-[120px]"
          style={{
            width: 800,
            height: 800,
            left: '-10%',
            top: '-20%',
            background: 'radial-gradient(circle, rgba(56,189,248,0.08) 0%, transparent 70%)',
          }}
        />
        <div
          className="absolute rounded-full blur-[100px]"
          style={{
            width: 600,
            height: 600,
            right: '-5%',
            bottom: '10%',
            background: 'radial-gradient(circle, rgba(245,158,11,0.06) 0%, transparent 70%)',
          }}
        />

        {/* CSS stars */}
        {stars.map((star) => (
          <div
            key={star.id}
            className="absolute rounded-full bg-white"
            style={{
              left: star.left,
              top: star.top,
              width: `${star.size}px`,
              height: `${star.size}px`,
              animation: `customTwinkle ${star.dur} ease-in-out infinite`,
              animationDelay: star.delay,
              willChange: 'opacity',
            }}
          />
        ))}

        {/* Grid lines */}
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: 'linear-gradient(rgba(56,189,248,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(56,189,248,0.5) 1px, transparent 1px)',
            backgroundSize: '80px 80px',
          }}
        />

        {/* GPU particles */}
        {particles.map((p, i) => (
          <Particle key={i} {...p} />
        ))}

        {/* Banners with CSS skew */}
        {banners.map((b, i) => (
          <div
            key={i}
            className="absolute w-2.5 rounded-sm"
            style={{
              left: b.left,
              top: b.top,
              height: `${b.height}px`,
              background: `linear-gradient(180deg, ${b.color}, transparent)`,
              opacity: 0.6,
              transformOrigin: 'top center',
              animation: 'cssWave 4s ease-in-out infinite',
              animationDelay: `${b.delay}s`,
              willChange: 'transform',
            }}
          />
        ))}
      </div>

      {/* Fortress silhouette */}
      <motion.div
        className="absolute bottom-0 left-0 right-0 pointer-events-none"
        style={{ y, opacity }}
      >
        <svg viewBox="0 0 1440 400" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
          {/* Cloud layer */}
          <ellipse cx="200" cy="300" rx="200" ry="60" fill="rgba(56,189,248,0.03)" />
          <ellipse cx="800" cy="320" rx="300" ry="70" fill="rgba(56,189,248,0.02)" />
          <ellipse cx="1300" cy="290" rx="220" ry="55" fill="rgba(56,189,248,0.03)" />

          {/* Main fortress body */}
          <rect x="520" y="200" width="400" height="200" fill="rgba(10,15,30,0.85)" />
          {/* Towers */}
          <rect x="500" y="140" width="60" height="260" fill="rgba(12,18,36,0.92)" />
          <rect x="880" y="140" width="60" height="260" fill="rgba(12,18,36,0.92)" />
          <rect x="640" y="100" width="50" height="300" fill="rgba(14,20,42,0.95)" />
          <rect x="750" y="120" width="50" height="280" fill="rgba(14,20,42,0.95)" />
          {/* Tower tops */}
          <polygon points="500,140 530,100 560,140" fill="rgba(56,189,248,0.3)" />
          <polygon points="880,140 910,100 940,140" fill="rgba(56,189,248,0.3)" />
          <polygon points="640,100 665,55 690,100" fill="rgba(245,158,11,0.4)" />
          <polygon points="750,120 775,75 800,120" fill="rgba(56,189,248,0.3)" />
          {/* Gate */}
          <rect x="660" y="280" width="80" height="120" rx="40" fill="rgba(56,189,248,0.12)" />
          {/* Windows — glowing */}
          {[[540,180],[870,180],[650,160],[760,140]].map(([wx,wy],i) => (
            <rect
              key={i} x={wx} y={wy} width="20" height="28" rx="10"
              fill={i % 2 === 0 ? 'rgba(245,158,11,0.6)' : 'rgba(56,189,248,0.5)'}
              style={{
                animation: 'customTwinkle 3s ease-in-out infinite',
                animationDelay: `${i * 0.5}s`,
              }}
            />
          ))}

          {/* Ground fade */}
          <rect x="0" y="340" width="1440" height="60" fill="url(#groundFade)" />
          <defs>
            <linearGradient id="groundFade" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="transparent" />
              <stop offset="100%" stopColor="#060B14" />
            </linearGradient>
          </defs>
        </svg>
      </motion.div>

      {/* Hero content */}
      <motion.div
        className="relative z-10 text-center px-6 max-w-4xl mx-auto"
        style={{ y, scale, opacity }}
      >
        {/* Badge */}
        <div className="inline-flex items-center gap-2 mb-6">
          <span className="section-badge">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            {PERSONAL.available ? 'Available for Freelance' : 'Open to Opportunities'}
          </span>
        </div>

        {/* Name */}
        <h1
          className="font-grotesk text-6xl md:text-8xl font-bold mb-4 leading-none tracking-tight"
          style={{
            background: 'linear-gradient(135deg, #FFFFFF 0%, #38BDF8 40%, #67E8F9 60%, #F59E0B 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}
        >
          {PERSONAL.name}
        </h1>

        {/* Title */}
        <p className="font-grotesk text-xl md:text-2xl text-white/70 mb-4 font-medium">
          {PERSONAL.title}
        </p>

        {/* Headline */}
        <h2
          className="font-grotesk text-2xl md:text-4xl font-bold mb-10"
          style={{
            background: 'linear-gradient(135deg, #38BDF8, #67E8F9)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}
        >
          Building Intelligent Digital Experiences for the Future
        </h2>

        {/* CTA Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4">
          <a href="#about" className="btn-primary">
            🏰 Explore the Fortress
          </a>
          <button
            disabled
            className="btn-secondary opacity-40 cursor-not-allowed pointer-events-none"
            style={{ borderStyle: 'dashed' }}
            title="Resume is coming soon!"
          >
            📄 View Resume
          </button>
          <a href="#contact" className="btn-gold">
            ✉️ Contact
          </a>
        </div>

        {/* Scroll indicator */}
        <div className="mt-16 flex flex-col items-center gap-2">
          <p className="text-white/30 text-xs font-inter tracking-widest uppercase">Scroll to Explore</p>
          <div className="w-5 h-8 rounded-full border border-white/20 flex items-start justify-center pt-1.5">
            <div className="w-1 h-2 rounded-full bg-sky-blue/70 animate-bounce" style={{ backgroundColor: '#38BDF8' }} />
          </div>
        </div>
      </motion.div>

      {/* Static carrier birds to reduce page render workload */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(3)].map((_, i) => (
          <div
            key={`bird-${i}`}
            className="absolute text-xs opacity-20"
            style={{
              top: `${20 + i * 15}%`,
              left: '-20px',
              animation: `cssFly ${20 + i * 8}s linear infinite`,
              animationDelay: `${i * 5}s`,
            }}
          >
            🕊️
          </div>
        ))}
      </div>

      <style jsx>{`
        @keyframes cssFly {
          0% { transform: translateX(0) scaleX(1); left: -50px; }
          100% { transform: translateX(110vw) scaleX(1); left: 100%; }
        }
      `}</style>
    </section>
  )
}
