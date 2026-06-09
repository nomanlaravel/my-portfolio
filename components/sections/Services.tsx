'use client'

import { motion } from 'framer-motion'
import {
  Code2, Database, Smartphone, Globe, Shield, Zap,
  Building2, ShoppingCart, ArrowRight
} from 'lucide-react'
import { SectionHeading, GlassCard, GradientButton } from '@/components/ui'

const services = [
  {
    icon: Code2,
    title: 'Laravel Development',
    description: 'Full-stack web application development using Laravel framework with clean architecture, MVC patterns, and best practices.',
    gradient: 'from-brand-600 to-brand-400',
    highlights: ['Custom web apps', 'Admin panels', 'SaaS platforms'],
  },
  {
    icon: Zap,
    title: 'REST API Development',
    description: 'Designing and building secure, well-documented REST APIs for mobile apps, third-party integrations, and real-time features.',
    gradient: 'from-yellow-600 to-orange-400',
    highlights: ['Authentication APIs', 'Mobile backends', 'Real-time APIs'],
  },
  {
    icon: Database,
    title: 'Database Architecture',
    description: 'Designing normalized MySQL databases with relationships, query optimization, indexing, and migration strategies.',
    gradient: 'from-emerald-600 to-teal-400',
    highlights: ['MySQL design', 'Query optimization', 'Data migrations'],
  },
  {
    icon: ShoppingCart,
    title: 'POS Systems',
    description: 'Complete Point of Sale solutions with inventory, invoicing, customer management, and business reporting.',
    gradient: 'from-brand-700 to-brand-500',
    highlights: ['Inventory control', 'Invoice generation', 'Sales reports'],
  },
  {
    icon: Building2,
    title: 'ERP Solutions',
    description: 'Enterprise Resource Planning systems with HR, payroll, attendance, and departmental workflow management.',
    gradient: 'from-accent-700 to-accent-500',
    highlights: ['HR management', 'Payroll systems', 'Reporting'],
  },
  {
    icon: Smartphone,
    title: 'Mobile App Integration',
    description: 'Building Laravel backends and REST APIs specifically designed for iOS and Android mobile app integration.',
    gradient: 'from-pink-700 to-rose-500',
    highlights: ['Mobile APIs', 'Push notifications', 'Real-time sync'],
  },
]

const apiCapabilities = [
  { icon: Shield, title: 'Authentication', desc: 'JWT, Sanctum, OAuth2 token systems' },
  { icon: Smartphone, title: 'Mobile Integration', desc: 'iOS & Android backend APIs' },
  { icon: Zap, title: 'Real-time Updates', desc: 'WebSockets, live location tracking' },
  { icon: Globe, title: 'Third-party Services', desc: 'Payment gateways, SMS, maps APIs' },
  { icon: Database, title: 'Data APIs', desc: 'CRUD, filtering, pagination, search' },
  { icon: Code2, title: 'Performance', desc: 'Caching, rate limiting, optimization' },
]

export default function Services() {
  return (
    <section id="services" className="section-padding relative">
      <div className="container-custom">
        <SectionHeading
          eyebrow="Services"
          title="What I Can"
          highlight="Build For You"
          subtitle="Specialized in Laravel-based solutions for businesses, startups, and enterprise clients."
        />

        {/* Service cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-16">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.07 }}
              className="glass rounded-2xl p-6 group hover:-translate-y-1 transition-all duration-300"
            >
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${service.gradient} flex items-center justify-center mb-5 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                <service.icon size={22} className="text-white" />
              </div>
              <h3 className="font-semibold text-white mb-2">{service.title}</h3>
              <p className="text-sm text-slate-400 leading-relaxed mb-4">{service.description}</p>
              <div className="space-y-1">
                {service.highlights.map(h => (
                  <div key={h} className="flex items-center gap-2 text-xs text-slate-500">
                    <div className="w-1 h-1 rounded-full bg-brand-500" />
                    {h}
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* API Capabilities spotlight */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass rounded-2xl p-8 lg:p-10"
        >
          <div className="flex flex-col lg:flex-row gap-8 items-start">
            <div className="flex-shrink-0 lg:max-w-xs">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-yellow-600 to-orange-500 flex items-center justify-center">
                  <Zap size={20} className="text-white" />
                </div>
                <div>
                  <p className="text-xs text-slate-500 uppercase tracking-widest font-semibold">Specialty</p>
                  <h3 className="text-xl font-bold text-white">REST API Expertise</h3>
                </div>
              </div>
              <p className="text-slate-400 text-sm leading-relaxed mb-6">
                From authentication systems to real-time location APIs, I build performant and secure APIs that power mobile apps, web platforms, and third-party integrations.
              </p>
              <GradientButton href="#contact" size="sm">
                Discuss Your Project <ArrowRight size={14} />
              </GradientButton>
            </div>

            <div className="flex-1 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {apiCapabilities.map((cap, i) => (
                <motion.div
                  key={cap.title}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: i * 0.06 }}
                  className="flex items-start gap-3 p-4 rounded-xl bg-surface-700/40 border border-white/5 hover:border-brand-800/50 hover:bg-brand-900/20 transition-colors"
                >
                  <div className="w-8 h-8 rounded-lg bg-yellow-900/30 flex items-center justify-center flex-shrink-0">
                    <cap.icon size={15} className="text-yellow-400" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-white">{cap.title}</p>
                    <p className="text-xs text-slate-500 mt-0.5">{cap.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* CTA Banner */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-6 rounded-2xl overflow-hidden relative"
          style={{
            background: 'linear-gradient(135deg, rgba(13, 148, 136, 0.3) 0%, rgba(124, 58, 237, 0.3) 100%)',
            border: '1px solid rgba(20, 184, 166, 0.2)',
          }}
        >
          <div className="px-8 py-10 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-2xl font-bold text-white mb-2">Ready to build something great?</h3>
              <p className="text-slate-400">Let's discuss your project and turn your ideas into production-ready software.</p>
            </div>
            <div className="flex gap-3 flex-shrink-0">
              <GradientButton href="#contact" size="lg">
                Start a Project <ArrowRight size={16} />
              </GradientButton>
              <GradientButton href="https://www.linkedin.com/in/noman-hussain-7783362b8/" variant="outline" size="lg" target="_blank" rel="noopener noreferrer">
                LinkedIn
              </GradientButton>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
