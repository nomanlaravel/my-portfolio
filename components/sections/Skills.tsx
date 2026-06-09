'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { SectionHeading } from '@/components/ui'

const skillCategories = [
  {
    title: 'Backend',
    color: 'from-brand-600 to-brand-400',
    skills: [
      { name: 'PHP', level: 90 },
      { name: 'Laravel', level: 92 },
      { name: 'MySQL', level: 85 },
      { name: 'REST APIs', level: 90 },
    ],
  },
  {
    title: 'Frontend',
    color: 'from-accent-600 to-accent-400',
    skills: [
      { name: 'HTML & CSS', level: 90 },
      { name: 'JavaScript', level: 78 },
      { name: 'Vue.js', level: 70 },
      { name: 'Bootstrap', level: 88 },
    ],
  },
  {
    title: 'Tools & Others',
    color: 'from-emerald-600 to-emerald-400',
    skills: [
      { name: 'Git & GitHub', level: 82 },
      { name: 'jQuery / AJAX', level: 80 },
      { name: 'API Integration', level: 85 },
      { name: 'ERP / POS Systems', level: 88 },
    ],
  },
]

const toolBadges = [
  { name: 'HTML5', emoji: '🌐' },
  { name: 'CSS3', emoji: '🎨' },
  { name: 'JavaScript', emoji: '⚡' },
  { name: 'Vue.js', emoji: '💚' },
  { name: 'jQuery', emoji: '🔧' },
  { name: 'AJAX', emoji: '🔄' },
  { name: 'Bootstrap', emoji: '📱' },
  { name: 'PHP', emoji: '🐘' },
  { name: 'Laravel', emoji: '🔴' },
  { name: 'MySQL', emoji: '🗄️' },
  { name: 'Git', emoji: '🌿' },
  { name: 'REST APIs', emoji: '🚀' },
]

function SkillBar({ name, level, color, index }: { name: string; level: number; color: string; index: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true })

  return (
    <div ref={ref}>
      <div className="flex justify-between items-center mb-1.5">
        <span className="text-sm font-medium text-slate-300">{name}</span>
        <span className="text-xs text-slate-500">{level}%</span>
      </div>
      <div className="h-2 bg-surface-600/60 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={inView ? { width: `${level}%` } : { width: 0 }}
          transition={{ duration: 1, delay: index * 0.1, ease: [0.4, 0, 0.2, 1] }}
          className={`h-full rounded-full bg-gradient-to-r ${color}`}
        />
      </div>
    </div>
  )
}

export default function Skills() {
  return (
    <section id="skills" className="section-padding relative">
      <div className="container-custom">
        <SectionHeading
          eyebrow="Skills & Expertise"
          title="Technical"
          highlight="Proficiency"
          subtitle="A full-stack skillset focused on PHP/Laravel backend development with modern frontend capabilities."
        />

        {/* Skill bars */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {skillCategories.map((cat, ci) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: ci * 0.1 }}
              className="glass rounded-2xl p-6"
            >
              <div className="flex items-center gap-2 mb-6">
                <div className={`w-2 h-6 rounded-full bg-gradient-to-b ${cat.color}`} />
                <h3 className="font-semibold text-white">{cat.title}</h3>
              </div>
              <div className="space-y-4">
                {cat.skills.map((skill, si) => (
                  <SkillBar
                    key={skill.name}
                    name={skill.name}
                    level={skill.level}
                    color={cat.color}
                    index={si}
                  />
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Tool badges */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass rounded-2xl p-8"
        >
          <p className="text-center text-xs font-semibold tracking-[0.2em] uppercase text-slate-500 mb-6">
            Technologies I Work With
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {toolBadges.map((tool, i) => (
              <motion.div
                key={tool.name}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: i * 0.04 }}
                whileHover={{ scale: 1.08, y: -2 }}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl glass-light border border-white/5 hover:border-brand-800/50 hover:bg-brand-900/20 transition-all cursor-default"
              >
                <span className="text-base">{tool.emoji}</span>
                <span className="text-sm font-medium text-slate-300">{tool.name}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
