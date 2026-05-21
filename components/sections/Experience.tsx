'use client'

import { motion } from 'framer-motion'
import { SectionHeading } from '@/components/ui'
import { Briefcase, Calendar, CheckCircle2 } from 'lucide-react'

const experiences = [
  {
    title: 'Senior Laravel Developer',
    company: 'TechFlow Solutions (Remote)',
    period: 'Mar 2023 – Present',
    type: 'Full-time Contract',
    description: 'Leading backend development for a multi-tenant SaaS platform serving 200+ businesses. Architected microservice APIs, optimized database performance by 60%, and mentored junior developers.',
    highlights: [
      'Reduced API response time from 800ms to 120ms via Redis caching',
      'Implemented event-driven architecture with Laravel Queues',
      'Built automated testing suite achieving 85% code coverage',
      'Managed CI/CD pipelines with GitHub Actions + Forge',
    ],
    tags: ['Laravel 11', 'Redis', 'MySQL', 'Docker', 'PHPUnit'],
    gradient: 'from-brand-500 to-brand-400',
  },
  {
    title: 'Full-Stack PHP Developer',
    company: 'Nexora Digital (Freelance)',
    period: 'Jan 2021 – Feb 2023',
    type: 'Freelance',
    description: 'Delivered 30+ web applications for international clients across retail, healthcare, and education sectors. Built POS systems, inventory managers, and HR dashboards.',
    highlights: [
      'Designed & delivered complete POS system for chain of 12 stores',
      'Built school ERP used by 5,000+ students and 300 staff',
      'Integrated 10+ third-party APIs (Stripe, Twilio, Firebase)',
      'Maintained 4.9★ rating on Upwork with $80K+ earned',
    ],
    tags: ['Laravel', 'Vue.js', 'MySQL', 'Stripe', 'Livewire'],
    gradient: 'from-accent-500 to-purple-400',
  },
  {
    title: 'Backend Developer',
    company: 'CodeNest Agency (Lahore)',
    period: 'Jun 2019 – Dec 2020',
    type: 'Full-time',
    description: 'Developed backend systems and REST APIs for web and mobile applications. Collaborated with a team of 8 developers on e-commerce and fintech projects.',
    highlights: [
      'Built REST APIs consumed by iOS and Android apps',
      'Implemented real-time features with Pusher WebSockets',
      'Contributed to 15+ client projects from scratch to deployment',
      'Introduced Laravel best practices and code review culture',
    ],
    tags: ['Laravel', 'PHP', 'MySQL', 'REST API', 'Pusher'],
    gradient: 'from-orange-500 to-amber-400',
  },
  {
    title: 'Junior PHP Developer',
    company: 'WebCraft Studio (Lahore)',
    period: 'Aug 2018 – May 2019',
    type: 'Full-time',
    description: 'Started career building custom WordPress plugins and PHP web applications. Learned core Laravel principles and object-oriented programming under senior mentorship.',
    highlights: [
      'Built 20+ custom WordPress plugins',
      'Learned Laravel MVC and RESTful design',
      'Developed first full CRUD application from scratch',
    ],
    tags: ['PHP', 'WordPress', 'MySQL', 'jQuery', 'Bootstrap'],
    gradient: 'from-green-500 to-emerald-400',
  },
]

export default function Experience() {
  return (
    <section id="experience" className="section-padding">
      <div className="max-w-5xl mx-auto">
        <SectionHeading
          label="// career"
          title="Work Experience"
          subtitle="A journey of continuous growth, real-world projects, and delivered results."
        />

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-brand-500 via-accent-500 to-transparent hidden sm:block" />

          <div className="space-y-10">
            {experiences.map((exp, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                className={`relative grid md:grid-cols-2 gap-6 ${i % 2 === 0 ? '' : 'md:direction-rtl'}`}
              >
                {/* Timeline dot */}
                <div className="absolute left-6 md:left-1/2 -translate-x-1/2 top-6 hidden sm:flex">
                  <div className={`w-4 h-4 rounded-full bg-gradient-to-br ${exp.gradient} shadow-glow ring-4 ring-surface-900`} />
                </div>

                {/* Left/Right placement */}
                <div className={`${i % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:col-start-2 md:pl-12'}`}>
                  {i % 2 === 0 ? (
                    <div className="hidden md:flex flex-col items-end">
                      <div className="flex items-center gap-2 mb-2">
                        <Calendar size={14} className="text-brand-400" />
                        <span className="text-brand-400 text-sm font-mono">{exp.period}</span>
                      </div>
                      <span className="px-3 py-1 rounded-full text-xs font-mono border border-brand-500/20 bg-brand-500/10 text-brand-400">
                        {exp.type}
                      </span>
                    </div>
                  ) : (
                    <div className="glass rounded-2xl p-6 border border-white/5 hover:border-brand-500/20 hover:shadow-glow transition-all duration-300">
                      <ExperienceCard exp={exp} />
                    </div>
                  )}
                </div>

                <div className={`${i % 2 === 0 ? 'md:pl-12' : 'md:col-start-1 md:row-start-1 md:pr-12 md:text-right'}`}>
                  {i % 2 === 0 ? (
                    <div className="glass rounded-2xl p-6 border border-white/5 hover:border-brand-500/20 hover:shadow-glow transition-all duration-300">
                      <ExperienceCard exp={exp} />
                    </div>
                  ) : (
                    <div className="hidden md:flex flex-col items-end">
                      <div className="flex items-center gap-2 mb-2">
                        <Calendar size={14} className="text-brand-400" />
                        <span className="text-brand-400 text-sm font-mono">{exp.period}</span>
                      </div>
                      <span className="px-3 py-1 rounded-full text-xs font-mono border border-brand-500/20 bg-brand-500/10 text-brand-400">
                        {exp.type}
                      </span>
                    </div>
                  )}
                </div>

                {/* Mobile: full width */}
                <div className="md:hidden col-span-2 pl-10">
                  <div className="flex items-center gap-2 mb-3">
                    <Calendar size={13} className="text-brand-400" />
                    <span className="text-brand-400 text-xs font-mono">{exp.period}</span>
                  </div>
                  <div className="glass rounded-2xl p-5 border border-white/5">
                    <ExperienceCard exp={exp} />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function ExperienceCard({ exp }: { exp: typeof experiences[0] }) {
  return (
    <>
      <div className="flex items-start gap-3 mb-4">
        <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${exp.gradient} flex items-center justify-center flex-shrink-0`}>
          <Briefcase size={16} className="text-white" />
        </div>
        <div>
          <h3 className="font-display font-bold text-white text-base">{exp.title}</h3>
          <p className="text-brand-400 text-sm font-mono">{exp.company}</p>
        </div>
      </div>

      <p className="text-slate-400 text-sm leading-relaxed mb-4">{exp.description}</p>

      <div className="space-y-1.5 mb-4">
        {exp.highlights.map((h, i) => (
          <div key={i} className="flex items-start gap-2">
            <CheckCircle2 size={13} className="text-brand-400 mt-0.5 flex-shrink-0" />
            <span className="text-slate-400 text-xs">{h}</span>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap gap-1.5">
        {exp.tags.map((tag) => (
          <span key={tag} className="px-2 py-1 rounded-md bg-surface-600/50 text-slate-500 text-xs font-mono border border-white/5">
            {tag}
          </span>
        ))}
      </div>
    </>
  )
}
