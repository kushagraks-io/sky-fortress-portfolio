'use client'

import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { NAV_ITEMS } from '@/lib/constants'

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('hero')
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80)

      const sections = NAV_ITEMS.map(item => item.id)
      for (const id of sections.reverse()) {
        const el = document.getElementById(id)
        if (el) {
          const top = el.getBoundingClientRect().top
          if (top <= 200) {
            setActiveSection(id)
            break
          }
        }
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollTo = useCallback((id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    setIsOpen(false)
  }, [])

  return (
    <>
      {/* Main Nav Bar */}
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.5, ease: 'easeOut' }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? 'py-3' : 'py-5'
        }`}
      >
        <div
          className={`container-xl flex items-center justify-between transition-all duration-500 ${
            scrolled ? 'glass rounded-2xl px-4 py-2 mx-4' : ''
          }`}
        >
          {/* Logo */}
          <motion.button
            onClick={() => scrollTo('hero')}
            className="flex items-center gap-2 group"
            whileHover={{ scale: 1.02 }}
          >
            <span className="text-2xl">🏰</span>
            <span
              className="font-grotesk font-bold text-lg"
              style={{
                background: 'linear-gradient(135deg, #38BDF8, #F59E0B)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              Sky Fortress
            </span>
          </motion.button>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1">
            {NAV_ITEMS.slice(0, 7).map((item) => (
              <motion.button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className={`px-3 py-1.5 rounded-lg text-sm font-inter font-medium transition-all duration-200 ${
                  activeSection === item.id
                    ? 'text-sky-blue bg-sky-blue/10 border border-sky-blue/20'
                    : 'text-white/60 hover:text-white hover:bg-white/5'
                }`}
                style={activeSection === item.id ? { color: '#38BDF8' } : {}}
                whileHover={{ y: -1 }}
              >
                {item.label.split(' ')[0]}
              </motion.button>
            ))}
          </div>

          {/* CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <motion.button
              onClick={() => scrollTo('contact')}
              className="btn-primary text-sm py-2 px-5"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
            >
              ✉️ Hire Me
            </motion.button>
          </div>

          {/* Mobile menu toggle */}
          <motion.button
            className="lg:hidden flex flex-col gap-1.5 p-2"
            onClick={() => setIsOpen(!isOpen)}
            whileTap={{ scale: 0.9 }}
          >
            {[0, 1, 2].map((i) => (
              <motion.span
                key={i}
                className="block w-6 h-0.5 bg-white rounded-full origin-center"
                animate={isOpen ? {
                  rotate: i === 0 ? 45 : i === 2 ? -45 : 0,
                  y: i === 0 ? 8 : i === 2 ? -8 : 0,
                  opacity: i === 1 ? 0 : 1,
                } : { rotate: 0, y: 0, opacity: 1 }}
                transition={{ duration: 0.2 }}
              />
            ))}
          </motion.button>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed top-0 left-0 right-0 bottom-0 z-40 flex flex-col pt-24 px-6"
            style={{
              background: 'rgba(6,11,20,0.97)',
              backdropFilter: 'blur(20px)',
            }}
          >
            <div className="flex flex-col gap-2">
              {NAV_ITEMS.map((item, i) => (
                <motion.button
                  key={item.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  onClick={() => scrollTo(item.id)}
                  className={`flex items-center gap-3 p-4 rounded-xl text-left transition-all ${
                    activeSection === item.id
                      ? 'bg-sky-blue/10 border border-sky-blue/20'
                      : 'hover:bg-white/5'
                  }`}
                >
                  <span className="text-xl">{item.icon}</span>
                  <div>
                    <p className="font-grotesk font-semibold text-white">{item.label}</p>
                  </div>
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Side progress dots */}
      <div className="fixed right-6 top-1/2 -translate-y-1/2 z-50 hidden xl:flex flex-col gap-3">
        {NAV_ITEMS.map((item) => (
          <motion.button
            key={item.id}
            onClick={() => scrollTo(item.id)}
            className="group relative flex items-center justify-end gap-3"
            whileHover={{ scale: 1.2 }}
          >
            <motion.span
              className="text-xs text-white/0 group-hover:text-white/70 transition-all duration-200 font-inter whitespace-nowrap"
            >
              {item.label}
            </motion.span>
            <div
              className={`rounded-full transition-all duration-300 ${
                activeSection === item.id
                  ? 'w-3 h-3 bg-sky-blue shadow-[0_0_8px_rgba(56,189,248,0.8)]'
                  : 'w-2 h-2 bg-white/20 group-hover:bg-white/50'
              }`}
              style={activeSection === item.id ? { backgroundColor: '#38BDF8' } : {}}
            />
          </motion.button>
        ))}
      </div>
    </>
  )
}
