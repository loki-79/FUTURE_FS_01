'use client'
import { useState } from 'react'

export default function ContactSection() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e: React.MouseEvent) => {
    e.preventDefault()
    setStatus('loading')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (!res.ok) throw new Error()
      setStatus('success')
      setForm({ name: '', email: '', subject: '', message: '' })
    } catch {
      setStatus('error')
    }
  }

  const inputClass = `w-full bg-dim/60 border border-accent/10 text-paper font-body text-sm px-4 py-3 
    focus:outline-none focus:border-accent/40 transition-colors placeholder:text-paper/20`

  return (
    <section id="contact" className="py-24 border-t border-accent/10">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16">
          {/* Left */}
          <div>
            <div className="font-mono text-xs text-accent/60 tracking-widest mb-4">04 / CONTACT</div>
            <h2 className="font-display text-4xl md:text-5xl text-paper mb-6">
              Let's build<br />something together
            </h2>
            <p className="font-body text-paper/50 leading-relaxed mb-8">
              Whether you need a website or a model to build, or just want
              to talk machine learning — I'd love to hear from you.
            </p>
            <div className="space-y-3">
              <div className="font-mono text-xs text-paper/30">RESPONSE TIME</div>
              <div className="font-body text-paper/60">Usually within 24 hours</div>
              <div className="font-mono text-xs text-paper/30 mt-4">EMAIL</div>
              <a href="mailto:alex@example.com" className="font-body text-accent hover:text-accent/70 transition-colors">
                lokeshthota00@gmail.com
              </a>
            </div>
          </div>

          {/* Right: form */}
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Your name"
                className={inputClass}
              />
              <input
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                placeholder="Email address"
                className={inputClass}
              />
            </div>
            <input
              name="subject"
              value={form.subject}
              onChange={handleChange}
              placeholder="Subject"
              className={inputClass}
            />
            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              placeholder="Tell me about your project..."
              rows={6}
              className={inputClass + ' resize-none'}
            />

            <button
              onClick={handleSubmit}
              disabled={status === 'loading'}
              className="w-full font-mono text-sm py-4 bg-accent text-ink hover:bg-accent/90 
                disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {status === 'loading' ? 'Sending...' : 'Send Message →'}
            </button>

            {status === 'success' && (
              <p className="font-mono text-xs text-accent text-center">
                ✓ Message sent! I'll be in touch soon.
              </p>
            )}
            {status === 'error' && (
              <p className="font-mono text-xs text-red-400 text-center">
                Something went wrong. Try emailing me directly.
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
