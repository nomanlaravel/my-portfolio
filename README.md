# Noman Hussain — Laravel Developer Portfolio

A premium, production-ready developer portfolio built with **Next.js 14**, **Tailwind CSS**, and **Framer Motion**.

---

## ✨ Features

- **Dark modern UI** with glassmorphism cards, gradient accents, and ambient glow effects
- **Animated typing effect** in the hero section (cycles through developer roles)
- **Framer Motion** page animations, scroll-triggered reveals, and hover micro-interactions
- **Dark/Light mode toggle** with localStorage persistence
- **Fully responsive** — mobile-first, looks great on all screen sizes
- **SEO optimized** meta tags and OpenGraph data
- **Project filtering** by category with animated transitions
- **Contact form** with loading state and success feedback
- **Smooth scrolling** with active nav link tracking
- **Performance optimized** — minimal bundle, lazy loading

---

## 🗂️ Folder Structure

```
portfolio/
├── app/
│   ├── globals.css          # Global styles, CSS variables, custom utilities
│   ├── layout.tsx           # Root layout with SEO metadata
│   └── page.tsx             # Main page assembling all sections
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx       # Sticky navbar with mobile menu + theme toggle
│   │   └── Footer.tsx       # Footer with social links
│   ├── sections/
│   │   ├── Hero.tsx         # Hero with typing animation + code card
│   │   ├── About.tsx        # Bio, tech stack, info cards
│   │   ├── Skills.tsx       # Animated progress bars + tool badges
│   │   ├── Projects.tsx     # Filterable project cards with hover effects
│   │   ├── Services.tsx     # Service cards with CTA banner
│   │   ├── Experience.tsx   # Timeline with alternating layout
│   │   └── Contact.tsx      # Contact form + WhatsApp + socials
│   └── ui/
│       ├── index.tsx        # Reusable: SectionHeading, Badge, GradientButton, GlassCard
│       └── ThemeProvider.tsx # Dark/light mode context
├── public/
│   └── resume.pdf           # Place your resume PDF here
├── next.config.js
├── tailwind.config.js
├── postcss.config.js
└── tsconfig.json
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18.17+ 
- npm or yarn

### Installation

```bash
# 1. Clone or extract the project
cd portfolio

# 2. Install dependencies
npm install

# 3. Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🎨 Customization

### 1. Update Personal Info
Search for `Noman Hussain` in the codebase and replace with your name.

**Key files to update:**
- `app/layout.tsx` — SEO metadata (title, description, keywords)
- `components/sections/Hero.tsx` — Name, bio, social links, stats
- `components/sections/About.tsx` — Bio text, location, education, tech stack
- `components/sections/Experience.tsx` — Work history
- `components/sections/Contact.tsx` — Email, WhatsApp number, social links
- `components/layout/Navbar.tsx` — Logo name
- `components/layout/Footer.tsx` — Social links, name

### 2. Add Your Projects
Edit `components/sections/Projects.tsx` — modify the `projects` array:

```typescript
const projects = [
  {
    id: 1,
    title: 'Your Project Name',
    description: 'Brief description...',
    category: 'SaaS', // All | SaaS | POS | API | Dashboard
    tags: ['Laravel', 'MySQL'],
    gradient: 'from-brand-600 to-brand-400',
    emoji: '🚀',
    stars: 42,
    featured: true,
    demo: 'https://your-demo.com',
    github: 'https://github.com/yourrepo',
    status: 'Live',
  },
  // ...
]
```

### 3. Update WhatsApp Link
In `components/sections/Contact.tsx`:
```typescript
href="https://wa.me/923001234567"  // Replace with your number
```

### 4. Add Resume PDF
Place your `resume.pdf` in the `/public` folder.

### 5. Change Color Scheme
Edit `tailwind.config.js` — modify the `brand` color palette:
```javascript
brand: {
  400: '#2dd4bf', // Main accent
  500: '#14b8a6', // Primary
  // ...
}
```

---

## 📦 Build for Production

```bash
npm run build
npm start
```

---

## ☁️ Deploy to Vercel (Recommended)

### Option A — Vercel CLI

```bash
npm install -g vercel
vercel login
vercel
# Follow prompts, select Next.js preset
vercel --prod
```

### Option B — GitHub + Vercel Dashboard

1. Push code to a GitHub repository
2. Go to [vercel.com](https://vercel.com) → New Project
3. Import your repository
4. Vercel auto-detects Next.js — click **Deploy**
5. Your portfolio is live in ~60 seconds

### Environment Variables
No environment variables required for the basic setup.

If you add a backend for the contact form (e.g., Resend, EmailJS):
```
NEXT_PUBLIC_EMAILJS_SERVICE_ID=your_service_id
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=your_template_id
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=your_public_key
```

---

## 📧 Setting Up the Contact Form

The form currently simulates a submission. To make it functional:

### Option 1: Resend (Recommended)
```bash
npm install resend
```

Create `app/api/contact/route.ts`:
```typescript
import { Resend } from 'resend'
const resend = new Resend(process.env.RESEND_API_KEY)

export async function POST(req: Request) {
  const { name, email, subject, message } = await req.json()
  await resend.emails.send({
    from: 'portfolio@yourdomain.com',
    to: 'your@email.com',
    subject: `Portfolio Contact: ${subject}`,
    html: `<p>From: ${name} (${email})</p><p>${message}</p>`,
  })
  return Response.json({ success: true })
}
```

### Option 2: Formspree
Replace the form `onSubmit` in `Contact.tsx`:
```typescript
const res = await fetch('https://formspree.io/f/YOUR_ID', {
  method: 'POST',
  body: JSON.stringify(form),
  headers: { 'Content-Type': 'application/json' },
})
```

---

## 🔧 Tech Stack

| Technology | Version | Purpose |
|------------|---------|---------|
| Next.js | 14.2.5 | React framework with App Router |
| TypeScript | 5.x | Type safety |
| Tailwind CSS | 3.4.x | Utility-first styling |
| Framer Motion | 11.x | Animations |
| Lucide React | 0.408 | Icons |

---

## 📄 License

MIT License — free to use for personal and commercial projects.

---

**Made with ❤️ using Next.js + Tailwind CSS**
