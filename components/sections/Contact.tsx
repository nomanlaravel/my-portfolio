'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, Github, Linkedin, MessageCircle, Send, CheckCircle2, MapPin, Clock } from 'lucide-react'
import { SectionHeading, GradientButton, GlassCard } from '@/components/ui'

const contactInfo = [
  {
    icon: Mail,
    label: 'Email',
    value: 'nomanhussain.bs@gmail.com',
    href: 'mailto:nomanhussain.bs@gmail.com',
    color: 'text-brand-400',
    bg: 'bg-brand-900/30',
  },
  {
    icon: MessageCircle,
    label: 'WhatsApp',
    value: 'Chat on WhatsApp',
    href: 'https://wa.me/923001234567',
    color: 'text-emerald-400',
    bg: 'bg-emerald-900/20',
  },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    value: 'noman-hussain-7783362b8',
    href: 'https://www.linkedin.com/in/noman-hussain-7783362b8/',
    color: 'text-blue-400',
    bg: 'bg-blue-900/20',
  },
  {
    icon: Github,
    label: 'GitHub',
    value: 'github.com/nomanlaravel',
    href: 'https://github.com/nomanlaravel',
    color: 'text-slate-300',
    bg: 'bg-surface-600/40',
  },
]

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('loading')
    // Simulate submission
    await new Promise(r => setTimeout(r, 1500))
    setStatus('success')
    setForm({ name: '', email: '', subject: '', message: '' })
    setTimeout(() => setStatus('idle'), 5000)
  }

  const inputClass = `w-full bg-surface-700/50 border border-white/8 rounded-xl px-4 py-3 text-sm text-white placeholder:text-slate-600
    focus:outline-none focus:ring-2 focus:ring-brand-500/50 focus:border-brand-600/50 transition-all duration-200`

  return (
    <section id="contact" className="section-padding relative">
      <div className="container-custom">
        <SectionHeading
          eyebrow="Contact"
          title="Let's Work"
          highlight="Together"
          subtitle="Have a project in mind? I'd love to hear about it. Send me a message and let's discuss."
        />

        <div className="grid lg:grid-cols-5 gap-8">
          {/* Left — contact info */}
          <div className="lg:col-span-2 space-y-4">
            {/* Availability card */}
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="glass rounded-2xl p-6"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-3 h-3 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-sm font-medium text-white">Available for Work</span>
              </div>
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-sm text-slate-400">
                  <MapPin size={14} className="text-brand-400" />
                  Pakistan (Remote / On-site)
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-400">
                  <Clock size={14} className="text-brand-400" />
                  Response within 24 hours
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-400">
                  <CheckCircle2 size={14} className="text-emerald-400" />
                  Open to freelance & full-time
                </div>
              </div>
            </motion.div>

            {/* Contact links */}
            {contactInfo.map((item, i) => (
              <motion.a
                key={item.label}
                href={item.href}
                target={item.href.startsWith('http') ? '_blank' : undefined}
                rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.07 }}
                className="flex items-center gap-4 glass rounded-xl p-4 hover:-translate-y-0.5 hover:border-white/10 transition-all duration-200 group"
              >
                <div className={`w-10 h-10 rounded-xl ${item.bg} flex items-center justify-center flex-shrink-0`}>
                  <item.icon size={18} className={item.color} />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-slate-500">{item.label}</p>
                  <p className="text-sm font-medium text-white truncate group-hover:text-brand-300 transition-colors">
                    {item.value}
                  </p>
                </div>
              </motion.a>
            ))}
          </div>

          {/* Right — form */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-3"
          >
            <div className="glass rounded-2xl p-8">
              <h3 className="font-bold text-white text-lg mb-6">Send a Message</h3>

              {status === 'success' ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center py-12 text-center"
                >
                  <div className="w-16 h-16 rounded-full bg-emerald-900/30 flex items-center justify-center mb-4">
                    <CheckCircle2 size={32} className="text-emerald-400" />
                  </div>
                  <h4 className="text-xl font-bold text-white mb-2">Message Sent!</h4>
                  <p className="text-slate-400">Thanks for reaching out. I'll get back to you within 24 hours.</p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-medium text-slate-400 block mb-1.5">Your Name</label>
                      <input
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="John Doe"
                        required
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label className="text-xs font-medium text-slate-400 block mb-1.5">Email Address</label>
                      <input
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="john@example.com"
                        required
                        className={inputClass}
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-xs font-medium text-slate-400 block mb-1.5">Subject</label>
                    <input
                      type="text"
                      name="subject"
                      value={form.subject}
                      onChange={handleChange}
                      placeholder="Project Inquiry / Collaboration"
                      required
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className="text-xs font-medium text-slate-400 block mb-1.5">Message</label>
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Tell me about your project, timeline, and budget..."
                      required
                      rows={5}
                      className={`${inputClass} resize-none`}
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={status === 'loading'}
                    className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl bg-gradient-to-r from-brand-600 to-brand-500 hover:from-brand-500 hover:to-brand-400 text-white font-semibold text-sm transition-all duration-200 shadow-lg hover:shadow-brand-600/30 disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {status === 'loading' ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send size={16} /> Send Message
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
