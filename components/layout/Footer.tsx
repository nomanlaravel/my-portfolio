import { Github, Linkedin, Mail, MessageCircle } from 'lucide-react'

const socials = [
  { icon: Github, href: 'https://github.com/', label: 'GitHub' },
  { icon: Linkedin, href: 'https://linkedin.com/in/', label: 'LinkedIn' },
  { icon: Mail, href: 'mailto:nomanhussain.bs@gmail.com', label: 'Email' },
  { icon: MessageCircle, href: 'https://wa.me/923105203057', label: 'WhatsApp' },
]

export default function Footer() {
  return (
    <footer className="border-t border-surface-600 bg-surface-800/50 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-gray-400 text-sm">
          © {new Date().getFullYear()} <span className="text-brand-400 font-semibold">Noman Hussain</span>. All rights reserved.
        </p>

        <div className="flex items-center gap-4">
          {socials.map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="p-2 rounded-lg text-gray-400 hover:text-brand-400 hover:bg-surface-600 transition-all"
            >
              <Icon size={18} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}
