'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { SectionHeading, GlassCard } from '@/components/ui'

const skillCategories = [
  {
    title: 'Backend Development',
    icon: '⚙️',
    skills: [
      { name: 'PHP', level: 95, color: 'from-blue-500 to-blue-400' },
      { name: 'Laravel', level: 92, color: 'from-red-500 to-orange-400' },
      { name: 'REST API Design', level: 90, color: 'from-brand-500 to-brand-400' },
      { name: 'MySQL / PostgreSQL', level: 88, color: 'from-orange-500 to-yellow-400' },
      { name: 'Redis / Caching', level: 80, color: 'from-red-400 to-pink-400' },
    ],
  },
  {
    title: 'Frontend',
    icon: '🎨',
    skills: [
      { name: 'Vue.js', level: 82, color: 'from-green-500 to-emerald-400' },
      { name: 'React / Next.js', level: 75, color: 'from-cyan-500 to-blue-400' },
      { name: 'Tailwind CSS', level: 88, color: 'from-cyan-400 to-brand-400' },
      { name: 'Alpine.js', level: 78, color: 'from-teal-500 to-green-400' },
      { name: 'Livewire', level: 85, color: 'from-brand-500 to-accent-400' },
    ],
  },
  {
    title: 'DevOps & Tools',
    icon: '🛠️',
    skills: [
      { name: 'Git / GitHub', level: 92, color: 'from-slate-500 to-slate-400' },
      { name: 'Docker', level: 75, color: 'from-blue-500 to-cyan-400' },
      { name: 'Linux / SSH', level: 80, color: 'from-yellow-500 to-orange-400' },
      { name: 'CI/CD Pipelines', level: 72, color: 'from-accent-500 to-purple-400' },
      { name: 'AWS / VPS Hosting', level: 70, color: 'from-orange-500 to-amber-400' },
    ],
  },
]

const toolBadges = [
  'Postman', 'Insomnia', 'Telescope', 'Horizon', 'PHPUnit',
  'Pest', 'Filament', 'Inertia.js', 'Sanctum', 'Passport',
  'Elasticsearch', 'S3', 'Pusher', 'Forge', 'Envoyer',
]

function ProgressBar({ skill, delay }: { skill: { name: string; level: number; color: string }; delay: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true })

  return (
    <div ref={ref} className="mb-4 last:mb-0">
      <div className="flex justify-between items-center mb-1.5">
        <span className="text-slate-300 text-sm font-medium">{skill.name}</span>
        <span className="text-brand-400 text-xs font-mono">{skill.level}%</span>
      </div>
      <div className="h-2 bg-surface-600 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={inView ? { width: `${skill.level}%` } : {}}
          transition={{ duration: 1.2, delay, ease: 'easeOut' }}
          className={`h-full rounded-full bg-gradient-to-r ${skill.color}`}
        />
      </div>
    </div>
  )
}

export default function Skills() {
  return (
    <section id="skills" className="section-padding">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          label="// expertise"
          title="Skills & Technologies"
          subtitle="Technologies I've mastered over 5 years of building production-grade applications."
        />

        {/* Skill cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {skillCategories.map((category, ci) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: ci * 0.15 }}
            >
              <GlassCard className="h-full">
                <div className="flex items-center gap-3 mb-6">
                  <span className="text-2xl">{category.icon}</span>
                  <h3 className="font-display font-bold text-white">{category.title}</h3>
                </div>
                {category.skills.map((skill, si) => (
                  <ProgressBar key={skill.name} skill={skill} delay={ci * 0.1 + si * 0.1} />
                ))}
              </GlassCard>
            </motion.div>
          ))}
        </div>

        {/* Tool badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass rounded-2xl p-8 border border-white/5"
        >
          <p className="text-slate-500 text-xs font-mono uppercase tracking-widest mb-5 text-center">
            Tools & Libraries I use regularly
          </p>
          <div className="flex flex-wrap gap-2.5 justify-center">
            {toolBadges.map((tool, i) => (
              <motion.span
                key={tool}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.04 }}
                whileHover={{ scale: 1.1, y: -2 }}
                className="px-4 py-2 rounded-lg glass-light border border-white/8 text-slate-400 text-xs font-mono hover:text-brand-400 hover:border-brand-500/30 transition-all cursor-default"
              >
                {tool}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
