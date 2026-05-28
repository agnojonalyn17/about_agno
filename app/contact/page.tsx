'use client'
import { useState } from 'react'
import Sidebar from '../components/sidebar'
import Link from 'next/link'

const socials = [
  {
    icon: '📧',
    label: 'Email',
    value: 'agnojonalyn@gmail.com',
    href: 'mailto:agnojonalyn@gmail.com',
    color: '#22d3ee',
  },
  {
    icon: '📘',
    label: 'Facebook',
    value: 'facebook.com/agnojonalyn',
    href: 'https://facebook.com/agnojonalyn',
    color: '#06b6d4',
  },
]

const inputStyle = {
  width: '100%',
  padding: '0.75rem 1rem',
  background: 'var(--bg-card2)',
  border: '1px solid var(--border)',
  borderRadius: '10px',
  color: 'var(--text-main)',
  fontSize: '0.9rem',
  outline: 'none',
  fontFamily: 'Inter, sans-serif',
  transition: 'border-color 0.2s',
}

export default function ContactPage() {
  const [form, setForm] = useState({
    name: '', email: '', phone: '', subject: '', message: '',
  })
  const [submitted, setSubmitted] = useState(false)
  const [focused, setFocused] = useState<string | null>(null)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = () => {
    if (!form.name || !form.email || !form.message) return
    setSubmitted(true)
    setForm({ name: '', email: '', phone: '', subject: '', message: '' })
    setTimeout(() => setSubmitted(false), 4000)
  }

  const getBorderColor = (field: string) =>
    focused === field ? 'var(--accent)' : 'var(--border)'

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: 'var(--bg-dark)' }}>

      <Sidebar />

      <main style={{
        marginLeft: '220px',
        flex: 1,
        padding: '3rem',
        display: 'flex',
        flexDirection: 'column',
        gap: '2.5rem',
      }}>

        {/* Page Title */}
        <div>
          <p style={{ color: 'var(--accent)', fontSize: '0.85rem', letterSpacing: '0.2em', marginBottom: '0.4rem' }}>
            GET IN TOUCH
          </p>
          <h1 style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--text-main)' }}>
            Contact <span style={{ color: 'var(--primary-light)' }}>Me</span>
          </h1>
          <div style={{
            width: '60px', height: '4px',
            background: 'linear-gradient(to right, var(--primary), var(--accent))',
            borderRadius: '2px', marginTop: '0.75rem',
          }} />
          <p style={{ color: 'var(--text-muted)', marginTop: '1rem', fontSize: '0.95rem', maxWidth: '500px', lineHeight: 1.7 }}>
            Have a question, project idea, or just want to say hi? Feel free to reach out — I'd love to hear from you!
          </p>
        </div>

        {/* Main Layout */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
          gap: '2rem',
          alignItems: 'start',
        }}>

          {/* Left — Contact Form */}
          <div style={{
            background: 'var(--bg-card)',
            border: '1px solid var(--border)',
            borderRadius: '20px',
            padding: '2rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '1.25rem',
          }}>
            <h2 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--primary-light)', marginBottom: '0.25rem' }}>
              ✉️ Send Me a Message
            </h2>

            {/* Success Message */}
            {submitted && (
              <div style={{
                padding: '0.85rem 1rem',
                background: 'rgba(6,182,212,0.12)',
                border: '1px solid rgba(6,182,212,0.3)',
                borderRadius: '10px',
                color: 'var(--accent)',
                fontSize: '0.875rem',
                fontWeight: 500,
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
              }}>
                ✅ Message sent! I'll get back to you soon.
              </div>
            )}

            {/* Name & Email Row */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                <label style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 500 }}>
                  Full Name <span style={{ color: 'var(--accent)' }}>*</span>
                </label>
                <input
                  name="name"
                  placeholder="name"
                  value={form.name}
                  onChange={handleChange}
                  onFocus={() => setFocused('name')}
                  onBlur={() => setFocused(null)}
                  style={{ ...inputStyle, borderColor: getBorderColor('name') }}
                />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                <label style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 500 }}>
                  Email <span style={{ color: 'var(--accent)' }}>*</span>
                </label>
                <input
                  name="email"
                  type="email"
                  placeholder="youremail@email.com"
                  value={form.email}
                  onChange={handleChange}
                  onFocus={() => setFocused('email')}
                  onBlur={() => setFocused(null)}
                  style={{ ...inputStyle, borderColor: getBorderColor('email') }}
                />
              </div>
            </div>

            {/* Phone & Subject Row */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                <label style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 500 }}>
                  Phone
                </label>
                <input
                  name="phone"
                  type="tel"
                  placeholder="+63 9XX XXX XXXX"
                  value={form.phone}
                  onChange={handleChange}
                  onFocus={() => setFocused('phone')}
                  onBlur={() => setFocused(null)}
                  style={{ ...inputStyle, borderColor: getBorderColor('phone') }}
                />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                <label style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 500 }}>
                  Subject
                </label>
                <input
                  name="subject"
                  placeholder="Project Inquiry"
                  value={form.subject}
                  onChange={handleChange}
                  onFocus={() => setFocused('subject')}
                  onBlur={() => setFocused(null)}
                  style={{ ...inputStyle, borderColor: getBorderColor('subject') }}
                />
              </div>
            </div>

            {/* Message */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
              <label style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 500 }}>
                Message <span style={{ color: 'var(--accent)' }}>*</span>
              </label>
              <textarea
                name="message"
                placeholder="Write your message here..."
                value={form.message}
                onChange={handleChange}
                onFocus={() => setFocused('message')}
                onBlur={() => setFocused(null)}
                rows={5}
                style={{
                  ...inputStyle,
                  borderColor: getBorderColor('message'),
                  resize: 'vertical',
                  minHeight: '120px',
                }}
              />
            </div>

            {/* Submit Button */}
            <button
              onClick={handleSubmit}
              style={{
                padding: '0.8rem',
                background: 'var(--primary)',
                border: 'none',
                borderRadius: '10px',
                color: '#fff',
                fontWeight: 600,
                fontSize: '0.9rem',
                cursor: 'pointer',
                fontFamily: 'Inter, sans-serif',
                boxShadow: '0 4px 20px rgba(14,116,144,0.4)',
                transition: 'transform 0.2s, box-shadow 0.2s',
              }}
              onMouseEnter={e => {
                const el = e.currentTarget as HTMLElement
                el.style.transform = 'translateY(-2px)'
                el.style.boxShadow = '0 8px 24px rgba(14,116,144,0.5)'
              }}
              onMouseLeave={e => {
                const el = e.currentTarget as HTMLElement
                el.style.transform = 'translateY(0)'
                el.style.boxShadow = '0 4px 20px rgba(14,116,144,0.4)'
              }}
            >
              🚀 Send Message
            </button>

            <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textAlign: 'center' }}>
              Fields marked with <span style={{ color: 'var(--accent)' }}>*</span> are required
            </p>
          </div>

          {/* Right — Social Links + Info */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>

            {/* Availability badge */}
            <div style={{
              background: 'linear-gradient(135deg, rgba(14,116,144,0.2), rgba(6,182,212,0.05))',
              border: '1px solid rgba(34,211,238,0.2)',
              borderRadius: '16px',
              padding: '1.5rem',
              display: 'flex',
              alignItems: 'center',
              gap: '1rem',
            }}>
              <span style={{ fontSize: '2rem' }}>🟢</span>
              <div>
                <p style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--text-main)', marginBottom: '0.2rem' }}>
                  Available for Opportunities
                </p>
                <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>
                  I'm open to internships, freelance projects, and collaborations. Let's build something great!
                </p>
              </div>
            </div>

            {/* Social Cards */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <h2 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--primary-light)', marginBottom: '0.25rem' }}>
                🌐 Find Me Online
              </h2>
              {socials.map(s => (
                <Link
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '1rem',
                    padding: '1rem 1.25rem',
                    background: 'var(--bg-card)',
                    border: '1px solid var(--border)',
                    borderRadius: '14px',
                    textDecoration: 'none',
                    transition: 'transform 0.2s, box-shadow 0.2s, border-color 0.2s',
                  }}
                  onMouseEnter={e => {
                    const el = e.currentTarget as HTMLElement
                    el.style.transform = 'translateX(6px)'
                    el.style.boxShadow = `0 4px 20px ${s.color}22`
                    el.style.borderColor = `${s.color}66`
                  }}
                  onMouseLeave={e => {
                    const el = e.currentTarget as HTMLElement
                    el.style.transform = 'translateX(0)'
                    el.style.boxShadow = 'none'
                    el.style.borderColor = 'var(--border)'
                  }}
                >
                  {/* Icon */}
                  <div style={{
                    width: '42px', height: '42px',
                    borderRadius: '10px',
                    background: `${s.color}18`,
                    border: `1px solid ${s.color}44`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '1.2rem',
                    flexShrink: 0,
                  }}>
                    {s.icon}
                  </div>

                  {/* Info */}
                  <div style={{ flex: 1 }}>
                    <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginBottom: '0.15rem' }}>
                      {s.label}
                    </p>
                    <p style={{ fontSize: '0.88rem', color: 'var(--text-main)', fontWeight: 500 }}>
                      {s.value}
                    </p>
                  </div>
                <a>
                  {/* Arrow */}
                  <span style={{ color: s.color, fontSize: '1rem' }}>→</span>
                </a>
                </Link>
              ))}
            </div>

            {/* Response time note */}
            <div style={{
              background: 'var(--bg-card)',
              border: '1px solid var(--border)',
              borderRadius: '14px',
              padding: '1.25rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem',
            }}>
              <span style={{ fontSize: '1.5rem' }}>⚡</span>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>
                I typically respond within <strong style={{ color: 'var(--text-main)' }}>24–48 hours</strong>. For urgent matters, reach me directly via email.
              </p>
            </div>

          </div>
        </div>

      </main>
    </div>
  )
}