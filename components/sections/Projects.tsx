'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ExternalLink, Github, Star, ShoppingCart, Building2,
  Bus, Code2, BarChart3, CheckCircle2, Zap, Shield, Bell, MapPin, Users
} from 'lucide-react'
import { SectionHeading, Badge, GradientButton } from '@/components/ui'

type Category = 'All' | 'POS' | 'ERP' | 'Transport' | 'API'

const categories: Category[] = ['All', 'POS', 'ERP', 'Transport', 'API']

const projects = [
  {
    id: 1,
    title: 'POS Management System',
    category: 'POS' as Category,
    description: 'A complete Point of Sale system for inventory management, sales tracking, invoice generation, customer management, and detailed reporting dashboards.',
    emoji: '🛒',
    icon: ShoppingCart,
    gradient: 'from-brand-700 to-brand-500',
    accentColor: 'text-brand-400',
    accentBg: 'bg-brand-900/40',
    tags: ['Laravel', 'MySQL', 'Bootstrap', 'jQuery', 'AJAX'],
    status: 'Live',
    stars: 18,
    featured: true,
    demo: '#',
    github: 'https://github.com/nomanlaravel',
    features: [
      'Real-time inventory tracking',
      'Invoice & receipt generation',
      'Customer management & history',
      'Sales analytics dashboard',
      'Multi-payment method support',
      'Low-stock alerts & notifications',
    ],
    screenshots: [
      { label: 'Dashboard', color: 'from-brand-900 to-surface-800', icon: BarChart3 },
      { label: 'Invoice', color: 'from-surface-800 to-brand-900', icon: ShoppingCart },
      { label: 'Inventory', color: 'from-brand-800 to-surface-900', icon: CheckCircle2 },
    ],
  },
  {
    id: 2,
    title: 'ERP Management System',
    category: 'ERP' as Category,
    description: 'Enterprise Resource Planning system with modules for employee management, attendance tracking, reporting, workflow automation, and multi-department administration.',
    emoji: '🏢',
    icon: Building2,
    gradient: 'from-accent-700 to-accent-500',
    accentColor: 'text-accent-400',
    accentBg: 'bg-accent-600/10',
    tags: ['Laravel', 'MySQL', 'Vue.js', 'REST API', 'Bootstrap'],
    status: 'Live',
    stars: 24,
    featured: true,
    demo: '#',
    github: 'https://github.com/nomanlaravel',
    features: [
      'Employee management & profiles',
      'Attendance & leave tracking',
      'Payroll & salary processing',
      'Department workflow automation',
      'Report generation & export',
      'Role-based access control',
    ],
    screenshots: [
      { label: 'HR Module', color: 'from-accent-900 to-surface-800', icon: Users },
      { label: 'Reports', color: 'from-surface-800 to-accent-900', icon: BarChart3 },
      { label: 'Payroll', color: 'from-accent-800 to-surface-900', icon: CheckCircle2 },
    ],
  },
  {
    id: 3,
    title: 'Pick & Drop Management System',
    category: 'Transport' as Category,
    description: 'A school transportation platform enabling real-time student tracking, parent notifications, attendance monitoring, and secure pickup/drop-off management.',
    emoji: '🚌',
    icon: Bus,
    gradient: 'from-emerald-700 to-emerald-500',
    accentColor: 'text-emerald-400',
    accentBg: 'bg-emerald-900/20',
    tags: ['Laravel', 'MySQL', 'REST API', 'Real-time', 'Bootstrap'],
    status: 'Live',
    stars: 15,
    featured: true,
    demo: '#',
    github: 'https://github.com/nomanlaravel',
    features: [
      'Real-time GPS tracking',
      'Parent notification system',
      'Student attendance monitoring',
      'Route optimization',
      'Role-based dashboards',
      'Secure pickup verification',
    ],
    screenshots: [
      { label: 'Live Tracking', color: 'from-emerald-900 to-surface-800', icon: MapPin },
      { label: 'Parent App', color: 'from-surface-800 to-emerald-900', icon: Bell },
      { label: 'Admin Panel', color: 'from-emerald-800 to-surface-900', icon: Shield },
    ],
  },
  {
    id: 4,
    title: 'REST API Development',
    category: 'API' as Category,
    description: 'Comprehensive REST API development expertise — from authentication and mobile integrations to real-time updates, third-party services, and performance optimization.',
    emoji: '⚡',
    icon: Code2,
    gradient: 'from-yellow-700 to-orange-500',
    accentColor: 'text-yellow-400',
    accentBg: 'bg-yellow-900/20',
    tags: ['Laravel Sanctum', 'JWT', 'OAuth2', 'Postman', 'OpenAPI'],
    status: 'Available',
    stars: 30,
    featured: true,
    demo: null,
    github: 'https://github.com/nomanlaravel',
    features: [
      'RESTful API architecture',
      'JWT / Sanctum authentication',
      'Mobile app integrations',
      'Real-time location APIs',
      'Third-party service integration',
      'Rate limiting & optimization',
    ],
    screenshots: [
      { label: 'Auth API', color: 'from-yellow-900 to-surface-800', icon: Shield },
      { label: 'Data Flow', color: 'from-surface-800 to-orange-900', icon: Zap },
      { label: 'Docs', color: 'from-orange-800 to-surface-900', icon: Code2 },
    ],
  },
]

