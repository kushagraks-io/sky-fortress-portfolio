'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { PERSONAL } from '@/lib/constants'
import Image from 'next/image'

export default function GitHubSection() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const gh = PERSONAL.github

  return (
    <section
      id="github"
      className="section-wrapper relative overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #060B14 0%, #06080F 50%, #060B14 100%)' }}
    >
      {/* Sky Beacon atmosphere */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 rounded-full blur-[120px] opacity-10"
          style={{ background: 'radial-gradient(circle, #FBBF24, transparent)' }}
          animate={{ scale: [1, 1.3, 1] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>

      <div className="container-xl relative z-10" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <div className="section-badge" style={{ color: '#FBBF24', background: 'rgba(251,191,36,0.1)', borderColor: 'rgba(251,191,36,0.25)' }}>
            <span>✨</span> Sky Beacon
          </div>
          <h2 className="section-title text-gradient-gold mt-3">
            GitHub Activity
          </h2>
          <p className="section-subtitle mx-auto mt-4">
            The beacon that broadcasts live signals of code — repositories, commits, and contributions.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Profile card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="glass glass-hover rounded-2xl p-6 text-center"
          >
            <div className="w-20 h-20 rounded-2xl overflow-hidden mx-auto mb-4 border-2"
              style={{ borderColor: 'rgba(251,191,36,0.3)' }}>
              <Image
                src={`https://avatars.githubusercontent.com/${gh}`}
                alt="GitHub avatar"
                width={80}
                height={80}
                className="w-full h-full object-cover"
                unoptimized
              />
            </div>
            <h3 className="font-grotesk font-bold text-white text-lg">@{gh}</h3>
            <p className="text-white/50 font-inter text-sm mt-1 mb-4">GitHub Profile</p>
            <a
              href={`https://github.com/${gh}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary text-sm w-full justify-center"
            >
              View Profile →
            </a>
          </motion.div>

          {/* Contribution graph */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="lg:col-span-2 glass rounded-2xl p-6 overflow-hidden"
          >
            <h4 className="font-grotesk font-semibold text-white/70 text-sm mb-4">Contribution Graph</h4>
            <div className="rounded-xl overflow-hidden bg-black/20">
              <Image
                src={`https://ghchart.rshah.org/${gh}`}
                alt="GitHub contribution chart"
                width={600}
                height={100}
                className="w-full"
                unoptimized
              />
            </div>

            <div className="mt-4 flex gap-4 flex-wrap">
              {[
                { label: 'Repositories', icon: '📁' },
                { label: 'Stars', icon: '⭐' },
                { label: 'Commits', icon: '🔄' },
                { label: 'PRs', icon: '🔀' },
              ].map((stat) => (
                <div key={stat.label} className="flex items-center gap-2 glass rounded-lg px-3 py-2">
                  <span>{stat.icon}</span>
                  <span className="text-white/60 font-inter text-xs">{stat.label}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Stats grid */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="lg:col-span-3 glass rounded-2xl p-4 overflow-hidden"
          >
            <Image
              src={`https://github-readme-stats.vercel.app/api?username=${gh}&show_icons=true&theme=transparent&title_color=38BDF8&text_color=ffffff&icon_color=F59E0B&border_color=ffffff20&hide_border=false&bg_color=00000020`}
              alt="GitHub stats"
              width={800}
              height={180}
              className="w-full max-w-2xl mx-auto block"
              unoptimized
            />
          </motion.div>
        </div>
      </div>

      <div className="section-divider mt-20 container-xl" />
    </section>
  )
}
