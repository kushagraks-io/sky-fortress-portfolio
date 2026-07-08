'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { ACHIEVEMENTS } from '@/lib/constants'

export default function AchievementsSection() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  // Static confetti to avoid math inside loops
  const confetti = Array.from({ length: 12 }, (_, i) => ({
    id: i,
    color: ['#38BDF8', '#F59E0B', '#10B981', '#FBBF24', '#84CC16'][i % 5],
    left: `${(i * 11 + 5) % 100}%`,
    top: `${(i * 13 + 17) % 100}%`,
    dur: `${3 + (i % 3) * 1.5}s`,
    delay: `${i * 0.4}s`,
  }))

  return (
    <section
      id="achievements"
      className="section-wrapper relative overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #060B14 0%, #0A100A 50%, #060B14 100%)' }}
    >
      <style jsx>{`
        @keyframes confettiFloat {
          0% { transform: translateY(0) rotate(0deg); opacity: 0; }
          30% { opacity: 0.7; }
          100% { transform: translateY(-50px) rotate(180deg); opacity: 0; }
        }
        @keyframes trophyFloat {
          0%, 100% { transform: translateY(0) rotate(-2deg); }
          50% { transform: translateY(-4px) rotate(2deg); }
        }
        @keyframes tagBounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-3px); }
        }
      `}</style>

      {/* Victory Plaza atmosphere */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Celebration confetti-like particles using pure CSS */}
        {confetti.map((c) => (
          <div
            key={c.id}
            className="absolute w-1.5 h-1.5 rounded-sm"
            style={{
              background: c.color,
              left: c.left,
              top: c.top,
              animation: `confettiFloat ${c.dur} ease-in-out infinite`,
              animationDelay: c.delay,
              willChange: 'transform, opacity',
            }}
          />
        ))}

        {/* Plaza fountain glow */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-64 h-64 blur-[80px] opacity-10"
          style={{ background: 'radial-gradient(circle, #38BDF8, transparent)' }} />
      </div>

      <div className="container-xl relative z-10" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <div className="section-badge" style={{ color: '#10B981', background: 'rgba(16,185,129,0.1)', borderColor: 'rgba(16,185,129,0.25)' }}>
            <span>⚔️</span> Victory Plaza
          </div>
          <h2 className="section-title text-gradient-emerald mt-3">
            Milestones & Victories
          </h2>
          <p className="section-subtitle mx-auto mt-4">
            Statues standing proud in the plaza — moments of real achievement.
          </p>
        </motion.div>

        {/* Achievement cards */}
        <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
          {ACHIEVEMENTS.map((achievement, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 25 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass glass-hover rounded-2xl p-6 relative overflow-hidden group transition-all duration-300 hover:-translate-y-1"
            >
              {/* Accent line */}
              <div className="absolute top-0 left-0 right-0 h-0.5"
                style={{ background: 'linear-gradient(90deg, #10B981, #38BDF8, transparent)' }} />

              <div className="flex items-start gap-4">
                <div
                  className="text-4xl flex-shrink-0 pointer-events-none"
                  style={{
                    display: 'inline-block',
                    animation: `trophyFloat ${3.5 + i * 0.5}s ease-in-out infinite`,
                    willChange: 'transform',
                  }}
                >
                  {achievement.icon}
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="font-grotesk font-bold text-white">{achievement.title}</h3>
                    <span className="text-xs font-grotesk font-bold px-2 py-0.5 rounded-full"
                      style={{ background: 'rgba(16,185,129,0.15)', color: '#10B981', border: '1px solid rgba(16,185,129,0.2)' }}>
                      {achievement.year}
                    </span>
                  </div>
                  <p className="text-white/60 font-inter text-sm leading-relaxed">{achievement.desc}</p>
                </div>
              </div>

              {/* Hover celebrate effect using optimized CSS */}
              <div
                className="absolute inset-0 pointer-events-none rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ background: 'radial-gradient(ellipse at center, rgba(16,185,129,0.04), transparent)' }}
              />
            </motion.div>
          ))}
        </div>

        {/* Banner row */}
        <div className="flex justify-center gap-6 mt-10 flex-wrap">
          {['🏆 Leader', '🚀 Builder', '🤖 AI Dev', '🎨 Designer', '📖 Learner'].map((label, i) => (
            <div
              key={label}
              className="glass rounded-full px-4 py-2 text-sm font-grotesk font-semibold text-white/70 transition-all duration-300 hover:scale-105 hover:text-[#10B981]"
              style={{
                animation: 'tagBounce 3s ease-in-out infinite',
                animationDelay: `${i * 0.4}s`,
                willChange: 'transform',
              }}
            >
              {label}
            </div>
          ))}
        </div>
      </div>

      <div className="section-divider mt-20 container-xl" />
    </section>
  )
}
