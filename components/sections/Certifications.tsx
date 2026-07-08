'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { CERTIFICATIONS } from '@/lib/constants'

export default function CertificationsSection() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section
      id="certifications"
      className="section-wrapper relative overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #060B14 0%, #0D0A08 50%, #060B14 100%)' }}
    >
      <style jsx>{`
        @keyframes certBeamPulse {
          0%, 100% { opacity: 0.2; }
          50% { opacity: 0.7; }
        }
        @keyframes iconBounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-5px); }
        }
        @keyframes plusRotate {
          0%, 100% { transform: rotate(0deg); }
          50% { transform: rotate(10deg); }
        }
      `}</style>

      {/* Hall of Honors atmosphere */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Gold light beams from top utilizing CSS */}
        {[20, 50, 80].map((x, i) => (
          <div
            key={i}
            className="absolute top-0"
            style={{
              left: `${x}%`,
              width: '2px',
              height: '40%',
              background: `linear-gradient(180deg, rgba(245,158,11,0.4), transparent)`,
              transform: `rotate(${i === 1 ? 0 : i === 0 ? -15 : 15}deg)`,
              transformOrigin: 'top center',
              animation: `certBeamPulse ${3 + i}s ease-in-out infinite`,
              animationDelay: `${i * 0.8}s`,
              willChange: 'opacity',
            }}
          />
        ))}

        <div className="absolute bottom-0 left-0 right-0 h-48 blur-[80px] opacity-10"
          style={{ background: 'linear-gradient(0deg, rgba(245,158,11,0.4), transparent)' }} />
      </div>

      <div className="container-xl relative z-10" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <div className="section-badge" style={{ color: '#F59E0B', background: 'rgba(245,158,11,0.1)', borderColor: 'rgba(245,158,11,0.25)' }}>
            <span>🏆</span> Hall of Honors
          </div>
          <h2 className="section-title text-gradient-gold mt-3">
            Certificates & Credentials
          </h2>
          <p className="section-subtitle mx-auto mt-4">
            Stone monuments in the Hall of Honors — each credential earned, not given.
          </p>
        </motion.div>

        {/* Certs grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {CERTIFICATIONS.map((cert, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 25 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass glass-hover rounded-2xl p-6 text-center relative overflow-hidden group transition-all duration-300 hover:-translate-y-1.5"
            >
              {/* Gold beam */}
              <div
                className="absolute top-0 left-1/2 -translate-x-1/2 w-px"
                style={{
                  height: '50%',
                  background: 'linear-gradient(180deg, rgba(245,158,11,0.6), transparent)',
                  animation: `certBeamPulse ${2.5 + i * 0.5}s ease-in-out infinite`,
                  animationDelay: `${i * 0.4}s`,
                  willChange: 'opacity',
                }}
              />

              <div
                className="text-5xl mb-4 pointer-events-none"
                style={{
                  display: 'inline-block',
                  animation: `iconBounce ${2.5 + i * 0.3}s ease-in-out infinite`,
                  willChange: 'transform',
                }}
              >
                {cert.icon}
              </div>

              <h3 className="font-grotesk font-bold text-white text-base mb-1 leading-tight">{cert.title}</h3>
              <p className="text-white/50 font-inter text-sm mb-2">{cert.issuer}</p>
              <p className="text-xs font-grotesk" style={{ color: '#F59E0B' }}>{cert.date}</p>

              <div className="mt-4">
                <span className={`text-xs px-2.5 py-1 rounded-full font-grotesk font-semibold ${
                  cert.status === 'earned' ? 'bg-emerald-400/15 text-emerald-400 border border-emerald-400/20' :
                  cert.status === 'in-progress' ? 'bg-sky-400/15 text-sky-400 border border-sky-400/20' :
                  'bg-white/5 text-white/30 border border-white/10'
                }`}>
                  {cert.status === 'earned' ? '✓ Earned' : cert.status === 'in-progress' ? '⟳ In Progress' : '+ Add Yours'}
                </span>
              </div>
            </motion.div>
          ))}

          {/* Add more placeholder */}
          <div
            className="glass rounded-2xl p-6 text-center relative overflow-hidden border-2 border-dashed border-white/10 hover:border-white/20 transition-all duration-300 hover:-translate-y-1.5"
          >
            <div
              className="text-4xl mb-3 pointer-events-none"
              style={{
                display: 'inline-block',
                animation: 'plusRotate 4s ease-in-out infinite',
              }}
            >
              ➕
            </div>
            <p className="font-grotesk font-semibold text-white/40 text-sm">Next Achievement</p>
            <p className="font-inter text-xs text-white/25 mt-1">Learning in progress...</p>
          </div>
        </div>
      </div>

      <div className="section-divider mt-20 container-xl" />
    </section>
  )
}
