'use client'

import { motion } from 'framer-motion'
import { clsx } from 'clsx'

// Section heading with gradient accent line
export function SectionHeading({ label, title, subtitle }: {
  label: string
  title: string
  subtitle?: string
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="text-center mb-16"
    >
      <span className="inline-block font-mono text-brand-400 text-sm tracking-widest uppercase mb-3">
        {label}
      </span>
      <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-4">
        {title}
      </h2>
      {subtitle && (
        <p className="text-slate-400 max-w-xl mx-auto text-lg">{subtitle}</p>
      )}
      <div className="mt-5 flex items-center justify-center gap-2">
        <div className="h-px w-12 bg-brand-500" />
        <div className="h-1.5 w-1.5 rounded-full bg-brand-400" />
        <div className="h-px w-32 bg-gradient-to-r from-brand-500 to-accent-500" />
        <div className="h-1.5 w-1.5 rounded-full bg-accent-400" />
        <div className="h-px w-12 bg-accent-500" />
      </div>
    </motion.div>
  )
}

// Badge pill
export function Badge({ children, color = 'teal' }: { children: React.ReactNode; color?: 'teal' | 'purple' | 'orange' }) {
  const colors = {
    teal: 'bg-brand-500/10 text-brand-400 border-brand-500/20',
    purple: 'bg-accent-500/10 text-accent-400 border-accent-500/20',
    orange: 'bg-orange-500/10 text-orange-400 border-orange-500/20',
  }
  return (
    <span className={clsx('inline-block px-3 py-1 rounded-full text-xs font-mono border font-medium', colors[color])}>
      {children}
    </span>
  )
}

// Gradient button
export function GradientButton({
  children,
  href,
  onClick,
  variant = 'primary',
  className,
  type,
}: {
  children: React.ReactNode
  href?: string
  onClick?: () => void
  variant?: 'primary' | 'outline'
  className?: string
  type?: 'button' | 'submit'
}) {
  const base = 'inline-flex items-center gap-2 px-6 py-3 rounded-lg font-display font-semibold text-sm transition-all duration-300'
  const primary = 'bg-gradient-to-r from-brand-500 to-accent-500 text-white hover:shadow-glow hover:scale-105 active:scale-95'
  const outline = 'border border-brand-500/40 text-brand-400 hover:border-brand-400 hover:bg-brand-500/10 hover:scale-105'

  const cls = clsx(base, variant === 'primary' ? primary : outline, className)

  if (href) return <a href={href} className={cls} target="_blank" rel="noopener noreferrer">{children}</a>
  return <button type={type || 'button'} onClick={onClick} className={cls}>{children}</button>
}

// Glass card
export function GlassCard({ children, className, hover = true }: {
  children: React.ReactNode
  className?: string
  hover?: boolean
}) {
  return (
    <div className={clsx(
      'glass rounded-2xl p-6',
      hover && 'hover:border-brand-500/20 hover:shadow-glow transition-all duration-300',
      className
    )}>
      {children}
    </div>
  )
}
