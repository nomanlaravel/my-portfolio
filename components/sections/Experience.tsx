'use client'

import { motion } from 'framer-motion'
import { Briefcase, Calendar, CheckCircle2, Code2, GraduationCap } from 'lucide-react'
import { SectionHeading, Badge } from '@/components/ui'

const experiences = [
  {
    type: 'work',
    role: 'Laravel Developer',
    company: 'Freelance / Self-Employed',
    period: '2023 – Present',
    duration: '1+ Year',
    description: 'Delivering full-stack web applications and REST APIs for clients across Pakistan. Building POS, ERP, and management systems from the ground up.',
    achievements: [
      'Developed Pick & Drop Management System with real-time parent notifications',
      'Built ERP platform with HR, attendance, and payroll modules',
      'Created complete POS system with inventory and invoice management',
      'Designed and documented REST APIs for mobile app integrations',
      'Implemented role-based access control across multiple platforms',
    ],
    tags: ['Laravel', 'PHP', 'MySQL', 'REST API', 'Vue.js'],
    color: 'from-brand-600 to-brand-400',
    icon: Briefcase,
  },
  {
    type: 'work',
    role: 'PHP / Laravel Developer (Internship)',
    company: 'Tech Company — Pakistan',
    period: '2023',
    duration: '6 Months',
    description: 'Gained hands-on experience in Laravel development, working on real-world web applications and learning enterprise development workflows.',
    achievements: [
      'Built CRUD applications using Laravel MVC architecture',
      'Worked with MySQL database design and Eloquent ORM',
      'Implemented authentication and authorization systems',
      'Collaborated on REST API development and testing with Postman',
    ],
    tags: ['Laravel', 'PHP', 'MySQL', 'Bootstrap', 'jQuery'],
    color: 'from-accent-700 to-accent-500',
    icon: Code2,
  },
  {
    type: 'education',
    role: 'BS Software Engineering',
    company: 'University — Pakistan',
    period: '2020 – 2024',
    duration: '4 Years',
    description: 'Bachelor\'s degree in Software Engineering with coursework covering web development, database systems, software architecture, and object-oriented programming.',
    achievements: [
      'Studied software engineering principles and design patterns',
      'Completed projects in web development and database design',
      'Learned algorithms, data structures, and system design',
      'Developed final year project using Laravel and MySQL',
    ],
    tags: ['Software Engineering', 'Web Dev', 'OOP', 'Databases'],
    color: 'from-emerald-700 to-emerald-500',
    icon: GraduationCap,
  },
]

export default function Experience() {
  return (
    <section id="experience" className="section-padding relative">
      <div className="container-custom">
        <SectionHeading
          eyebrow="Experience"
          title="My Professional"
          highlight="Journey"
          subtitle="Building real-world software since I started — from internships to production systems."
        />

        <div className="relative max-w-3xl mx-auto">
          {/* Vertical timeline line */}
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-0.5 timeline-connector opacity-30 hidden sm:block" />

          <div className="space-y-8">
            {experiences.map((exp, i) => (
              <motion.div
                key={exp.role}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                className={`relative flex gap-6 ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
              >
                {/* Timeline dot (desktop) */}
                <div className="absolute left-6 md:left-1/2 -translate-x-1/2 top-6 hidden sm:block">
                  <div className={`w-4 h-4 rounded-full bg-gradient-to-br ${exp.color} shadow-lg ring-4 ring-surface-900`} />
                </div>

                {/* Spacer for alternating layout */}
                <div className="hidden md:block flex-1" />

                {/* Card */}
                <div className="flex-1 md:max-w-[calc(50%-2rem)]">
                  <div className="glass rounded-2xl p-6 hover:-translate-y-1 transition-all duration-300">
                    {/* Header */}
                    <div className="flex items-start gap-3 mb-4">
                      <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${exp.color} flex items-center justify-center flex-shrink-0`}>
                        <exp.icon size={18} className="text-white" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-bold text-white text-sm leading-tight">{exp.role}</h3>
                        <p className="text-brand-400 text-xs mt-0.5">{exp.company}</p>
                        <div className="flex items-center gap-2 mt-1.5">
                          <span className="flex items-center gap-1 text-xs text-slate-500">
                            <Calendar size={10} /> {exp.period}
                          </span>
                          <Badge variant={exp.type === 'education' ? 'accent' : 'brand'} className="text-[10px]">
                            {exp.duration}
                          </Badge>
                        </div>
                      </div>
                    </div>

                    <p className="text-sm text-slate-400 leading-relaxed mb-4">
                      {exp.description}
                    </p>

                    {/* Achievements */}
                    <ul className="space-y-1.5 mb-4">
                      {exp.achievements.map(a => (
                        <li key={a} className="flex items-start gap-2 text-xs text-slate-400">
                          <CheckCircle2 size={11} className="text-brand-400 mt-0.5 flex-shrink-0" />
                          {a}
                        </li>
                      ))}
                    </ul>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-1.5 pt-3 border-t border-white/5">
                      {exp.tags.map(tag => (
                        <span key={tag} className="tech-tag">{tag}</span>
                      ))}
                    </div>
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
