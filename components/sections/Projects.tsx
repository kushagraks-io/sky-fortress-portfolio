'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { PROJECTS } from '@/lib/constants'

export default function ProjectsSection() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section
      id="projects"
      className="section-wrapper relative overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #060B14 0%, #0A0D1E 50%, #060B14 100%)' }}
    >
      <style jsx>{`
        @keyframes labFloat {
          0%, 100% { transform: translateY(0); opacity: 0.04; }
          50% { transform: translateY(-10px); opacity: 0.12; }
        }
        @keyframes pedistalPulse {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-6px) rotate(2deg); }
        }
        @keyframes constructionPulse {
          0%, 100% { opacity: 0.7; }
          50% { opacity: 1; }
        }
      `}</style>

      {/* Lab atmosphere */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute left-1/3 top-1/2 -translate-y-1/2 w-96 h-96 rounded-full blur-[120px] opacity-[0.06]"
          style={{ background: 'radial-gradient(circle, #38BDF8, transparent)' }} />
        <div className="absolute right-1/4 top-1/4 w-72 h-72 rounded-full blur-[100px] opacity-[0.06]"
          style={{ background: 'radial-gradient(circle, #84CC16, transparent)' }} />

        {/* Blueprint grid */}
        <div className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: 'linear-gradient(#38BDF8 1px, transparent 1px), linear-gradient(90deg, #38BDF8 1px, transparent 1px)',
            backgroundSize: '40px 40px',
          }} />

        {/* Lab particles using CSS keyframes */}
        {['🔬', '⚗️', '💡', '🤖', '🛸', '🔭', '⚡'].map((e, i) => (
          <div
            key={i}
            className="absolute text-xl pointer-events-none"
            style={{
              left: `${5 + i * 14}%`,
              top: `${10 + (i % 3) * 28}%`,
              animation: `labFloat ${4 + i * 0.5}s ease-in-out infinite`,
              animationDelay: `${i * 0.5}s`,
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
          <div className="section-badge" style={{ color: '#38BDF8', background: 'rgba(56,189,248,0.1)', borderColor: 'rgba(56,189,248,0.2)' }}>
            <span>🔬</span> Innovation Laboratory
          </div>
          <h2 className="section-title text-gradient-sky mt-3">
            Featured Creations
          </h2>
          <p className="section-subtitle mx-auto mt-4">
            Projects emerging from holographic pedestals in the laboratory — real, in-progress, and live.
          </p>
        </motion.div>

        {/* Projects grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {PROJECTS.map((project, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 25 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass rounded-2xl overflow-hidden relative group transition-all duration-300 hover:-translate-y-1.5 hover:scale-[1.005]"
            >
              {/* Top bar */}
              <div className="h-1.5 rounded-t-2xl" style={{ background: `linear-gradient(90deg, ${project.color}, transparent)` }} />

              {/* Under construction banner */}
              {project.status === 'under-construction' && (
                <div className="absolute top-4 right-4 z-10">
                  <div
                    className="px-3 py-1 rounded-full text-xs font-grotesk font-bold"
                    style={{
                      background: 'rgba(245,158,11,0.15)',
                      border: '1px solid rgba(245,158,11,0.4)',
                      color: '#FBBF24',
                      animation: 'constructionPulse 2s ease-in-out infinite',
                    }}
                  >
                    🚧 Under Construction
                  </div>
                </div>
              )}

              {project.status === 'live' && (
                <div className="absolute top-4 right-4 z-10">
                  <div className="flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-grotesk font-bold"
                    style={{ background: 'rgba(16,185,129,0.15)', border: '1px solid rgba(16,185,129,0.4)', color: '#10B981' }}>
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    Live
                  </div>
                </div>
              )}

              {/* Project thumbnail / holographic display */}
              <div className="relative h-40 flex items-center justify-center overflow-hidden"
                style={{ background: `linear-gradient(135deg, ${project.color}08, ${project.color}03)` }}>

                {/* Blueprint lines (for under-construction) */}
                {project.status === 'under-construction' && (
                  <div className="absolute inset-0 opacity-5"
                    style={{
                      backgroundImage: `linear-gradient(${project.color} 1px, transparent 1px), linear-gradient(90deg, ${project.color} 1px, transparent 1px)`,
                      backgroundSize: '20px 20px',
                    }} />
                )}

                {/* Center icon — CSS animated */}
                <div
                  className="text-6xl relative z-10"
                  style={{
                    animation: 'pedistalPulse 3.5s ease-in-out infinite',
                    animationDelay: `${i * 0.4}s`,
                    willChange: 'transform',
                  }}
                >
                  {project.icon}
                </div>

                {/* Glow behind icon */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-24 h-24 rounded-full blur-2xl opacity-15"
                    style={{ background: project.color }} />
                </div>

                {/* Corner circuits decoration */}
                <div className="absolute top-2 left-2 w-8 h-8 opacity-20"
                  style={{ borderTop: `1px solid ${project.color}`, borderLeft: `1px solid ${project.color}` }} />
                <div className="absolute bottom-2 right-2 w-8 h-8 opacity-20"
                  style={{ borderBottom: `1px solid ${project.color}`, borderRight: `1px solid ${project.color}` }} />
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {project.tags.map((tag) => (
                    <span key={tag} className="px-2 py-0.5 rounded-md text-xs font-inter font-medium"
                      style={{ background: `${project.color}12`, border: `1px solid ${project.color}20`, color: project.color }}>
                      {tag}
                    </span>
                  ))}
                </div>

                <h3 className="font-grotesk font-bold text-xl text-white mb-2">{project.title}</h3>
                <p className="text-white/60 font-inter text-sm leading-relaxed mb-5">{project.description}</p>

                {project.link ? (
                  <a href={project.link}
                    className="inline-flex items-center gap-2 text-sm font-grotesk font-semibold transition-all"
                    style={{ color: project.color }}
                  >
                    View Project <span>→</span>
                  </a>
                ) : (
                  <div className="flex items-center gap-2 text-sm font-grotesk font-medium text-white/30">
                    <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ backgroundColor: '#F59E0B' }} />
                    Coming Soon
                  </div>
                )}
              </div>

              {/* Hover glow */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-2xl"
                style={{ boxShadow: `inset 0 0 60px ${project.color}08` }} />
            </motion.div>
          ))}
        </div>
      </div>

      <div className="section-divider mt-20 container-xl" />
    </section>
  )
}
