'use client'

import { useRef, useState } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { PERSONAL } from '@/lib/constants'

export default function ContactSection() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [submitted, setSubmitted] = useState(false)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [sending, setSending] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSending(true)
    // Simulate submission
    await new Promise(r => setTimeout(r, 1200))
    setSending(false)
    setSubmitted(true)
  }

  const LINKS = [
    { icon: '📧', label: 'Email', value: PERSONAL.email, href: `mailto:${PERSONAL.email}`, color: '#38BDF8' },
    { icon: '💼', label: 'LinkedIn', value: 'kushagrashukla10', href: PERSONAL.linkedin, color: '#0EA5E9' },
    { icon: '🐙', label: 'GitHub', value: `@${PERSONAL.github}`, href: `https://github.com/${PERSONAL.github}`, color: '#F59E0B' },
    { icon: '🌐', label: 'Portfolio', value: 'Live Site', href: PERSONAL.portfolio, color: '#10B981' },
  ]

  return (
    <section
      id="contact"
      className="section-wrapper relative overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #060B14 0%, #040C18 60%, #020408 100%)' }}
    >
      <style jsx>{`
        @keyframes lanternPulse {
          0%, 100% { opacity: 0.08; transform: scale(1); }
          50% { opacity: 0.22; transform: scale(1.2); }
        }
        @keyframes birdFly {
          0% { left: -10%; }
          100% { left: 110%; }
        }
        @keyframes boatSail {
          0% { left: -20%; transform: translateY(0); }
          50% { transform: translateY(-4px); }
          100% { left: 120%; transform: translateY(0); }
        }
        @keyframes successBird {
          0%, 100% { transform: translateY(0) rotate(0); }
          50% { transform: translateY(-10px) rotate(8deg); }
        }
      `}</style>

      {/* Harbor atmosphere */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Water shimmer */}
        <div className="absolute bottom-0 left-0 right-0 h-48 opacity-10"
          style={{ background: 'linear-gradient(0deg, rgba(56,189,248,0.3), transparent)' }} />

        {/* Lantern glows utilizing CSS */}
        {[15, 40, 65, 88].map((x, i) => (
          <div
            key={i}
            className="absolute bottom-1/3 blur-2xl rounded-full"
            style={{
              left: `${x}%`,
              width: '60px',
              height: '60px',
              background: i % 2 === 0 ? '#F59E0B' : '#38BDF8',
              animation: `lanternPulse ${2.5 + i * 0.5}s ease-in-out infinite`,
              animationDelay: `${i * 0.4}s`,
              willChange: 'transform, opacity',
            }}
          />
        ))}

        {/* Carrier birds utilizing CSS */}
        {[...Array(3)].map((_, i) => (
          <div
            key={i}
            className="absolute text-sm opacity-20"
            style={{
              top: `${25 + i * 12}%`,
              left: '-20px',
              animation: `birdFly ${14 + i * 4}s linear infinite`,
              animationDelay: `${i * 3}s`,
            }}
          >
            🕊️
          </div>
        ))}

        {/* Animated boat utilizing CSS */}
        <div
          className="absolute bottom-16 text-4xl opacity-15"
          style={{
            left: '-50px',
            animation: 'boatSail 28s linear infinite',
            willChange: 'left, transform',
          }}
        >
          ⛵
        </div>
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
            <span>🚢</span> Messenger&apos;s Harbor
          </div>
          <h2 className="section-title text-gradient-sky mt-3">
            Let&apos;s Make Something Incredible
          </h2>
          <p className="section-subtitle mx-auto mt-4">
            Send a message from the harbor — carrier birds deliver with precision.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10 max-w-4xl mx-auto">
          {/* Contact form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <div className="glass rounded-2xl p-8 relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-0.5"
                style={{ background: 'linear-gradient(90deg, #38BDF8, #10B981, transparent)' }} />

              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-8"
                  >
                    <div
                      className="text-6xl mb-4 pointer-events-none"
                      style={{
                        display: 'inline-block',
                        animation: 'successBird 2.5s ease-in-out infinite',
                      }}
                    >
                      🕊️
                    </div>
                    <h3 className="font-grotesk font-bold text-xl text-white mb-2">Message Delivered!</h3>
                    <p className="text-white/50 font-inter text-sm">The carrier bird is on its way. I&apos;ll respond within 24 hours.</p>
                    <button onClick={() => setSubmitted(false)} className="btn-secondary mt-6 text-sm">
                      Send Another
                    </button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                      <label className="text-white/60 font-inter text-sm mb-1.5 block">Your Name</label>
                      <input
                        type="text"
                        value={name}
                        onChange={e => setName(e.target.value)}
                        required
                        placeholder="e.g. Jane Doe"
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/25 outline-none focus:border-sky-blue/40 font-inter text-sm transition-colors"
                      />
                    </div>
                    <div>
                      <label className="text-white/60 font-inter text-sm mb-1.5 block">Email Address</label>
                      <input
                        type="email"
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                        required
                        placeholder="e.g. jane@example.com"
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/25 outline-none focus:border-sky-blue/40 font-inter text-sm transition-colors"
                      />
                    </div>
                    <div>
                      <label className="text-white/60 font-inter text-sm mb-1.5 block">Message</label>
                      <textarea
                        value={message}
                        onChange={e => setMessage(e.target.value)}
                        required
                        rows={4}
                        placeholder="Tell me about your project, collaboration idea, or just say hi..."
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/25 outline-none focus:border-sky-blue/40 font-inter text-sm transition-colors resize-none"
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={sending}
                      className="btn-primary w-full justify-center transition-all duration-200 hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50"
                    >
                      {sending ? 'Sending...' : '✉️ Send Message'}
                    </button>
                  </form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>

          {/* Contact links */}
          <div className="flex flex-col gap-4">
            <p className="font-grotesk font-semibold text-white/70 text-sm uppercase tracking-wider mb-2">
              Direct Channels
            </p>

            {LINKS.map((link, i) => (
              <motion.a
                key={i}
                href={link.href}
                target={link.href.startsWith('http') ? '_blank' : undefined}
                rel="noopener noreferrer"
                className="glass glass-hover rounded-xl p-4 flex items-center gap-4 transition-all duration-300 hover:translate-x-1"
                initial={{ opacity: 0, y: 15 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.15 + i * 0.08 }}
              >
                <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl flex-shrink-0"
                  style={{ background: `${link.color}15`, border: `1px solid ${link.color}25` }}>
                  {link.icon}
                </div>
                <div>
                  <p className="font-grotesk font-semibold text-white text-sm">{link.label}</p>
                  <p className="font-inter text-xs" style={{ color: link.color }}>{link.value}</p>
                </div>
                <span className="ml-auto text-white/30">→</span>
              </motion.a>
            ))}

            <div className="glass rounded-xl p-4 mt-2">
              <p className="text-white/40 font-inter text-sm text-center">
                Open to freelance projects, collaborations, and community initiatives 🌟
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
