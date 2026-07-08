'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { PERSONAL } from '@/lib/constants'

const INTERESTS = [
  { icon: '🤖', label: 'Artificial Intelligence', color: '#38BDF8' },
  { icon: '☁️', label: 'Cloud Computing', color: '#67E8F9' },
  { icon: '🔒', label: 'Cybersecurity', color: '#F59E0B' },
  { icon: '⚙️', label: 'Software Engineering', color: '#10B981' },
  { icon: '🌐', label: 'Full-Stack Development', color: '#84CC16' },
  { icon: '🤝', label: 'Human-Centered Tech', color: '#FBBF24' },
  { icon: '🔓', label: 'Open Source', color: '#2DD4BF' },
]

const STATS = [
  { value: '3+', label: 'Projects in Progress', icon: '🚀' },
  { value: '2', label: 'Freelance Domains', icon: '💼' },
  { value: '1st', label: 'Cohort Leader', icon: '👑' },
  { value: '∞', label: 'Curiosity', icon: '✨' },
]

export default function AboutSection() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section
      id="about"
      className="section-wrapper relative overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, #060B14 0%, #0A1628 50%, #060B14 100%)',
      }}
    >
      {/* CSS keyframe animations */}
      <style jsx>{`
        @keyframes floatBook {
          0%, 100% { transform: translateY(0) rotate(0deg); opacity: 0.05; }
          50% { transform: translateY(-15px) rotate(5deg); opacity: 0.15; }
        }
      `}</style>

      {/* Ambient glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute left-1/4 top-1/2 -translate-y-1/2 w-96 h-96 rounded-full blur-[100px] opacity-[0.06]"
          style={{ background: 'radial-gradient(circle, #F59E0B, transparent)' }} />
        <div className="absolute right-1/4 top-1/3 w-72 h-72 rounded-full blur-[80px] opacity-[0.05]"
          style={{ background: 'radial-gradient(circle, #38BDF8, transparent)' }} />
      </div>

      {/* Floating book particles utilizing pure CSS */}
      {['📖', '📚', '✏️', '🔮', '📜', '🕯️'].map((emoji, i) => (
        <div
          key={i}
          className="absolute text-2xl pointer-events-none"
          style={{
            left: `${10 + i * 15}%`,
            top: `${10 + (i % 3) * 25}%`,
            animation: `floatBook ${5 + i}s ease-in-out infinite`,
            animationDelay: `${i * 0.5}s`,
            willChange: 'transform, opacity',
          }}
        >
          {emoji}
        </div>
      ))}

      <div className="container-xl relative z-10" ref={ref}>
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <div className="section-badge mb-4">
            <span>📚</span> Hall of Knowledge
          </div>
          <h2 className="section-title text-gradient-gold">
            Who is {PERSONAL.name.split(' ')[0]}?
          </h2>
          <p className="section-subtitle mx-auto mt-4">
            A creative technologist building at the intersection of code, AI, and design.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10 items-start">
          {/* Left — Bio card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <div className="glass glass-hover rounded-2xl p-8 relative overflow-hidden">
              {/* Card accent */}
              <div className="absolute top-0 left-0 right-0 h-1 rounded-t-2xl"
                style={{ background: 'linear-gradient(90deg, #F59E0B, #38BDF8, #10B981)' }} />

              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl"
                  style={{ background: 'linear-gradient(135deg, rgba(245,158,11,0.15), rgba(56,189,248,0.08))', border: '1px solid rgba(245,158,11,0.15)' }}>
                  🧙
                </div>
                <div>
                  <h3 className="font-grotesk font-bold text-xl text-white">{PERSONAL.name}</h3>
                  <p className="text-white/50 font-inter text-sm">{PERSONAL.title}</p>
                  <div className="flex items-center gap-1.5 mt-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="text-emerald-400 text-xs font-inter">Available for work</span>
                  </div>
                </div>
              </div>

              <p className="text-white/70 font-inter leading-relaxed mb-6">
                {PERSONAL.bio}
              </p>

              <div className="p-4 rounded-xl mb-6"
                style={{ background: 'rgba(56,189,248,0.04)', border: '1px solid rgba(56,189,248,0.1)' }}>
                <p className="text-sm font-inter text-white/60 italic leading-relaxed">
                  <span style={{ color: '#38BDF8' }}>Mission: </span>
                  {PERSONAL.mission}
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {['AI Enthusiast', 'Student Leader', 'Full-Stack Learner', 'Creative Builder', 'Community Builder'].map((tag) => (
                  <span key={tag} className="tag">{tag}</span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right — Stats + Interests */}
          <div className="flex flex-col gap-6">
            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="grid grid-cols-2 gap-4"
            >
              {STATS.map((stat, i) => (
                <div
                  key={i}
                  className="glass glass-hover rounded-xl p-5 text-center transition-all duration-300 hover:-translate-y-1"
                >
                  <div className="text-2xl mb-2">{stat.icon}</div>
                  <div className="font-grotesk font-bold text-3xl text-gradient-sky mb-1">{stat.value}</div>
                  <div className="text-white/50 text-xs font-inter">{stat.label}</div>
                </div>
              ))}
            </motion.div>

            {/* Interests */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="glass rounded-2xl p-6"
            >
              <h4 className="font-grotesk font-semibold text-white/80 mb-4 text-sm uppercase tracking-wider">Areas of Passion</h4>
              <div className="flex flex-wrap gap-2">
                {INTERESTS.map((item, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-2 px-3 py-1.5 rounded-xl text-sm font-inter transition-all cursor-default hover:scale-105 hover:bg-opacity-20"
                    style={{
                      background: `${item.color}12`,
                      border: `1px solid ${item.color}25`,
                      color: item.color,
                    }}
                  >
                    <span>{item.icon}</span>
                    {item.label}
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Location + Study */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.25 }}
              className="glass rounded-xl p-5 flex items-center gap-4"
            >
              <span className="text-3xl">🎓</span>
              <div>
                <p className="font-grotesk font-semibold text-white">upGrad School of Technology</p>
                <p className="text-white/50 font-inter text-sm">B.Tech Engineering • Batch of 2025</p>
              </div>
              <div className="ml-auto">
                <span className="tag tag-gold">1st Year</span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Section divider */}
      <div className="section-divider mt-20 container-xl" />
    </section>
  )
}
