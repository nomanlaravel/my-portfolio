'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Github, Linkedin, Mail, Download, ArrowRight, Code2, Database, Zap } from 'lucide-react'
import { GradientButton } from '@/components/ui'

const roles = [
  'Laravel Developer',
  'PHP Engineer',
  'REST API Specialist',
  'ERP & POS Builder',
  'Full-Stack Developer',
]

const stats = [
  { value: '1+', label: 'Years Experience' },
  { value: '10+', label: 'Projects Delivered' },
  { value: '5+', label: 'APIs Built' },
  { value: '100%', label: 'Client Satisfaction' },
]

const codeSnippet = `<?php

namespace App\\Http\\Controllers\\Api;

class AuthController extends Controller
{
    public function login(Request $request)
    {
        $credentials = $request->validate([
            'email'    => 'required|email',
            'password' => 'required|string',
        ]);

        if (!Auth::attempt($credentials)) {
            return response()->json([
                'message' => 'Invalid credentials',
            ], 401);
        }

        $token = $request->user()
            ->createToken('api-token')
            ->plainTextToken;

        return response()->json([
            'token' => $token,
            'user'  => $request->user(),
        ]);
    }
}`

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0)
  const [displayed, setDisplayed] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const current = roles[roleIndex]
    let timeout: NodeJS.Timeout

    if (!isDeleting && displayed.length < current.length) {
      timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 80)
    } else if (!isDeleting && displayed.length === current.length) {
      timeout = setTimeout(() => setIsDeleting(true), 2000)
    } else if (isDeleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 45)
    } else if (isDeleting && displayed.length === 0) {
      setIsDeleting(false)
      setRoleIndex((roleIndex + 1) % roles.length)
    }

    return () => clearTimeout(timeout)
  }, [displayed, isDeleting, roleIndex])

  return (
    <section id="hero" className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden">
      <div className="container-custom w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left content */}
          <div className="order-2 lg:order-1">
            {/* Status badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass border border-brand-800/60 text-xs text-brand-300 mb-6"
            >
              <span className="w-2 h-2 rounded-full bg-brand-400 animate-pulse" />
              Available for new opportunities
            </motion.div>

            {/* Name */}
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-2"
            >
              Noman{' '}
              <span className="gradient-text">Hussain</span>
            </motion.h1>

            {/* Typed role */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="text-xl sm:text-2xl font-semibold text-slate-300 mb-6 h-8"
            >
              <span className="text-brand-400">{displayed}</span>
              <span className="animate-pulse text-brand-400">|</span>
            </motion.div>

            {/* Bio */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-slate-400 text-lg leading-relaxed mb-8 max-w-xl"
            >
              Building scalable web apps, REST APIs, ERP solutions, and POS systems with
              <span className="text-brand-400 font-medium"> Laravel & PHP</span>. 
              Focused on clean, maintainable, business-ready software.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex flex-wrap gap-3 mb-10"
            >
              <GradientButton href="#projects" size="lg">
                View My Work <ArrowRight size={16} />
              </GradientButton>
              <GradientButton href="#contact" variant="outline" size="lg">
                Get In Touch
              </GradientButton>
              <GradientButton href="/resume.pdf" variant="ghost" size="lg" target="_blank" rel="noopener">
                <Download size={16} /> Resume
              </GradientButton>
            </motion.div>

            {/* Social icons */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="flex items-center gap-4"
            >
              <a
                href="https://github.com/nomanlaravel"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors text-sm"
              >
                <Github size={18} />
                <span className="hidden sm:inline">GitHub</span>
              </a>
              <span className="text-slate-700">·</span>
              <a
                href="https://www.linkedin.com/in/noman-hussain-7783362b8/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-slate-400 hover:text-brand-400 transition-colors text-sm"
              >
                <Linkedin size={18} />
                <span className="hidden sm:inline">LinkedIn</span>
              </a>
              <span className="text-slate-700">·</span>
              <a
                href="mailto:nomanhussain.bs@gmail.com"
                className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors text-sm"
              >
                <Mail size={18} />
                <span className="hidden sm:inline">Email</span>
              </a>
            </motion.div>
          </div>

          {/* Right — code card */}
          <div className="order-1 lg:order-2 flex flex-col gap-5">
            {/* Avatar + quick stats */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex items-center gap-4 glass rounded-2xl p-5"
            >
              {/* Avatar */}
              <div className="relative flex-shrink-0">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-brand-600 to-accent-500 flex items-center justify-center text-white font-bold text-2xl shadow-xl">
                  NH
                </div>
                <span className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-emerald-400 border-2 border-surface-800" />
              </div>
              <div>
                <p className="font-bold text-white">Noman Hussain</p>
                <p className="text-sm text-slate-400">Laravel Developer</p>
                <p className="text-xs text-slate-500 mt-0.5 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  Open to remote / on-site
                </p>
              </div>
            </motion.div>

            {/* Stats row */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="grid grid-cols-4 gap-3"
            >
              {stats.map((stat) => (
                <div key={stat.label} className="glass rounded-xl p-3 text-center">
                  <p className="text-lg font-bold gradient-text">{stat.value}</p>
                  <p className="text-[10px] text-slate-500 leading-tight mt-0.5">{stat.label}</p>
                </div>
              ))}
            </motion.div>

            {/* Code snippet card */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="glass rounded-2xl overflow-hidden"
            >
              {/* Terminal bar */}
              <div className="flex items-center gap-2 px-4 py-3 bg-surface-700/60 border-b border-white/5">
                <div className="flex gap-1.5">
                  <span className="w-3 h-3 rounded-full bg-red-500/70" />
                  <span className="w-3 h-3 rounded-full bg-yellow-500/70" />
                  <span className="w-3 h-3 rounded-full bg-emerald-500/70" />
                </div>
                <span className="text-xs text-slate-500 ml-2 font-mono">AuthController.php</span>
                <div className="ml-auto flex items-center gap-3 text-xs text-slate-600">
                  <span className="flex items-center gap-1"><Code2 size={11} /> PHP</span>
                  <span className="flex items-center gap-1"><Database size={11} /> Laravel</span>
                  <span className="flex items-center gap-1"><Zap size={11} /> API</span>
                </div>
              </div>
              <pre className="code-block p-4 overflow-x-auto text-[11px] leading-5 max-h-52 overflow-y-auto">
                <code>
                  {codeSnippet.split('\n').map((line, i) => (
                    <div key={i} className="flex gap-3">
                      <span className="select-none text-slate-700 w-5 text-right flex-shrink-0">{i + 1}</span>
                      <span
                        className="text-slate-300"
                        dangerouslySetInnerHTML={{
                          __html: line
                            .replace(/(&lt;|<)\?php/g, '<span class="text-accent-400">&lt;?php</span>')
                            .replace(/\b(namespace|class|public|function|return|if)\b/g, '<span class="text-accent-400">$1</span>')
                            .replace(/\b(Request|Auth|Controller)\b/g, '<span class="text-brand-300">$1</span>')
                            .replace(/(&apos;|'[^']*')/g, '<span class="text-emerald-400">$&</span>')
                            .replace(/(\/\/.*$)/g, '<span class="text-slate-600">$1</span>')
                            .replace(/(&rarr;|=>)/g, '<span class="text-slate-400">$&</span>')
                        }}
                      />
                    </div>
                  ))}
                </code>
              </pre>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs text-slate-600">Scroll</span>
        <div className="w-0.5 h-8 bg-gradient-to-b from-brand-600 to-transparent rounded-full animate-pulse" />
      </motion.div>
    </section>
  )
}
