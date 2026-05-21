'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { SectionHeading, Badge } from '@/components/ui'
import { ExternalLink, Github, Star } from 'lucide-react'

const categories = ['All', 'SaaS', 'POS', 'API', 'Dashboard']

const projects = [
  {
    id: 1,
    title: 'SaaS Invoice & Billing Platform',
    description: 'Multi-tenant SaaS application for invoice management, subscription billing, and financial reporting. Features Stripe integration, PDF generation, and role-based access control.',
    category: 'SaaS',
    tags: ['Laravel', 'Livewire', 'Stripe', 'MySQL', 'Redis'],
    gradient: 'from-brand-600 to-brand-400',
    emoji: '💳',
    stars: 48,
    featured: true,
    demo: '#',
    github: '#',
    status: 'Live',
  },
  {
    id: 2,
    title: 'POS & Inventory System',
    description: 'Full-featured Point of Sale system with barcode scanning, real-time inventory tracking, supplier management, and detailed analytics dashboard with Chart.js.',
    category: 'POS',
    tags: ['Laravel', 'Vue.js', 'MySQL', 'Barcode.js'],
    gradient: 'from-orange-600 to-amber-400',
    emoji: '🏪',
    stars: 62,
    featured: true,
    demo: '#',
    github: '#',
    status: 'Live',
  },
  {
    id: 3,
    title: 'HR & Attendance Management',
    description: 'Comprehensive HR system with biometric attendance integration, leave management, payroll processing, and department-wise reporting for enterprise clients.',
    category: 'Dashboard',
    tags: ['Laravel', 'Inertia.js', 'React', 'PostgreSQL'],
    gradient: 'from-accent-600 to-purple-400',
    emoji: '👥',
    stars: 35,
    featured: false,
    demo: '#',
    github: '#',
    status: 'Live',
  },
  {
    id: 4,
    title: 'Multi-Restaurant Food Delivery API',
    description: 'Scalable REST API powering a food delivery platform. Handles real-time order tracking, rider assignment, push notifications, and multi-restaurant management.',
    category: 'API',
    tags: ['Laravel', 'Sanctum', 'Pusher', 'Redis', 'Firebase'],
    gradient: 'from-green-600 to-emerald-400',
    emoji: '🍔',
    stars: 91,
    featured: true,
    demo: '#',
    github: '#',
    status: 'Live',
  },
  {
    id: 5,
    title: 'E-Commerce CRUD Platform',
    description: 'Full-stack e-commerce solution with product management, cart system, payment gateway integration, order tracking, and admin panel built with Filament.',
    category: 'SaaS',
    tags: ['Laravel', 'Filament', 'Alpine.js', 'Tailwind'],
    gradient: 'from-cyan-600 to-blue-400',
    emoji: '🛒',
    stars: 27,
    featured: false,
    demo: '#',
    github: '#',
    status: 'Open Source',
  },
  {
    id: 6,
    title: 'School Management System',
    description: 'Comprehensive school ERP covering student enrollment, timetable generation, grade management, parent portal, and fee collection with detailed reporting.',
    category: 'Dashboard',
    tags: ['Laravel', 'Vue.js', 'MySQL', 'Chart.js'],
    gradient: 'from-pink-600 to-rose-400',
    emoji: '🎓',
    stars: 44,
    featured: false,
    demo: '#',
    github: '#',
    status: 'Live',
  },
]

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('All')

  const filtered = projects.filter(
    (p) => activeCategory === 'All' || p.category === activeCategory
  )

  return (
    <section id="projects" className="section-padding">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          label="// my work"
          title="Featured Projects"
          subtitle="A selection of real-world applications I've designed, built, and shipped."
        />

        {/* Filter tabs */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap gap-2 justify-center mb-12"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-xl text-sm font-mono transition-all duration-200 ${
                activeCategory === cat
                  ? 'bg-gradient-to-r from-brand-500 to-accent-500 text-white shadow-glow'
                  : 'glass-light text-slate-400 hover:text-white border border-white/5'
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Project grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {filtered.map((project, i) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="group glass rounded-2xl overflow-hidden border border-white/5 hover:border-brand-500/20 hover:shadow-glow transition-all duration-300"
              >
                {/* Project preview */}
                <div className={`relative h-40 bg-gradient-to-br ${project.gradient} flex items-center justify-center overflow-hidden`}>
                  <div className="absolute inset-0 bg-black/20" />
                  <span className="relative text-6xl">{project.emoji}</span>
                  {project.featured && (
                    <div className="absolute top-3 left-3 flex items-center gap-1 px-2 py-1 rounded-lg bg-black/40 backdrop-blur-sm">
                      <Star size={10} className="text-yellow-400 fill-yellow-400" />
                      <span className="text-yellow-400 text-xs font-mono">Featured</span>
                    </div>
                  )}
                  <div className="absolute top-3 right-3 px-2 py-1 rounded-lg bg-black/40 backdrop-blur-sm">
                    <span className="text-green-400 text-xs font-mono">{project.status}</span>
                  </div>
                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
                    <a
                      href={project.demo}
                      className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur-sm border border-white/30 flex items-center justify-center text-white hover:bg-brand-500 transition-all"
                      aria-label="Live demo"
                    >
                      <ExternalLink size={16} />
                    </a>
                    <a
                      href={project.github}
                      className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur-sm border border-white/30 flex items-center justify-center text-white hover:bg-brand-500 transition-all"
                      aria-label="GitHub"
                    >
                      <Github size={16} />
                    </a>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <h3 className="font-display font-bold text-white text-base leading-snug group-hover:text-brand-400 transition-colors">
                      {project.title}
                    </h3>
                    <div className="flex items-center gap-1 flex-shrink-0">
                      <Star size={12} className="text-yellow-400 fill-yellow-400" />
                      <span className="text-slate-500 text-xs font-mono">{project.stars}</span>
                    </div>
                  </div>
                  <p className="text-slate-500 text-sm leading-relaxed mb-4 line-clamp-2">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-1 rounded-md bg-surface-600/50 text-slate-400 text-xs font-mono border border-white/5"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Footer */}
                <div className="px-5 pb-5 flex gap-2">
                  <a
                    href={project.demo}
                    className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-gradient-to-r from-brand-500 to-accent-500 text-white text-xs font-semibold hover:shadow-glow hover:scale-105 transition-all duration-200"
                  >
                    <ExternalLink size={12} /> Live Demo
                  </a>
                  <a
                    href={project.github}
                    className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl border border-white/10 text-slate-400 text-xs font-semibold hover:border-brand-500/40 hover:text-white transition-all duration-200"
                  >
                    <Github size={12} /> GitHub
                  </a>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* View more */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-10"
        >
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-3 rounded-xl border border-white/10 text-slate-400 hover:text-white hover:border-brand-500/40 font-semibold text-sm transition-all duration-200"
          >
            <Github size={16} /> View All Projects on GitHub
          </a>
        </motion.div>
      </div>
    </section>
  )
}
