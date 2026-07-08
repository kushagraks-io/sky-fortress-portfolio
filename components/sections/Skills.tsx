'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { SKILLS } from '@/lib/constants'

export default function SkillsSection() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section
      id="skills"
      className="section-wrapper relative overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #060B14 0%, #081220 50%, #060B14 100%)' }}
    >
      {/* CSS style definition */}
      <style jsx>{`
        @keyframes skillFloat {
          0%, 100% { transform: translateY(0) rotate(0deg); opacity: 0.05; }
          50% { transform: translateY(-12px) rotate(8deg); opacity: 0.15; }
        }
      `}</style>

      {/* Ambient guild atmosphere */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-80 h-80 blur-[120px] opacity-10 rounded-full"
          style={{ background: 'radial-gradient(circle, #10B981, transparent)' }} />
        <div className="absolute right-0 top-1/3 w-64 h-64 blur-[100px] opacity-10 rounded-full"
          style={{ background: 'radial-gradient(circle, #38BDF8, transparent)' }} />

        {/* Floating tool emojis utilizing pure CSS */}
        {['⚒️', '🔧', '⚙️', '🪄', '🔮', '✨', '🛠️', '💡'].map((emoji, i) => (
          <div
            key={i}
            className="absolute text-xl pointer-events-none"
            style={{
              left: `${5 + i * 13}%`,
              top: `${8 + (i % 4) * 22}%`,
              animation: `skillFloat ${4 + i * 0.5}s ease-in-out infinite`,
              animationDelay: `${i * 0.4}s`,
              willChange: 'transform, opacity',
            }}
          >
            {emoji}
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
          <div className="section-badge">
            <span>⚒️</span> Artisan Guild
          </div>
          <h2 className="section-title text-gradient-emerald mt-3">
            My Tech & Design Arsenal
          </h2>
          <p className="section-subtitle mx-auto mt-4">
            Tools, languages, and disciplines mastered inside the guild&apos;s workshops.
          </p>
        </motion.div>

        {/* Skills grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SKILLS.map((category, catIdx) => (
            <div
              key={catIdx}
              className="glass glass-hover rounded-2xl p-6 relative overflow-hidden group transition-all duration-300 hover:-translate-y-1"
            >
              {/* Card accent bar */}
              <div
                className="absolute top-0 left-0 right-0 h-0.5 rounded-t-2xl transition-all duration-300"
                style={{ background: `linear-gradient(90deg, transparent, ${category.color}, transparent)` }}
              />

              {/* Glow on hover */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-2xl"
                style={{ background: `radial-gradient(ellipse at top, ${category.color}08, transparent 70%)` }}
              />

              {/* Category header */}
              <div className="flex items-center gap-3 mb-5">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center text-xl"
                  style={{ background: `${category.color}18`, border: `1px solid ${category.color}25` }}
                >
                  {category.icon}
                </div>
                <h3 className="font-grotesk font-semibold text-white text-sm">{category.category}</h3>
              </div>

              {/* Skill pills using optimized CSS transitions */}
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, skillIdx) => (
                  <div
                    key={skillIdx}
                    className="px-3 py-1.5 rounded-lg text-sm font-inter font-medium cursor-default transition-all duration-200 hover:scale-105 active:scale-95 hover:shadow-lg"
                    style={{
                      background: `${category.color}10`,
                      border: `1px solid ${category.color}20`,
                      color: category.color,
                    }}
                  >
                    {skill}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-12">
          <p className="text-white/40 font-inter text-sm mb-4">
            Always learning • Always building
          </p>
          <div className="flex items-center justify-center gap-2 text-white/30">
            {['Python', 'React', 'AI/ML', 'Node.js', 'Next.js', 'GSAP', 'Three.js'].map((s, i) => (
              <span key={i} className="text-xs font-inter">
                {s}{i < 6 && <span className="ml-2 opacity-30">•</span>}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="section-divider mt-20 container-xl" />
    </section>
  )
}
