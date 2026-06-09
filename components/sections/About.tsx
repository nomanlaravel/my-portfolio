'use client'

import { motion } from 'framer-motion'
import { MapPin, GraduationCap, Calendar, Code2, Users, Zap, Shield } from 'lucide-react'
import { SectionHeading, GlassCard, Badge } from '@/components/ui'

const techStack = [
  'Laravel', 'PHP', 'MySQL', 'REST APIs',
  'Vue.js', 'JavaScript', 'Bootstrap', 'jQuery',
  'Git', 'AJAX', 'HTML', 'CSS',
]

const highlights = [
  {
    icon: Code2,
    title: 'Scalable Architecture',
    desc: 'Building maintainable, well-structured Laravel applications with clean MVC patterns and SOLID principles.',
    color: 'text-brand-400',
    bg: 'bg-brand-900/30',
  },
  {
    icon: Zap,
    title: 'REST API Expert',
    desc: 'Designing and developing secure, versioned REST APIs for mobile apps, integrations, and SaaS platforms.',
    color: 'text-accent-400',
    bg: 'bg-accent-600/10',
  },
  {
    icon: Shield,
    title: 'Business Solutions',
    desc: 'Delivering real-world ERP, POS, and management systems tailored to client business processes.',
    color: 'text-emerald-400',
    bg: 'bg-emerald-900/20',
  },
  {
    icon: Users,
    title: 'Client-Focused',
    desc: 'Understanding requirements deeply, communicating clearly, and delivering software that actually solves problems.',
    color: 'text-yellow-400',
    bg: 'bg-yellow-900/20',
  },
]

const infoCards = [
  { icon: MapPin, label: 'Location', value: 'Pakistan', color: 'text-brand-400' },
  { icon: GraduationCap, label: 'Education', value: 'BS Software Engineering', color: 'text-accent-400' },
  { icon: Calendar, label: 'Experience', value: '1+ Year', color: 'text-emerald-400' },
  { icon: Code2, label: 'Speciality', value: 'Laravel & PHP', color: 'text-yellow-400' },
]

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
}

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
}

export default function About() {
  return (
    <section id="about" className="section-padding relative">
      <div className="container-custom">
        <SectionHeading
          eyebrow="About Me"
          title="Building Software That"
          highlight="Actually Works"
          subtitle="I'm a Laravel developer passionate about creating scalable, business-ready web applications."
        />

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left — bio */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="glass rounded-2xl p-8">
              {/* NH avatar large */}
              <div className="flex items-center gap-4 mb-6">
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-brand-600 to-accent-500 flex items-center justify-center text-white font-bold text-3xl shadow-xl flex-shrink-0">
                  NH
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">Noman Hussain</h3>
                  <p className="text-brand-400 text-sm font-medium">Laravel Developer</p>
                  <p className="text-slate-500 text-xs mt-1">nomanhussain.bs@gmail.com</p>
                </div>
              </div>

              <div className="space-y-4 text-slate-400 leading-relaxed">
                <p>
                  I'm a <span className="text-white font-medium">Laravel Developer with 1+ year of hands-on experience</span> building 
                  scalable web applications, REST APIs, ERP solutions, POS systems, and real-time management platforms.
                </p>
                <p>
                  My expertise covers <span className="text-brand-400 font-medium">PHP Laravel, MySQL, API development</span>, and 
                  modern frontend technologies — giving me the ability to handle both backend architecture and frontend implementation.
                </p>
                <p>
                  I've designed and delivered <span className="text-white font-medium">secure, maintainable, and business-oriented</span> software 
                  solutions — from school transportation management to full ERP and POS platforms — always with clean code and real-world 
                  usability in mind.
                </p>
              </div>

              {/* Tech stack chips */}
              <div className="mt-6 pt-6 border-t border-white/5">
                <p className="text-xs font-semibold tracking-widest uppercase text-slate-500 mb-3">Tech Stack</p>
                <div className="flex flex-wrap gap-2">
                  {techStack.map(tech => (
                    <Badge key={tech} variant="brand">{tech}</Badge>
                  ))}
                </div>
              </div>
            </div>

            {/* Info cards */}
            <div className="grid grid-cols-2 gap-3 mt-4">
              {infoCards.map((card) => (
                <div key={card.label} className="glass rounded-xl p-4 flex items-center gap-3">
                  <div className={`p-2 rounded-lg bg-surface-600/40 ${card.color}`}>
                    <card.icon size={16} />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500">{card.label}</p>
                    <p className="text-sm font-medium text-white">{card.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right — highlights */}
          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid sm:grid-cols-2 gap-4"
          >
            {highlights.map((h) => (
              <motion.div key={h.title} variants={item}>
                <GlassCard hover className="h-full">
                  <div className={`w-10 h-10 rounded-xl ${h.bg} flex items-center justify-center mb-4`}>
                    <h.icon size={20} className={h.color} />
                  </div>
                  <h4 className="font-semibold text-white mb-2 text-sm">{h.title}</h4>
                  <p className="text-xs text-slate-400 leading-relaxed">{h.desc}</p>
                </GlassCard>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
