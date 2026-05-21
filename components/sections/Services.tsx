'use client'

import { motion } from 'framer-motion'
import { SectionHeading } from '@/components/ui'
import { Globe, Code, LayoutDashboard, Bug, Database, Smartphone } from 'lucide-react'

const services = [
  {
    icon: Globe,
    title: 'Web Application Development',
    description: 'End-to-end web apps with Laravel & PHP. From architecture design to deployment, I handle the complete development lifecycle with a focus on performance and scalability.',
    gradient: 'from-brand-500 to-brand-400',
    tags: ['Laravel', 'PHP', 'MySQL', 'Redis'],
    cta: 'Most Popular',
  },
  {
    icon: Code,
    title: 'REST API Development',
    description: 'Secure, well-documented RESTful APIs that power mobile apps, SaaS platforms, and third-party integrations. OpenAPI/Swagger docs included.',
    gradient: 'from-accent-500 to-purple-400',
    tags: ['REST API', 'Sanctum', 'Passport', 'OAuth2'],
    cta: null,
  },
  {
    icon: LayoutDashboard,
    title: 'Admin Dashboard Development',
    description: 'Feature-rich admin panels with role-based permissions, analytics dashboards, CRUD interfaces, and data exports using Filament or custom solutions.',
    gradient: 'from-orange-500 to-amber-400',
    tags: ['Filament', 'Inertia', 'Charts', 'RBAC'],
    cta: null,
  },
  {
    icon: Database,
    title: 'Database Design & Optimization',
    description: 'Efficient, normalized database schemas. Query optimization, indexing strategies, and performance tuning to ensure your app stays fast under load.',
    gradient: 'from-green-500 to-emerald-400',
    tags: ['MySQL', 'PostgreSQL', 'Query Optimization'],
    cta: null,
  },
  {
    icon: Bug,
    title: 'Bug Fixing & Code Review',
    description: 'Hunting down and squashing bugs in legacy Laravel apps. Code audits, security hardening, and performance profiling with Laravel Telescope.',
    gradient: 'from-red-500 to-pink-400',
    tags: ['Debugging', 'Security', 'Telescope', 'PHPUnit'],
    cta: null,
  },
  {
    icon: Smartphone,
    title: 'API Integration',
    description: 'Seamless integration of third-party services — payment gateways (Stripe, PayPal), SMS, push notifications, social auth, and CRM systems.',
    gradient: 'from-cyan-500 to-blue-400',
    tags: ['Stripe', 'Firebase', 'Twilio', 'OAuth'],
    cta: null,
  },
]

export default function Services() {
  return (
    <section id="services" className="section-padding">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          label="// services"
          title="What I Offer"
          subtitle="Specialized services tailored for startups, SMEs, and enterprise clients."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => {
            const Icon = service.icon
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group relative glass rounded-2xl p-6 border border-white/5 hover:border-brand-500/20 hover:shadow-glow transition-all duration-300 overflow-hidden"
              >
                {/* Background glow on hover */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-5 transition-opacity duration-300 bg-gradient-to-br from-brand-500 to-accent-500 rounded-2xl" />

                {/* Popular badge */}
                {service.cta && (
                  <div className="absolute top-4 right-4 px-2.5 py-1 rounded-full bg-brand-500/20 border border-brand-500/30">
                    <span className="text-brand-400 text-xs font-mono">⭐ {service.cta}</span>
                  </div>
                )}

                <div className={`relative w-12 h-12 rounded-2xl bg-gradient-to-br ${service.gradient} flex items-center justify-center mb-5 shadow-card group-hover:scale-110 transition-transform duration-300`}>
                  <Icon size={22} className="text-white" />
                </div>

                <h3 className="font-display font-bold text-white text-lg mb-3 group-hover:text-brand-400 transition-colors">
                  {service.title}
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-5">
                  {service.description}
                </p>

                <div className="flex flex-wrap gap-1.5">
                  {service.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-1 rounded-md bg-surface-600/50 text-slate-500 text-xs font-mono border border-white/5"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Arrow indicator */}
                <div className="absolute bottom-5 right-5 w-8 h-8 rounded-lg glass-light border border-white/5 flex items-center justify-center text-slate-600 group-hover:text-brand-400 group-hover:border-brand-400/30 transition-all duration-300">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M7 17L17 7M17 7H7M17 7V17" />
                  </svg>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* CTA banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-12 glass rounded-2xl p-8 md:p-10 border border-brand-500/20 bg-gradient-to-r from-brand-500/5 to-accent-500/5 text-center"
        >
          <h3 className="font-display text-2xl md:text-3xl font-bold text-white mb-3">
            Have a project in mind?
          </h3>
          <p className="text-slate-400 mb-6 max-w-lg mx-auto">
            Let's discuss your requirements. I'm available for freelance projects and can start within 48 hours.
          </p>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-gradient-to-r from-brand-500 to-accent-500 text-white font-display font-semibold hover:shadow-glow-lg hover:scale-105 transition-all duration-300"
          >
            Start a Project
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>
        </motion.div>
      </div>
    </section>
  )
}
