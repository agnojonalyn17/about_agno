'use client'
import { useEffect, useRef, useState } from 'react'
import Sidebar from '../components/sidebar'

const achievements = [
  {
    category: 'School',
    icon: '🏫',
    color: '#22d3ee',
    items: [
      {
        title: "Class Achiever",
        organization: 'Laguna State Polytechnic University - San Pablo City Campus',
        year: '2024',
        icon: '🏆',
        description: 'Recognized As Class Achiver of Class 2024.',
      },
      {
        title: 'BigSayWit 2018',
        organization: 'Ambray Elementary Schoo;',
        year: '2018',
        icon: '🥇',
        description: 'Awarded 1st Placer in District Level and compete in Division Level.',
      },
      {
        title: 'BigSayWit 2017',
        organization: 'Ambray Elementary School',
        year: '2017',
        icon: '🎖️',
        description: 'Awarded 1st Placer in District Level.',
      },
    ],
  },
  {
    category: 'Personal',
    icon: '🌟',
    color: '#0e7490',
    items: [
      {
        title: 'Completed a year of being a beginner on playing guitar',
        organization: 'Udemy / Online',
        year: '2026',
        icon: '📜',
        description: 'Finished a phase of being beginner in guitar',
      },
    ],
  },
]

function AchievementItem({
  item,
  index,
  color,
  isLast,
}: {
  item: typeof achievements[0]['items'][0]
  index: number
  color: string
  isLast: boolean
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true) },
      { threshold: 0.2 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      style={{
        display: 'flex',
        gap: '1.25rem',
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateX(0)' : 'translateX(-24px)',
        transition: `opacity 0.5s ease ${index * 0.12}s, transform 0.5s ease ${index * 0.12}s`,
      }}
    >
      {/* Dot & Line */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', minWidth: '40px' }}>
        <div style={{
          width: '40px', height: '40px',
          borderRadius: '50%',
          background: `${color}18`,
          border: `2px solid ${color}`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: '1.1rem',
          flexShrink: 0,
          boxShadow: `0 0 12px ${color}44`,
          zIndex: 1,
        }}>
          {item.icon}
        </div>
        {!isLast && (
          <div style={{
            width: '2px', flex: 1, marginTop: '0.4rem',
            background: `linear-gradient(to bottom, ${color}44, transparent)`,
            minHeight: '32px',
          }} />
        )}
      </div>

      {/* Card */}
      <div style={{
        flex: 1,
        background: 'var(--bg-card)',
        border: `1px solid ${visible ? color + '33' : 'var(--border)'}`,
        borderRadius: '14px',
        padding: '1.25rem 1.5rem',
        marginBottom: isLast ? '0' : '1.25rem',
        transition: 'border-color 0.5s ease, box-shadow 0.25s ease',
        position: 'relative',
        overflow: 'hidden',
      }}
      onMouseEnter={e => {
        const el = e.currentTarget as HTMLElement
        el.style.boxShadow = `0 6px 24px ${color}22`
        el.style.borderColor = `${color}66`
      }}
      onMouseLeave={e => {
        const el = e.currentTarget as HTMLElement
        el.style.boxShadow = 'none'
        el.style.borderColor = `${color}33`
      }}>

        {/* Glow */}
        <div style={{
          position: 'absolute', top: 0, right: 0,
          width: '100px', height: '100px',
          background: `radial-gradient(circle, ${color}10 0%, transparent 70%)`,
          pointerEvents: 'none',
        }} />

        {/* Top row */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          flexWrap: 'wrap',
          gap: '0.5rem',
          marginBottom: '0.4rem',
        }}>
          <h3 style={{ fontSize: '0.98rem', fontWeight: 700, color: 'var(--text-main)' }}>
            {item.title}
          </h3>
          <span style={{
            padding: '0.2rem 0.7rem',
            background: 'var(--bg-card2)',
            border: '1px solid var(--border)',
            borderRadius: '50px',
            fontSize: '0.75rem',
            color: 'var(--text-muted)',
            fontWeight: 500,
            whiteSpace: 'nowrap',
          }}>
            📅 {item.year}
          </span>
        </div>

        {/* Organization */}
        <p style={{
          fontSize: '0.82rem',
          color: color,
          fontWeight: 600,
          marginBottom: '0.5rem',
          letterSpacing: '0.03em',
        }}>
          🏛️ {item.organization}
        </p>

        {/* Description */}
        <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', lineHeight: 1.7 }}>
          {item.description}
        </p>

      </div>
    </div>
  )
}

export default function AchievementsPage() {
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
            MILESTONES & WINS
          </p>
          <h1 style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--text-main)' }}>
            Achievements <span style={{ color: 'var(--primary-light)' }}>& Awards</span>
          </h1>
          <div style={{
            width: '60px', height: '4px',
            background: 'linear-gradient(to right, var(--primary), var(--accent))',
            borderRadius: '2px', marginTop: '0.75rem',
          }} />
          <p style={{ color: 'var(--text-muted)', marginTop: '1rem', fontSize: '0.95rem', maxWidth: '500px', lineHeight: 1.7 }}>
            A collection of milestones, awards, and personal wins that I'm proud of along my journey.
          </p>
        </div>

        {/* Two Column Layout */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))',
          gap: '3rem',
          alignItems: 'start',
        }}>
          {achievements.map((group) => (
            <div key={group.category}>

              {/* Category Header */}
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem',
                marginBottom: '1.75rem',
                paddingBottom: '1rem',
                borderBottom: `1px solid ${group.color}33`,
              }}>
                <div style={{
                  width: '38px', height: '38px',
                  borderRadius: '10px',
                  background: `${group.color}18`,
                  border: `1px solid ${group.color}44`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '1.1rem',
                }}>
                  {group.icon}
                </div>
                <h2 style={{
                  fontSize: '1.1rem',
                  fontWeight: 700,
                  color: 'var(--text-main)',
                }}>
                  {group.category}
                </h2>
                <span style={{
                  marginLeft: 'auto',
                  padding: '0.2rem 0.65rem',
                  background: `${group.color}18`,
                  border: `1px solid ${group.color}33`,
                  borderRadius: '50px',
                  fontSize: '0.75rem',
                  color: group.color,
                  fontWeight: 600,
                }}>
                  {group.items.length} items
                </span>
              </div>

              {/* Timeline Items */}
              {group.items.map((item, index) => (
                <AchievementItem
                  key={item.title}
                  item={item}
                  index={index}
                  color={group.color}
                  isLast={index === group.items.length - 1}
                />
              ))}
            </div>
          ))}
        </div>

        {/* Bottom Note */}
        <div style={{
          background: 'linear-gradient(135deg, rgba(14,116,144,0.15), rgba(6,182,212,0.05))',
          border: '1px solid rgba(34,211,238,0.15)',
          borderRadius: '16px',
          padding: '1.75rem 2rem',
          display: 'flex',
          alignItems: 'center',
          gap: '1.25rem',
        }}>
          <span style={{ fontSize: '2.5rem' }}>💪</span>
          <div>
            <p style={{ color: 'var(--text-main)', fontWeight: 600, fontSize: '0.95rem', marginBottom: '0.25rem' }}>
              More to Come
            </p>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', lineHeight: 1.6 }}>
              Every achievement starts with the decision to try. I'm constantly working toward new goals and adding to this list.
            </p>
          </div>
        </div>

      </main>
    </div>
  )
}