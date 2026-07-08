'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { RESEARCH_AREAS } from '@/lib/constants'

// Pre-defined static star configuration to prevent random generations on every render
const CONSTELLATION_STARS = Array.from({ length: 22 }, (_, i) => ({
  id: i,
  x: (i * 17.3 + 7) % 100,
  y: (i * 23.7 + 11) % 100,
  size: 1 + (i % 3) * 0.8,
  dur: `${2.5 + (i % 4) * 0.7}s`,
  delay: `${(i % 5) * 0.6}s`,
}))

export default function ResearchSection() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section
      id="research"
      className="section-wrapper relative overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #060B14 0%, #040810 60%, #060B14 100%)' }}
    >
      <style jsx>{`
        @keyframes researchTwinkle {
          0%, 100% { opacity: 0.15; }
          50% { opacity: 0.85; }
        }
        @keyframes telescopeFloat {
          0%, 100% { transform: translateY(0) rotate(-3deg); }
          50% { transform: translateY(-6px) rotate(3deg); }
        }
        @keyframes lineGlow {
          0%, 100% { opacity: 0.25; }
          50% { opacity: 0.7; }
        }
      `}</style>

      {/* Observatory atmosphere — deep space */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Constellation stars using performant CSS */}
        {CONSTELLATION_STARS.map((star) => (
          <div
            key={star.id}
            className="absolute rounded-full bg-white"
            style={{
              width: `${star.size}px`,
              height: `${star.size}px`,
              left: `${star.x}%`,
              top: `${star.y}%`,
              animation: `researchTwinkle ${star.dur} ease-in-out infinite`,
              animationDelay: star.delay,
              willChange: 'opacity',
            }}
          />
        ))}

        {/* Nebula glow */}
        <div className="absolute inset-0 opacity-20"
          style={{ background: 'radial-gradient(ellipse 80% 40% at 50% 50%, rgba(99,102,241,0.2), transparent)' }} />

        {/* Neural network lines (decorative CSS animations) */}
        <svg className="absolute inset-0 w-full h-full opacity-5" viewBox="0 0 100 100" preserveAspectRatio="none">
          {[[20,20,80,50],[80,50,50,80],[50,80,20,20],[30,60,70,30],[60,20,40,80]].map(([x1,y1,x2,y2], i) => (
            <line
              key={i} x1={`${x1}%`} y1={`${y1}%`} x2={`${x2}%`} y2={`${y2}%`}
              stroke="#6366F1" strokeWidth="0.25"
              style={{
                animation: `lineGlow ${3.5 + i}s ease-in-out infinite`,
                animationDelay: `${i * 0.5}s`,
              }}
            />
          ))}
        </svg>
      </div>

      <div className="container-xl relative z-10" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <div className="section-badge" style={{ color: '#818CF8', background: 'rgba(129,140,248,0.1)', borderColor: 'rgba(129,140,248,0.25)' }}>
            <span>🔭</span> Royal Observatory
          </div>
          <h2 className="section-title mt-3" style={{
            background: 'linear-gradient(135deg, #818CF8, #A5B4FC, #67E8F9)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}>
            Research Frontiers
          </h2>
          <p className="section-subtitle mx-auto mt-4">
            Charting the constellations of knowledge — areas of deep curiosity and ongoing exploration.
          </p>
        </motion.div>

        {/* Telescope + Areas */}
        <div className="grid lg:grid-cols-2 gap-10 items-start">
          {/* Left — Big telescope visual */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="relative"
          >
            <div className="glass rounded-2xl p-8 text-center relative overflow-hidden">
              <div className="absolute inset-0 pointer-events-none opacity-5"
                style={{ background: 'radial-gradient(ellipse at center, rgba(129,140,248,0.5), transparent)' }} />

              <div
                className="text-[120px] leading-none mb-6 pointer-events-none"
                style={{
                  display: 'inline-block',
                  animation: 'telescopeFloat 5s ease-in-out infinite',
                  willChange: 'transform',
                }}
              >
                🔭
              </div>

              <h3 className="font-grotesk font-bold text-2xl text-white mb-3">Current Research Roadmap</h3>
              <p className="text-white/50 font-inter text-sm leading-relaxed mb-6">
                Exploring the intersection of AI, full-stack systems, and creative technology — mapping the path ahead.
              </p>

              {/* Roadmap phases */}
              <div className="text-left space-y-3">
                {[
                  { phase: 'Now', label: 'Mastering React & Next.js ecosystem', color: '#10B981', done: true },
                  { phase: 'Q3 2026', label: 'Deep dive into LLM fine-tuning', color: '#38BDF8', done: false },
                  { phase: 'Q4 2026', label: 'Launch first SaaS product', color: '#F59E0B', done: false },
                  { phase: '2027', label: 'Research in AI-Human interaction', color: '#818CF8', done: false },
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                      style={{ backgroundColor: item.color, boxShadow: `0 0 6px ${item.color}` }} />
                    <div className="flex-1 flex items-center justify-between gap-2">
                      <span className="text-sm font-inter text-white/70">{item.label}</span>
                      <span className="text-xs font-grotesk font-bold shrink-0" style={{ color: item.color }}>{item.phase}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right — Research areas */}
          <div className="space-y-4">
            {RESEARCH_AREAS.map((area, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 15 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.1 + i * 0.08 }}
                className="glass glass-hover rounded-xl p-5 flex items-start gap-4 transition-all duration-300 hover:translate-x-1"
              >
                <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl flex-shrink-0"
                  style={{ background: 'rgba(129,140,248,0.12)', border: '1px solid rgba(129,140,248,0.2)' }}>
                  {area.icon}
                </div>
                <div>
                  <h4 className="font-grotesk font-semibold text-white mb-1">{area.title}</h4>
                  <p className="text-white/55 font-inter text-sm leading-relaxed">{area.desc}</p>
                </div>
              </motion.div>
            ))}

            {/* Equation decoration */}
            <div className="glass rounded-xl p-4 text-center">
              <p className="font-grotesk text-sm font-medium" style={{
                background: 'linear-gradient(135deg, #818CF8, #38BDF8)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}>
                Curiosity + Code + Creativity = Impact
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="section-divider mt-20 container-xl" />
    </section>
  )
}
