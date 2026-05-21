'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Github, Linkedin, Mail, MessageCircle, ArrowDown } from 'lucide-react'
import { GradientButton } from '../ui'

const roles = [
  'Laravel Developer',
  'Full-Stack Engineer',
  'API Architect',
  'PHP Expert',
  'Backend Specialist',
]

const stats = [
  { value: '3+', label: 'Years Experience' },
  { value: '20+', label: 'Projects Delivered' },
  { value: '15+', label: 'Happy Clients' },
]

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0)
  const [displayed, setDisplayed] = useState('')
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const current = roles[roleIndex]
    let timeout: NodeJS.Timeout

    if (!deleting && displayed.length < current.length) {
      timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 80)
    } else if (!deleting && displayed.length === current.length) {
      timeout = setTimeout(() => setDeleting(true), 2000)
    } else if (deleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 40)
    } else if (deleting && displayed.length === 0) {
      setDeleting(false)
      setRoleIndex((i) => (i + 1) % roles.length)
    }

    return () => clearTimeout(timeout)
  }, [displayed, deleting, roleIndex])

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-surface-900"
    >
      {/* Ambient blobs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-accent-500/10 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          {/* Badge */}
          <span className="inline-block px-4 py-1.5 rounded-full bg-brand-500/10 border border-brand-500/30 text-brand-400 text-sm font-medium mb-6">
            👋 Available for freelance work
          </span>

          {/* Name */}
          <h1 className="font-display font-bold text-5xl sm:text-6xl lg:text-7xl text-white mb-4 leading-tight">
            Noman <span className="text-brand-400">Hussain</span>
          </h1>

          {/* Typing role */}
          <div className="text-2xl sm:text-3xl text-gray-300 font-mono mb-6 h-10">
            <span className="text-brand-400">&gt;</span>{' '}
            {displayed}
            <span className="animate-pulse text-brand-400">|</span>
          </div>

          {/* Tagline */}
          <p className="text-gray-400 text-lg max-w-2xl mx-auto mb-10">
            Crafting robust, scalable web applications with Laravel & modern PHP.
            From REST APIs to full-stack SaaS platforms — I build things that work.
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap items-center justify-center gap-4 mb-12">
            <GradientButton href="#projects">View My Work</GradientButton>
            <a
              href="https://wa.me/923105203057"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-6 py-3 rounded-xl border border-surface-600 text-gray-300 hover:text-brand-400 hover:border-brand-500/40 transition-all"
            >
              <MessageCircle size={18} /> WhatsApp Me
            </a>
          </div>

          {/* Stats */}
          <div className="flex flex-wrap justify-center gap-8 mb-14">
            {stats.map(({ value, label }) => (
              <div key={label} className="text-center">
                <div className="text-3xl font-bold font-display text-brand-400">{value}</div>
                <div className="text-sm text-gray-500 mt-1">{label}</div>
              </div>
            ))}
          </div>

          {/* Socials */}
          <div className="flex items-center justify-center gap-4">
            {[
              { icon: Github, href: 'https://github.com/', label: 'GitHub' },
              { icon: Linkedin, href: 'https://linkedin.com/in/', label: 'LinkedIn' },
              { icon: Mail, href: 'mailto:nomanhussain.bs@gmail.com', label: 'Email' },
              { icon: MessageCircle, href: 'https://wa.me/923105203057', label: 'WhatsApp' },
            ].map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="p-3 rounded-xl bg-surface-700 border border-surface-600 text-gray-400 hover:text-brand-400 hover:border-brand-500/40 transition-all"
              >
                <Icon size={20} />
              </a>
            ))}
          </div>
        </motion.div>

        {/* Scroll cue */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.8 }}
        >
          <ArrowDown size={22} className="text-gray-500" />
        </motion.div>
      </div>
    </section>
  )
}
