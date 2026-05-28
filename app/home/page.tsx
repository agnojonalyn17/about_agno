'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'

const typingTexts = ['IT Student', 'Playlist Curator', 'Cool Tita.exe']

export default function HomePage() {
  const [displayText, setDisplayText] = useState('')
  const [textIndex, setTextIndex]     = useState(0)
  const [charIndex, setCharIndex]     = useState(0)
  const [deleting, setDeleting]       = useState(false)

  useEffect(() => {
    const current = typingTexts[textIndex]
    const speed   = deleting ? 60 : 100

    const timeout = setTimeout(() => {
      if (!deleting && charIndex < current.length) {
        setDisplayText(current.slice(0, charIndex + 1))
        setCharIndex(c => c + 1)
      } else if (deleting && charIndex > 0) {
        setDisplayText(current.slice(0, charIndex - 1))
        setCharIndex(c => c - 1)
      } else if (!deleting && charIndex === current.length) {
        setTimeout(() => setDeleting(true), 1500)
      } else if (deleting && charIndex === 0) {
        setDeleting(false)
        setTextIndex(i => (i + 1) % typingTexts.length)
      }
    }, speed)

    return () => clearTimeout(timeout)
  }, [charIndex, deleting, textIndex])

  const navLinks = [
    { href: '/about',        label: 'About Me'     },
    { href: '/skills',       label: 'Skills'       },
    { href: '/projects',     label: 'Projects'     },
    { href: '/hobbies',      label: 'Hobbies'      },
    { href: '/education',    label: 'Education'    },
    { href: '/achievements', label: 'Achievements' },
    { href: '/resume',       label: 'Resume'       },
    { href: '/contact',      label: 'Contact'      },
    { href: '/gallery',      label: 'Gallery'      },
  ]

  return (
    <main style={{
      minHeight: '100vh',
      background: 'var(--bg-dark)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      position: 'relative',
      overflow: 'hidden',
    }}>

      {/* Whale blurred background */}
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: 'url(https://images.unsplash.com/photo-1568430462989-44163eb1752f?w=1600)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        filter: 'blur(6px) brightness(0.25)',
        transform: 'scale(1.05)',
        zIndex: 0,
      }} />

      {/* Center Navbar */}
      <nav style={{
        position: 'absolute',
        top: '1.75rem',
        left: '50%',
        transform: 'translateX(-50%)',
        display: 'flex',
        gap: '0.25rem',
        background: 'rgba(14,116,144,0.15)',
        backdropFilter: 'blur(12px)',
        border: '1px solid rgba(34,211,238,0.2)',
        borderRadius: '50px',
        padding: '0.4rem 1rem',
        zIndex: 10,
      }}>
        {navLinks.map(link => (
          <Link key={link.href} href={link.href} style={{
            padding: '0.4rem 0.85rem',
            borderRadius: '50px',
            textDecoration: 'none',
            fontSize: '0.8rem',
            fontWeight: 500,
            color: 'var(--text-muted)',
            transition: 'all 0.2s ease',
            whiteSpace: 'nowrap',
          }}
          onMouseEnter={e => {
            (e.target as HTMLElement).style.color = 'var(--primary-light)'
            ;(e.target as HTMLElement).style.background = 'rgba(34,211,238,0.1)'
          }}
          onMouseLeave={e => {
            (e.target as HTMLElement).style.color = 'var(--text-muted)'
            ;(e.target as HTMLElement).style.background = 'transparent'
          }}>
            {link.label}
          </Link>
        ))}
      </nav>

      {/* Hero Content */}
      <div style={{
        position: 'relative', zIndex: 1,
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', gap: '1.5rem',
        textAlign: 'center', padding: '2rem',
      }}>

        {/* Profile Picture */}
        <div style={{
          width: '130px', height: '130px',
          borderRadius: '50%',
          border: '3px solid var(--accent)',
          overflow: 'hidden',
          boxShadow: '0 0 30px rgba(6,182,212,0.4)',
        }}>
          <img
            src="/profile.jpg"
            alt="Profile"
            style={{ width: '100%', height: '100%', objectFit: 'cover', background: '#1e293b' }}
          />
        </div>

        {/* Name */}
        <div>
          <p style={{ color: 'var(--accent)', fontSize: '0.9rem', letterSpacing: '0.2em', marginBottom: '0.5rem' }}>
            WELCOME TO MY PORTFOLIO
          </p>
          <h1 style={{
            fontSize: 'clamp(2rem, 5vw, 3.5rem)',
            fontWeight: 800,
            color: 'var(--text-main)',
            lineHeight: 1.1,
          }}>
            Jonalyn Agno
          </h1>
        </div>

        {/* Typing animation */}
        <div style={{
          fontSize: 'clamp(1rem, 2.5vw, 1.4rem)',
          color: 'var(--primary-light)',
          fontWeight: 500,
          minHeight: '2rem',
        }}>
          {displayText}
          <span style={{ borderRight: '2px solid var(--accent)', marginLeft: '2px', animation: 'blink 1s step-end infinite' }} />
        </div>

        {/* Short tagline */}
        <p style={{
          color: 'var(--text-muted)',
          fontSize: '1rem',
          maxWidth: '480px',
          lineHeight: 1.6,
        }}>
          Passionate about technology, deeply connected to music, and proudly embracing my role as a loving tita. I enjoy bringing warmth and creativity into everything I do.
        </p>

        {/* CTA Buttons */}
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center' }}>
          <Link href="/projects" style={{
            padding: '0.7rem 1.75rem',
            background: 'var(--primary)',
            color: '#fff',
            borderRadius: '50px',
            textDecoration: 'none',
            fontWeight: 600,
            fontSize: '0.9rem',
            boxShadow: '0 4px 20px rgba(14,116,144,0.4)',
            transition: 'transform 0.2s',
          }}>
            View Projects 🚀
          </Link>
          <Link href="/contact" style={{
            padding: '0.7rem 1.75rem',
            background: 'transparent',
            color: 'var(--primary-light)',
            border: '1px solid var(--primary)',
            borderRadius: '50px',
            textDecoration: 'none',
            fontWeight: 600,
            fontSize: '0.9rem',
            transition: 'transform 0.2s',
          }}>
            Contact Me 📬
          </Link>
        </div>
      </div>

      {/* Blink keyframe */}
      <style>{`
        @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }
      `}</style>
    </main>
  )
}