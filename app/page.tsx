'use client'

import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import Hero from '@/components/sections/Hero'
import About from '@/components/sections/About'
import Skills from '@/components/sections/Skills'
import Projects from '@/components/sections/Projects'
import Services from '@/components/sections/Services'
import Experience from '@/components/sections/Experience'
import Contact from '@/components/sections/Contact'

export default function Home() {
  return (
    <main className="relative overflow-x-hidden">
      {/* Global ambient background */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        <div className="ambient-blob w-[600px] h-[600px] bg-brand-600 top-[-200px] left-[-200px]" />
        <div className="ambient-blob w-[500px] h-[500px] bg-accent-600 top-[40%] right-[-200px]" />
        <div className="ambient-blob w-[400px] h-[400px] bg-brand-700 bottom-[-100px] left-[30%]" />
      </div>

      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Services />
      <Experience />
      <Contact />
      <Footer />
    </main>
  )
}
