'use client'

import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { AI_RESPONSES, PERSONAL } from '@/lib/constants'

const SUGGESTIONS = [
  'Tell me about your skills',
  'What projects are you working on?',
  'How can I contact you?',
  'What experience do you have?',
]

type Message = { role: 'user' | 'ai'; text: string }

function getResponse(input: string): string {
  const q = input.toLowerCase()
  if (q.includes('skill') || q.includes('tech') || q.includes('lang') || q.includes('code'))
    return AI_RESPONSES.skills
  if (q.includes('project') || q.includes('work') || q.includes('build'))
    return AI_RESPONSES.projects
  if (q.includes('contact') || q.includes('email') || q.includes('reach') || q.includes('hire'))
    return AI_RESPONSES.contact
  if (q.includes('experience') || q.includes('job') || q.includes('career') || q.includes('student'))
    return AI_RESPONSES.experience
  if (q.includes('resume') || q.includes('cv'))
    return AI_RESPONSES.resume
  if (q.includes('about') || q.includes('who') || q.includes('introduction'))
    return AI_RESPONSES.about
  return AI_RESPONSES.default
}

export default function AIAssistant() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([
    { role: 'ai', text: AI_RESPONSES.default },
  ])
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const endRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isTyping])

  const sendMessage = (text: string) => {
    if (!text.trim()) return
    setMessages(prev => [...prev, { role: 'user', text }])
    setInput('')
    setIsTyping(true)
    setTimeout(() => {
      setIsTyping(false)
      setMessages(prev => [...prev, { role: 'ai', text: getResponse(text) }])
    }, 900)
  }

  return (
    <>
      <style jsx>{`
        @keyframes botBounce {
          0%, 100% { transform: translateY(0) scale(1); }
          50% { transform: translateY(-4px) scale(1.03); }
        }
        @keyframes dotWave {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-4px); }
        }
      `}</style>

      {/* Floating button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full flex items-center justify-center shadow-lg transition-transform duration-200 active:scale-90"
        style={{
          background: 'linear-gradient(135deg, #38BDF8, #0EA5E9)',
          boxShadow: '0 0 30px rgba(56,189,248,0.4), 0 4px 20px rgba(0,0,0,0.3)',
          animation: 'botBounce 3.5s ease-in-out infinite',
          willChange: 'transform',
        }}
      >
        <span
          className="text-xl transition-transform duration-300"
          style={{ transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}
        >
          {isOpen ? '✕' : '🤖'}
        </span>

        {/* Pulse ring */}
        <span className="absolute inset-0 rounded-full border border-sky-300/40 animate-ping opacity-40" />
      </button>

      {/* Chat panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15, originX: 1, originY: 1 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="fixed bottom-24 right-6 z-50 w-80 md:w-96 glass rounded-2xl overflow-hidden"
            style={{ border: '1px solid rgba(56,189,248,0.2)', boxShadow: '0 20px 60px rgba(0,0,0,0.5), 0 0 40px rgba(56,189,248,0.1)' }}
          >
            {/* Header */}
            <div
              className="p-4 flex items-center gap-3 border-b border-white/10"
              style={{ background: 'linear-gradient(135deg, rgba(56,189,248,0.15), rgba(14,165,233,0.1))' }}
            >
              <div className="w-10 h-10 rounded-full flex items-center justify-center text-xl"
                style={{ background: 'linear-gradient(135deg, #38BDF8, #0EA5E9)' }}>
                🤖
              </div>
              <div>
                <p className="font-grotesk font-semibold text-white text-sm">Fortress AI Guide</p>
                <p className="text-xs text-white/50">Ask me about {PERSONAL.name}</p>
              </div>
              <div className="ml-auto flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-xs text-emerald-400">Online</span>
              </div>
            </div>

            {/* Messages */}
            <div className="p-4 h-64 overflow-y-auto flex flex-col gap-3 scrollbar-hide">
              {messages.map((msg, i) => (
                <div
                  key={i}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[80%] px-3 py-2 rounded-xl text-sm font-inter leading-relaxed ${
                      msg.role === 'user'
                        ? 'text-white rounded-br-sm'
                        : 'text-white/90 rounded-bl-sm'
                    }`}
                    style={msg.role === 'user'
                      ? { background: 'linear-gradient(135deg, #0EA5E9, #38BDF8)' }
                      : { background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.1)' }
                    }
                  >
                    {msg.text}
                  </div>
                </div>
              ))}

              {isTyping && (
                <div className="flex justify-start">
                  <div className="px-4 py-2.5 rounded-xl rounded-bl-sm" style={{ background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.1)' }}>
                    <div className="flex gap-1 items-center h-4">
                      {[0, 0.15, 0.3].map((delay, i) => (
                        <span
                          key={i}
                          className="w-1.5 h-1.5 rounded-full bg-sky-blue"
                          style={{
                            backgroundColor: '#38BDF8',
                            animation: 'dotWave 0.6s ease-in-out infinite',
                            animationDelay: `${delay}s`,
                          }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              )}
              <div ref={endRef} />
            </div>

            {/* Suggestions */}
            {messages.length <= 1 && (
              <div className="px-4 flex flex-wrap gap-1.5 mb-3">
                {SUGGESTIONS.map((s) => (
                  <button
                    key={s}
                    onClick={() => sendMessage(s)}
                    className="text-xs px-2.5 py-1 rounded-lg border border-white/10 text-white/60 hover:text-white hover:border-sky-blue/40 transition-all font-inter"
                    style={{ background: 'rgba(255,255,255,0.04)' }}
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}

            {/* Input */}
            <div className="p-3 border-t border-white/10 flex gap-2">
              <input
                type="text"
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && sendMessage(input)}
                placeholder="Ask me anything..."
                className="flex-1 bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm text-white placeholder:text-white/30 outline-none focus:border-sky-blue/40 font-inter transition-colors"
              />
              <button
                onClick={() => sendMessage(input)}
                className="w-9 h-9 rounded-xl flex items-center justify-center transition-transform active:scale-95 text-white"
                style={{ background: 'linear-gradient(135deg, #38BDF8, #0EA5E9)' }}
              >
                ➤
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
