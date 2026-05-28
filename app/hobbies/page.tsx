'use client'
import Sidebar from '../components/sidebar'

const hobbies = [
  {
    emoji: '🎮',
    title: 'Gaming',
    description:
      'I enjoy exploring different gaming worlds, from story-driven RPGs to competitive multiplayer games. Gaming helps improve my problem-solving skills, strategic thinking, and decision-making abilities, while also serving as a relaxing way to unwind after long hours of coding and studying.',
    tags: ['Computer Games', 'Mobile Games', ],
    color: '#0e7490',
    glow: 'rgba(14,116,144,0.3)',
  },
  {
    emoji: '🎬',
    title: 'Watching Movies & Series',
    description:
      'I enjoy watching all kinds of films and series — romance, action, thriller, and drama are my favorites. A good story told through film inspires my creativity and gives me fresh perspectives on storytelling and design.',
    tags: ['Action', 'Thriller','Romance', 'Drama'],
    color: '#0891b2',
    glow: 'rgba(8,145,178,0.3)',
  },
  {
    emoji: '🎸',
    title: 'Playing Guitar',
    description:
      'Music is my escape. Playing guitar helps me relax and express emotions that words sometimes can\'t capture. I enjoy playing both acoustic fingerpicking and electric riffs in my spare time.',
    tags: ['Acoustic', 'Love Song', 'Fingerpicking','Rock'],
    color: '#06b6d4',
    glow: 'rgba(6,182,212,0.3)',
  },
]

export default function HobbiesPage() {
  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: 'var(--bg-dark)' }}>

      <Sidebar />

      <main style={{
        marginLeft: '220px',
        flex: 1,
        padding: '3rem',
        display: 'flex',
        flexDirection: 'column',
        gap: '3rem',
      }}>

        {/* Page Title */}
        <div>
          <p style={{ color: 'var(--accent)', fontSize: '0.85rem', letterSpacing: '0.2em', marginBottom: '0.4rem' }}>
            WHAT I LOVE DOING
          </p>
          <h1 style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--text-main)' }}>
            My <span style={{ color: 'var(--primary-light)' }}>Hobbies</span>
          </h1>
          <div style={{
            width: '60px', height: '4px',
            background: 'linear-gradient(to right, var(--primary), var(--accent))',
            borderRadius: '2px', marginTop: '0.75rem',
          }} />
          <p style={{ color: 'var(--text-muted)', marginTop: '1rem', fontSize: '0.95rem', maxWidth: '500px', lineHeight: 1.7 }}>
            Beyond coding, here are the things that keep me inspired, creative, and balanced every day.
          </p>
        </div>

        {/* Hobby Cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
          gap: '1.5rem',
        }}>
          {hobbies.map((hobby) => (
            <div
              key={hobby.title}
              style={{
                background: 'var(--bg-card)',
                border: '1px solid var(--border)',
                borderRadius: '20px',
                padding: '2rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '1.25rem',
                transition: 'transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease',
                cursor: 'default',
              }}
              onMouseEnter={e => {
                const el = e.currentTarget as HTMLElement
                el.style.transform = 'translateY(-8px) scale(1.02)'
                el.style.boxShadow = `0 16px 40px ${hobby.glow}`
                el.style.borderColor = `${hobby.color}88`
              }}
              onMouseLeave={e => {
                const el = e.currentTarget as HTMLElement
                el.style.transform = 'translateY(0) scale(1)'
                el.style.boxShadow = 'none'
                el.style.borderColor = 'var(--border)'
              }}
            >
              {/* Emoji */}
              <div style={{
                width: '72px', height: '72px',
                borderRadius: '18px',
                background: `${hobby.color}22`,
                border: `2px solid ${hobby.color}44`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '2.2rem',
                transition: 'transform 0.25s ease',
              }}>
                {hobby.emoji}
              </div>

              {/* Title */}
              <h2 style={{
                fontSize: '1.25rem',
                fontWeight: 700,
                color: 'var(--text-main)',
              }}>
                {hobby.title}
              </h2>

              {/* Description */}
              <p style={{
                color: 'var(--text-muted)',
                fontSize: '0.9rem',
                lineHeight: 1.8,
                flex: 1,
              }}>
                {hobby.description}
              </p>

              {/* Tags */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {hobby.tags.map(tag => (
                  <span key={tag} style={{
                    padding: '0.25rem 0.75rem',
                    borderRadius: '50px',
                    fontSize: '0.75rem',
                    fontWeight: 600,
                    background: `${hobby.color}18`,
                    border: `1px solid ${hobby.color}44`,
                    color: hobby.color,
                  }}>
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Quote */}
        <div style={{
          background: 'linear-gradient(135deg, rgba(14,116,144,0.15), rgba(6,182,212,0.05))',
          border: '1px solid rgba(34,211,238,0.15)',
          borderRadius: '16px',
          padding: '1.75rem 2rem',
          display: 'flex',
          alignItems: 'center',
          gap: '1.25rem',
        }}>
          <span style={{ fontSize: '2.5rem' }}>🌊</span>
          <div>
            <p style={{
              color: 'var(--text-main)',
              fontWeight: 600,
              fontSize: '0.95rem',
              marginBottom: '0.25rem',
            }}>
              Balance is everything
            </p>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', lineHeight: 1.6 }}>
              Having hobbies outside of tech keeps me grounded, creative, and always brings fresh energy back to my work.
            </p>
          </div>
        </div>

      </main>
    </div>
  )
}