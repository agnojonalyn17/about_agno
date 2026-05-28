'use client'
import { useState, useEffect } from 'react'
import Sidebar from '../components/sidebar'

const images = [
  {
    id: 1,
    src: 'Mcdo after Exam.jfif',
    title: 'MCDO',
    description: 'Mcdo After Exam',
  },
  {
    id: 2,
    src: 'Volleyball.jfif',
    title: 'Culminating Activity',
    description: 'Our Section plays Volleyball',
  }
]

export default function GalleryPage() {
  const [visible, setVisible]       = useState(false)
  const [selected, setSelected]     = useState<typeof images[0] | null>(null)
  const [imgLoaded, setImgLoaded]   = useState<Record<number, boolean>>({})

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 100)
    return () => clearTimeout(t)
  }, [])

  // Close lightbox on Escape key
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null)
      if (e.key === 'ArrowRight' && selected) {
        const idx = images.findIndex(i => i.id === selected.id)
        setSelected(images[(idx + 1) % images.length])
      }
      if (e.key === 'ArrowLeft' && selected) {
        const idx = images.findIndex(i => i.id === selected.id)
        setSelected(images[(idx - 1 + images.length) % images.length])
      }
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [selected])

  const goNext = () => {
    if (!selected) return
    const idx = images.findIndex(i => i.id === selected.id)
    setSelected(images[(idx + 1) % images.length])
  }

  const goPrev = () => {
    if (!selected) return
    const idx = images.findIndex(i => i.id === selected.id)
    setSelected(images[(idx - 1 + images.length) % images.length])
  }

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
            MY MOMENTS
          </p>
          <h1 style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--text-main)' }}>
            Photo <span style={{ color: 'var(--primary-light)' }}>Gallery</span>
          </h1>
          <div style={{
            width: '60px', height: '4px',
            background: 'linear-gradient(to right, var(--primary), var(--accent))',
            borderRadius: '2px', marginTop: '0.75rem',
          }} />
          <p style={{ color: 'var(--text-muted)', marginTop: '1rem', fontSize: '0.95rem', maxWidth: '500px', lineHeight: 1.7 }}>
            A glimpse into my world — moments, memories, and things I love. Click any photo to expand it!
          </p>
        </div>

        {/* Stats Bar */}
        <div style={{
          display: 'flex',
          gap: '1rem',
          flexWrap: 'wrap',
        }}>
          {[
            { label: 'Total Photos', value: images.length, icon: '🖼️' },
            { label: 'Click to Expand', value: '✓', icon: '🔍' },
            { label: 'Navigate with', value: '← →', icon: '⌨️' },
          ].map(stat => (
            <div key={stat.label} style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.6rem',
              padding: '0.6rem 1rem',
              background: 'var(--bg-card)',
              border: '1px solid var(--border)',
              borderRadius: '10px',
              fontSize: '0.85rem',
            }}>
              <span>{stat.icon}</span>
              <span style={{ color: 'var(--text-muted)' }}>{stat.label}:</span>
              <span style={{ color: 'var(--primary-light)', fontWeight: 600 }}>{stat.value}</span>
            </div>
          ))}
        </div>

        {/* Image Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
          gap: '1rem',
        }}>
          {images.map((image, index) => (
            <div
              key={image.id}
              onClick={() => setSelected(image)}
              style={{
                position: 'relative',
                borderRadius: '14px',
                overflow: 'hidden',
                cursor: 'pointer',
                border: '1px solid var(--border)',
                aspectRatio: '4/3',
                background: 'var(--bg-card2)',
                opacity: visible ? 1 : 0,
                transform: visible ? 'translateY(0) scale(1)' : 'translateY(20px) scale(0.97)',
                transition: `opacity 0.5s ease ${index * 0.07}s, transform 0.5s ease ${index * 0.07}s`,
              }}
              onMouseEnter={e => {
                const el = e.currentTarget as HTMLElement
                el.style.borderColor = 'var(--accent)'
                el.style.boxShadow = '0 8px 30px rgba(6,182,212,0.25)'
                const overlay = el.querySelector('.overlay') as HTMLElement
                if (overlay) overlay.style.opacity = '1'
              }}
              onMouseLeave={e => {
                const el = e.currentTarget as HTMLElement
                el.style.borderColor = 'var(--border)'
                el.style.boxShadow = 'none'
                const overlay = el.querySelector('.overlay') as HTMLElement
                if (overlay) overlay.style.opacity = '0'
              }}
            >
              {/* Image */}
              <img
                src={image.src}
                alt={image.title}
                onLoad={() => setImgLoaded(prev => ({ ...prev, [image.id]: true }))}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  transition: 'transform 0.4s ease',
                  opacity: imgLoaded[image.id] ? 1 : 0,
                  display: 'block',
                }}
              />

              {/* Hover Overlay */}
              <div className="overlay" style={{
                position: 'absolute', inset: 0,
                background: 'linear-gradient(to top, rgba(10,15,30,0.9) 0%, rgba(10,15,30,0.3) 60%, transparent 100%)',
                opacity: 0,
                transition: 'opacity 0.3s ease',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'flex-end',
                padding: '1rem',
              }}>
                <p style={{ color: '#fff', fontWeight: 700, fontSize: '0.9rem', marginBottom: '0.2rem' }}>
                  {image.title}
                </p>
                <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.78rem' }}>
                  {image.description}
                </p>
                <div style={{
                  marginTop: '0.5rem',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.3rem',
                  fontSize: '0.75rem',
                  color: 'var(--accent)',
                  fontWeight: 600,
                }}>
                  🔍 Click to expand
                </div>
              </div>
            </div>
          ))}
        </div>

      </main>

      {/* Lightbox */}
      {selected && (
        <div
          onClick={() => setSelected(null)}
          style={{
            position: 'fixed', inset: 0,
            background: 'rgba(5,10,20,0.95)',
            backdropFilter: 'blur(8px)',
            zIndex: 1000,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '2rem',
          }}
        >
          {/* Content */}
          <div
            onClick={e => e.stopPropagation()}
            style={{
              position: 'relative',
              maxWidth: '860px',
              width: '100%',
              display: 'flex',
              flexDirection: 'column',
              gap: '1rem',
              alignItems: 'center',
            }}
          >
            {/* Close Button */}
            <button
              onClick={() => setSelected(null)}
              style={{
                position: 'absolute',
                top: '-1rem', right: '-1rem',
                width: '36px', height: '36px',
                borderRadius: '50%',
                background: 'var(--bg-card2)',
                border: '1px solid var(--border)',
                color: 'var(--text-main)',
                fontSize: '1rem',
                cursor: 'pointer',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                zIndex: 10,
              }}
            >✕</button>

            {/* Image */}
            <img
              src={selected.src}
              alt={selected.title}
              style={{
                width: '100%',
                maxHeight: '70vh',
                objectFit: 'contain',
                borderRadius: '16px',
                border: '1px solid var(--border)',
              }}
            />

            {/* Caption */}
            <div style={{ textAlign: 'center' }}>
              <p style={{ fontWeight: 700, fontSize: '1.05rem', color: 'var(--text-main)' }}>
                {selected.title}
              </p>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', marginTop: '0.25rem' }}>
                {selected.description}
              </p>
            </div>

            {/* Navigation */}
            <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
              <button onClick={goPrev} style={{
                padding: '0.5rem 1.25rem',
                background: 'var(--bg-card)',
                border: '1px solid var(--border)',
                borderRadius: '50px',
                color: 'var(--text-main)',
                cursor: 'pointer',
                fontSize: '0.85rem',
                fontWeight: 600,
                display: 'flex', alignItems: 'center', gap: '0.4rem',
              }}>← Prev</button>

              <span style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>
                {images.findIndex(i => i.id === selected.id) + 1} / {images.length}
              </span>

              <button onClick={goNext} style={{
                padding: '0.5rem 1.25rem',
                background: 'var(--bg-card)',
                border: '1px solid var(--border)',
                borderRadius: '50px',
                color: 'var(--text-main)',
                cursor: 'pointer',
                fontSize: '0.85rem',
                fontWeight: 600,
                display: 'flex', alignItems: 'center', gap: '0.4rem',
              }}>Next →</button>
            </div>

            <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
              Press <kbd style={{
                padding: '0.1rem 0.4rem',
                background: 'var(--bg-card2)',
                border: '1px solid var(--border)',
                borderRadius: '4px',
                fontSize: '0.72rem',
              }}>ESC</kbd> to close &nbsp;•&nbsp;
              <kbd style={{
                padding: '0.1rem 0.4rem',
                background: 'var(--bg-card2)',
                border: '1px solid var(--border)',
                borderRadius: '4px',
                fontSize: '0.72rem',
              }}>← →</kbd> to navigate
            </p>
          </div>
        </div>
      )}
    </div>
  )
}