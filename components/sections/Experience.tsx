'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { EXPERIENCE } from '@/lib/constants'

export default function ExperienceSection() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  // Define static spark array to avoid re-generating random values on render
  const sparks = Array.from({ length: 10 }, (_, i) => ({
    id: i,
    width: 2 + (i % 3),
    height: 2 + (i % 3),
    left: `${25 + (i * 7.5)}%`,
    bottom: `${10 + (i * 2.5)}%`,
    dur: `${1.2 + (i % 3) * 0.4}s`,
    delay: `${i * 0.3}s`,
  }))

  return (
    <section
      id="experience"
      className="section-wrapper relative overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #060B14 0%, #0D1A0A 50%, #060B14 100%)' }}
    >
      <style jsx>{`
        @keyframes sparkUp {
          0% { transform: translateY(0) scale(1); opacity: 0; }
          30% { opacity: 1; }
          100% { transform: translateY(-70px) scale(0.3); opacity: 0; }
        }
        @keyframes forgeIconFloat {
          0%, 100% { transform: translateY(0); opacity: 0.04; }
          50% { transform: translateY(-8px); opacity: 0.12; }
        }
        @keyframes glowPulse {
          0%, 100% { transform: scale(1); opacity: 0.8; }
          50% { transform: scale(1.08); opacity: 1; }
        }
      `}</style>

      {/* Blacksmith atmosphere */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Fire glow at bottom */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-64 blur-[100px] opacity-10"
          style={{ background: 'radial-gradient(ellipse, #F59E0B, transparent)' }} />

        {/* Forge sparks utilizing GPU CSS */}
        {sparks.map((spark) => (
          <div
            key={spark.id}
            className="absolute rounded-full"
            style={{
              width: `${spark.width}px`,
              height: `${spark.height}px`,
              background: spark.id % 2 === 0 ? '#F59E0B' : '#FB923C',
              left: spark.left,
              bottom: spark.bottom,
              animation: `sparkUp ${spark.dur} ease-out infinite`,
              animationDelay: spark.delay,
              willChange: 'transform, opacity',
            }}
          />
        ))}

        {/* Floating forge icons utilizing CSS */}
        {['🔨', '⚒️', '🔥', '⚡', '🛡️', '⚔️'].map((e, i) => (
          <div
            key={i}
            className="absolute text-xl pointer-events-none"
            style={{
              left: `${5 + i * 17}%`,
              top: `${10 + (i % 3) * 28}%`,
              animation: `forgeIconFloat ${3 + i}s ease-in-out infinite`,
              animationDelay: `${i * 0.6}s`,
              willChange: 'transform, opacity',
            }}
          >
            {e}
          </div>
        ))}
      </div>

      <div className="container-xl relative z-10" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <div className="section-badge" style={{ color: '#F59E0B', background: 'rgba(245,158,11,0.1)', borderColor: 'rgba(245,158,11,0.2)' }}>
            <span>🔥</span> Blacksmith Quarter
          </div>
          <h2 className="section-title text-gradient-gold mt-3">
            Forged Experience
          </h2>
          <p className="section-subtitle mx-auto mt-4">
            Each role, a plaque forged from the fires of the workshop — real work, real growth.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative max-w-3xl mx-auto">
          {/* Center line */}
          <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px"
            style={{ background: 'linear-gradient(180deg, transparent, rgba(245,158,11,0.3), rgba(56,189,248,0.3), transparent)' }} />

          {EXPERIENCE.map((exp, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20, x: i % 2 === 0 ? -15 : 15 }}
              animate={isInView ? { opacity: 1, y: 0, x: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 + i * 0.1 }}
              className={`relative flex items-center mb-12 ${i % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}
            >
              {/* Content card */}
              <div className={`w-5/12 ${i % 2 === 0 ? 'pr-8 text-right' : 'pl-8 text-left'}`}>
                <div
                  className="glass glass-hover rounded-2xl p-6 relative overflow-hidden transition-all duration-300 hover:scale-[1.02]"
                >
                  {/* Top accent */}
                  <div className="absolute top-0 left-0 right-0 h-0.5 rounded-t-2xl"
                    style={{ background: 'linear-gradient(90deg, #F59E0B, #38BDF8)' }} />

                  <div className={`flex items-center gap-3 mb-3 ${i % 2 === 0 ? 'flex-row-reverse' : ''}`}>
                    <span className="text-2xl">{exp.icon}</span>
                    <div className={i % 2 === 0 ? 'text-right' : ''}>
                      <h3 className="font-grotesk font-bold text-white text-base leading-tight">{exp.title}</h3>
                      <p className="text-white/60 font-inter text-sm">{exp.company}</p>
                    </div>
                  </div>

                  <p className="text-white/60 font-inter text-sm leading-relaxed mb-3">{exp.description}</p>

                  <div className={`flex flex-wrap gap-1.5 ${i % 2 === 0 ? 'justify-end' : ''}`}>
                    {exp.tags.map((tag) => (
                      <span key={tag} className="tag tag-gold text-xs">{tag}</span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Center node with CSS glow transition */}
              <div className="w-2/12 flex justify-center relative z-10">
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center text-lg glass"
                  style={{
                    border: '2px solid rgba(245,158,11,0.5)',
                    boxShadow: '0 0 15px rgba(245,158,11,0.2)',
                    animation: 'glowPulse 2s ease-in-out infinite',
                    animationDelay: `${i * 0.5}s`,
                  }}
                >
                  {exp.icon}
                </div>
              </div>

              {/* Date */}
              <div className={`w-5/12 ${i % 2 === 0 ? 'pl-8' : 'pr-8 text-right'}`}>
                <span className="font-grotesk font-bold text-sm" style={{ color: '#F59E0B' }}>{exp.period}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="section-divider mt-20 container-xl" />
    </section>
  )
}
