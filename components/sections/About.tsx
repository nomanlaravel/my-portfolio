'use client'

import { motion } from 'framer-motion'
import { SectionHeading, GlassCard, Badge } from '@/components/ui'
import { MapPin, Calendar, Briefcase, GraduationCap, CheckCircle2 } from 'lucide-react'

const techStack = [
  { name: 'Laravel', color: 'bg-red-500/20 text-red-300 border-red-500/20' },
  { name: 'PHP', color: 'bg-blue-500/20 text-blue-300 border-blue-500/20' },
  { name: 'MySQL', color: 'bg-orange-500/20 text-orange-300 border-orange-500/20' },
  { name: 'Vue.js', color: 'bg-green-500/20 text-green-300 border-green-500/20' },
  { name: 'React', color: 'bg-cyan-500/20 text-cyan-300 border-cyan-500/20' },
  { name: 'REST API', color: 'bg-brand-500/20 text-brand-300 border-brand-500/20' },
  { name: 'Redis', color: 'bg-red-400/20 text-red-300 border-red-400/20' },
  { name: 'Docker', color: 'bg-blue-400/20 text-blue-300 border-blue-400/20' },
  { name: 'Linux', color: 'bg-yellow-500/20 text-yellow-300 border-yellow-500/20' },
  { name: 'Git', color: 'bg-slate-500/20 text-slate-300 border-slate-500/20' },
]

const highlights = [
  '5+ years building production Laravel applications',
  'Specialized in SaaS, ERP, and POS systems',
  'Strong focus on clean architecture & SOLID principles',
  'Experienced with REST API design & integration',
]

const infoCards = [
  { icon: MapPin, label: 'Location', value: 'Lahore, Pakistan' },
  { icon: Calendar, label: 'Experience', value: '5+ Years' },
  { icon: Briefcase, label: 'Availability', value: 'Open to Work' },
  { icon: GraduationCap, label: 'Education', value: 'BS Computer Science' },
]

export default function About() {
  return (
    <section id="about" className="section-padding">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          label="// about me"
          title="The Person Behind the Code"
          subtitle="A passionate developer who transforms ideas into elegant, scalable solutions."
        />

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left — bio */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <GlassCard>
              <div className="flex items-start gap-4 mb-6">
                <div className="relative flex-shrink-0">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-brand-500 to-accent-500 flex items-center justify-center text-2xl font-display font-bold text-white shadow-glow">
                    AH
                  </div>
                  <span className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-400 rounded-full border-2 border-surface-900" />
                </div>
                <div>
                  <h3 className="font-display text-xl font-bold text-white">Noman Hussain</h3>
                  <p className="text-brand-400 text-sm font-mono">Freelance Laravel Developer</p>
                </div>
              </div>

              <p className="text-slate-400 leading-relaxed mb-4">
                I'm a results-driven full-stack developer with over 5 years of experience building 
                robust, scalable web applications. I specialize in the Laravel ecosystem and have 
                delivered 80+ projects ranging from small business tools to complex SaaS platforms.
              </p>
              <p className="text-slate-400 leading-relaxed mb-6">
                My approach combines technical excellence with a deep understanding of business 
                requirements. I write clean, well-documented code that's easy to maintain and scale.
              </p>

              <div className="space-y-2.5">
                {highlights.map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-start gap-3"
                  >
                    <CheckCircle2 size={16} className="text-brand-400 mt-0.5 flex-shrink-0" />
                    <span className="text-slate-300 text-sm">{item}</span>
                  </motion.div>
                ))}
              </div>
            </GlassCard>

            {/* Tech stack tags */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mt-6"
            >
              <p className="text-slate-500 text-xs font-mono uppercase tracking-widest mb-4">Tech I work with</p>
              <div className="flex flex-wrap gap-2">
                {techStack.map((tech) => (
                  <span
                    key={tech.name}
                    className={`px-3 py-1.5 rounded-lg text-xs font-mono border ${tech.color} hover:scale-105 transition-transform cursor-default`}
                  >
                    {tech.name}
                  </span>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* Right — info cards */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-5"
          >
            <div className="grid grid-cols-2 gap-4">
              {infoCards.map(({ icon: Icon, label, value }, i) => (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 * i }}
                  className="glass rounded-xl p-5 hover:border-brand-500/20 hover:shadow-glow transition-all duration-300 border border-white/5"
                >
                  <div className="w-9 h-9 rounded-lg bg-brand-500/10 border border-brand-500/20 flex items-center justify-center mb-3">
                    <Icon size={16} className="text-brand-400" />
                  </div>
                  <p className="text-slate-500 text-xs font-mono mb-1">{label}</p>
                  <p className="text-white font-semibold text-sm font-display">{value}</p>
                </motion.div>
              ))}
            </div>

            {/* Quote card */}
            <GlassCard className="border-l-2 border-l-brand-500">
              <p className="text-slate-300 italic leading-relaxed text-sm">
                "I believe great software is built at the intersection of technical excellence and 
                a genuine understanding of the problem being solved. Every line of code I write 
                is in service of a real human need."
              </p>
              <p className="text-brand-400 text-xs font-mono mt-3">— A</p>
            </GlassCard>

            {/* Fun facts */}
            <GlassCard>
              <p className="text-slate-500 text-xs font-mono uppercase tracking-widest mb-4">Fun Facts</p>
              <div className="grid grid-cols-3 gap-3 text-center">
                {[
                  { emoji: '☕', label: '1,000+ coffees' },
                  { emoji: '🌙', label: 'Night coder' },
                  { emoji: '🎯', label: 'Problem solver' },
                ].map((item) => (
                  <div key={item.label} className="glass-light rounded-xl p-3">
                    <div className="text-2xl mb-1">{item.emoji}</div>
                    <p className="text-slate-400 text-xs">{item.label}</p>
                  </div>
                ))}
              </div>
            </GlassCard>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