function MockScreenshot({ label, color, icon: Icon }: { label: string; color: string; icon: any }) {
  return (
    <div className={`relative rounded-lg overflow-hidden bg-gradient-to-br ${color} border border-white/5 aspect-video flex flex-col`}>
      {/* Fake browser bar */}
      <div className="flex items-center gap-1.5 px-3 py-2 bg-surface-800/80 border-b border-white/5">
        <span className="w-2 h-2 rounded-full bg-red-500/60" />
        <span className="w-2 h-2 rounded-full bg-yellow-500/60" />
        <span className="w-2 h-2 rounded-full bg-green-500/60" />
        <div className="ml-2 flex-1 h-3 rounded-sm bg-surface-600/60 text-[8px] text-slate-500 flex items-center px-2">
          localhost:8000
        </div>
      </div>
      {/* Fake content */}
      <div className="flex-1 p-3 flex flex-col gap-2">
        <div className="flex items-center gap-2">
          <Icon size={12} className="text-white/60" />
          <div className="h-2 w-20 rounded bg-white/10" />
        </div>
        <div className="h-1.5 w-full rounded bg-white/5" />
        <div className="h-1.5 w-3/4 rounded bg-white/5" />
        <div className="grid grid-cols-3 gap-1.5 mt-1">
          {[1, 2, 3].map(i => (
            <div key={i} className="h-8 rounded bg-white/5 border border-white/5" />
          ))}
        </div>
        <div className="h-1.5 w-full rounded bg-white/5" />
        <div className="h-1.5 w-2/3 rounded bg-white/5" />
      </div>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-[10px] text-white/30 font-medium">{label}</span>
      </div>
    </div>
  )
}

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState<Category>('All')

  const filtered = projects.filter(
    p => activeCategory === 'All' || p.category === activeCategory
  )

  return (
    <section id="projects" className="section-padding relative">
      <div className="container-custom">
        <SectionHeading
          eyebrow="Projects"
          title="Work I'm"
          highlight="Proud Of"
          subtitle="Production-ready applications built to solve real business problems."
        />

        {/* Filter tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                activeCategory === cat
                  ? 'bg-brand-600 text-white shadow-lg shadow-brand-600/20'
                  : 'glass text-slate-400 hover:text-white hover:bg-surface-600/40'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Project cards */}
        <div className="grid lg:grid-cols-2 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="glass rounded-2xl overflow-hidden group hover:-translate-y-1 transition-all duration-300 hover:shadow-2xl hover:shadow-black/30"
              >
                {/* Header */}
                <div className={`relative p-6 bg-gradient-to-br ${project.gradient} opacity-90`}>
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <span className="text-3xl">{project.emoji}</span>
                      <div>
                        <h3 className="font-bold text-white text-lg">{project.title}</h3>
                        <div className="flex items-center gap-2 mt-1">
                          <Badge variant={project.status === 'Live' ? 'green' : 'yellow'}>
                            {project.status === 'Live' ? '● Live' : '◆ Available'}
                          </Badge>
                          <span className="flex items-center gap-1 text-white/60 text-xs">
                            <Star size={10} className="fill-white/40" /> {project.stars}
                          </span>
                        </div>
                      </div>
                    </div>
                    <Badge variant="surface" className="text-white/70 border-white/10 bg-white/10">
                      {project.category}
                    </Badge>
                  </div>

                  {/* Mock screenshots */}
                  <div className="grid grid-cols-3 gap-2 mt-5">
                    {project.screenshots.map((ss) => (
                      <MockScreenshot key={ss.label} {...ss} />
                    ))}
                  </div>
                </div>

                {/* Body */}
                <div className="p-6">
                  <p className="text-slate-400 text-sm leading-relaxed mb-4">
                    {project.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {project.tags.map(tag => (
                      <span key={tag} className="tech-tag">{tag}</span>
                    ))}
                  </div>

                  {/* Features */}
                  <div className="mb-5">
                    <p className="text-xs font-semibold tracking-widest uppercase text-slate-500 mb-3">Key Features</p>
                    <div className="grid grid-cols-2 gap-y-1.5 gap-x-3">
                      {project.features.map(f => (
                        <div key={f} className="flex items-start gap-1.5 text-xs text-slate-400">
                          <CheckCircle2 size={11} className={`${project.accentColor} mt-0.5 flex-shrink-0`} />
                          {f}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2 pt-4 border-t border-white/5">
                    {project.demo && (
                      <GradientButton href={project.demo} size="sm" target="_blank" rel="noopener noreferrer">
                        <ExternalLink size={13} /> Live Preview
                      </GradientButton>
                    )}
                    <GradientButton
                      href={project.github}
                      variant="outline"
                      size="sm"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Github size={13} /> GitHub
                    </GradientButton>
                    {!project.demo && (
                      <span className="flex items-center gap-1.5 px-3 py-2 text-xs text-slate-500 glass rounded-xl">
                        <Code2 size={12} /> Service
                      </span>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
