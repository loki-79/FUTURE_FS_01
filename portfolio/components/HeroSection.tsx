'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'

const roles = ['Full Stack Web Dev', 'ML Engineer', 'AI Researcher', 'Python Developer']

export default function HeroSection() {
  const [roleIndex, setRoleIndex] = useState(0)
  const [displayed, setDisplayed] = useState('')
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const current = roles[roleIndex]
    let timeout: ReturnType<typeof setTimeout>

    if (!deleting && displayed.length < current.length) {
      timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 80)
    } else if (!deleting && displayed.length === current.length) {
      timeout = setTimeout(() => setDeleting(true), 2000)
    } else if (deleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 40)
    } else if (deleting && displayed.length === 0) {
      setDeleting(false)
      setRoleIndex((i) => (i + 1) % roles.length)
    }

    return () => clearTimeout(timeout)
  }, [displayed, deleting, roleIndex])

  return (
    <section className="min-h-screen flex items-center relative overflow-hidden">
      {/* Decorative accent orbs */}
      <div className="absolute top-1/4 right-1/4 w-96 h-96 rounded-full bg-accent/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/3 w-64 h-64 rounded-full bg-accent/3 blur-2xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 pt-24 pb-16 w-full">
        {/* Terminal prompt line */}
        <div className="font-mono text-xs text-accent/50 mb-8 flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-accent/40 animate-pulse" />
          lokesh@portfolio:~$
        </div>

        {/* Main heading */}
        <h1 className="font-display text-6xl md:text-8xl lg:text-9xl leading-none mb-6">
          <span className="block text-paper/20 text-2xl md:text-3xl font-mono tracking-widest mb-4">
            Hello, I'm
          </span>
          <span className="block text-paper">Thota Lokesh</span>
        </h1>

        {/* Typewriter role */}
        <div className="font-mono text-xl md:text-2xl text-accent mb-8 h-8 flex items-center">
          &gt; {displayed}<span className="animate-blink ml-0.5">_</span>
        </div>

        {/* Short bio */}
        <p className="font-body text-paper/50 text-lg max-w-xl leading-relaxed mb-12">
          I build Websites that make businesses to grow — from scalable web technologies that ship to production. Currently open to new opportunities.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-4">
          <Link
            href="/projects"
            className="font-mono text-sm px-8 py-4 bg-accent text-ink hover:bg-accent/90 transition-colors text-center"
          >
            View Projects →
          </Link>
          <a
            href="/resume.pdf"
            className="font-mono text-sm px-8 py-4 border border-paper/20 text-paper/60 hover:border-accent hover:text-accent transition-all text-center"
          >
            Download Resume
          </a>
        </div>

        {/* Stats row */}

      </div>
    </section>
  )
}
