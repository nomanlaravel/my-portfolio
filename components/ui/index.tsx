'use client'

import { motion } from 'framer-motion'
import { clsx } from 'clsx'

// Section Heading
interface SectionHeadingProps {
  eyebrow?: string
  title: string
  highlight?: string
  subtitle?: string
  centered?: boolean
}

export function SectionHeading({ eyebrow, title, highlight, subtitle, centered = true }: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className={clsx('mb-12 md:mb-16', centered && 'text-center')}
    >
      {eyebrow && (
        <span className="inline-block text-xs font-semibold tracking-[0.2em] uppercase text-brand-400 mb-3">
          {eyebrow}
        </span>
      )}
      <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight">
        {title}{' '}
        {highlight && <span className="gradient-text">{highlight}</span>}
      </h2>
      {subtitle && (
        <p className="mt-4 text-slate-400 text-lg max-w-2xl mx-auto leading-relaxed">
          {subtitle}
        </p>
      )}
    </motion.div>
  )
}

// Badge
interface BadgeProps {
  children: React.ReactNode
  variant?: 'brand' | 'accent' | 'surface' | 'green' | 'yellow'
  className?: string
}

export function Badge({ children, variant = 'brand', className }: BadgeProps) {
  const variants = {
    brand: 'bg-brand-900/60 text-brand-300 border-brand-800/60',
    accent: 'bg-accent-600/20 text-accent-400 border-accent-600/30',
    surface: 'bg-surface-600/60 text-slate-300 border-surface-500/60',
    green: 'bg-emerald-900/40 text-emerald-400 border-emerald-800/50',
    yellow: 'bg-yellow-900/40 text-yellow-400 border-yellow-800/50',
  }

  return (
    <span className={clsx(
      'inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-medium border',
      variants[variant],
      className
    )}>
      {children}
    </span>
  )
}

// GradientButton
interface GradientButtonProps {
  children: React.ReactNode
  href?: string
  onClick?: () => void
  variant?: 'primary' | 'outline' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  className?: string
  target?: string
  rel?: string
  type?: 'button' | 'submit' | 'reset'
  disabled?: boolean
}

export function GradientButton({
  children,
  href,
  onClick,
  variant = 'primary',
  size = 'md',
  className,
  target,
  rel,
  type = 'button',
  disabled,
}: GradientButtonProps) {
  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-sm',
    lg: 'px-8 py-4 text-base',
  }

  const base = clsx(
    'inline-flex items-center gap-2 font-semibold rounded-xl transition-all duration-200 focus-visible:outline-2 focus-visible:outline-brand-400',
    sizes[size],
    disabled && 'opacity-60 cursor-not-allowed',
    variant === 'primary' && 'bg-gradient-to-r from-brand-600 to-brand-500 text-white hover:from-brand-500 hover:to-brand-400 shadow-lg hover:shadow-brand-600/30 hover:-translate-y-0.5',
    variant === 'outline' && 'border border-brand-600/60 text-brand-400 hover:bg-brand-900/40 hover:border-brand-500',
    variant === 'ghost' && 'text-slate-300 hover:text-white hover:bg-surface-600/40',
    className
  )

  if (href) {
    return (
      <a href={href} className={base} target={target} rel={rel}>
        {children}
      </a>
    )
  }

  return (
    <button onClick={onClick} className={base} type={type} disabled={disabled}>
      {children}
    </button>
  )
}

// GlassCard
interface GlassCardProps {
  children: React.ReactNode
  className?: string
  hover?: boolean
  glow?: boolean
}

export function GlassCard({ children, className, hover = false, glow = false }: GlassCardProps) {
  return (
    <div className={clsx(
      'glass rounded-2xl p-6',
      hover && 'project-card cursor-pointer',
      glow && 'hover:glow-brand',
      className
    )}>
      {children}
    </div>
  )
}

// AnimatedCounter
interface AnimatedCounterProps {
  value: number
  suffix?: string
  duration?: number
}

export function AnimatedCounter({ value, suffix = '', duration = 2 }: AnimatedCounterProps) {
  return (
    <motion.span
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
    >
      <motion.span
        initial={{ count: 0 } as { count: number }}
        whileInView={{ count: value } as { count: number }}
        viewport={{ once: true }}
        transition={{ duration, ease: 'easeOut' }}
      >
        {value}
      </motion.span>
      {suffix}
    </motion.span>
  )
}
