'use client'
import { useEffect, useRef, useState } from 'react'
import Sidebar from '../components/sidebar'

const education = [
  {
    level: 'College',
    school: 'Pamantasan ng Lungsod ng San Pablo',
    course: 'BS Information Technology',
    year: '2024 — Present',
    icon: '🎓',
    color: '#22d3ee',
    current: true,
  },
  {
    level: 'Senior High School',
    school: 'Laguna State Polythecnic University - San Pablo City Campus',
    course: 'STEM Strand',
    year: '2022 — 2024',
    icon: '📘',
    color: '#0e7490',
    current: false,
  },
  {
    level: 'Junior High School',
    school: 'San Pablo City Integrated High School',
    course: 'Junior High School Diploma',
    year: '2018 — 2022',
    icon: '📗',
    color: '#0891b2',
    current: false,
  },
  {
    level: 'Elementary',
    school: 'Ambray Elementary School',
    course: 'Elementary Diploma',
    year: '2012 — 2018',
    icon: '📙',
    color: '#06b6d4',
    current: false,
  },
]

function TimelineItem({
  item,
  index,
  isLast,
}: {
  item: typeof education[0]
  index: number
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
        gap: '1.5rem',
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(30px)',
        transition: `opacity 0.6s ease ${index * 0.15}s, transform 0.6s ease ${index * 0.15}s`,
      }}
    >
      {/* Left — Line & Dot */}
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        minWidth: '48px',
      }}>
        {/* Dot */}
        <div style={{
          width: '48px',
          height: '48px',
          borderRadius: '50%',
          background: `${item.color}22`,
          border: `2px solid ${item.color}`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '1.3rem',
          flexShrink: 0,
          boxShadow: `0 0 16px ${item.color}44`,
          zIndex: 1,
        }}>
          {item.icon}
        </div>

        {/* Vertical line */}
        {!isLast && (
          <div style={{
            width: '2px',
            flex: 1,
            marginTop: '0.5rem',
            background: 'linear-gradient(to bottom, var(--border), transparent)',
            minHeight: '40px',
          }} />
        )}
      </div>

      {/* Right — Card */}
      <div style={{
        flex: 1,
        background: 'var(--bg-card)',
        border: `1px solid ${visible ? item.color + '44' : 'var(--border)'}`,
        borderRadius: '16px',
        padding: '1.5rem',
        marginBottom: isLast ? '0' : '1.5rem',
        transition: 'border-color 0.6s ease',
        position: 'relative',
        overflow: 'hidden',
      }}>

        {/* Glow top-right */}
        <div style={{
          position: 'absolute', top: 0, right: 0,
          width: '120px', height: '120px',
          background: `radial-gradient(circle, ${item.color}12 0%, transparent 70%)`,
          pointerEvents: 'none',
        }} />

        {/* Current badge */}
        {item.current && (
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.35rem',
            background: 'rgba(34,211,238,0.12)',
            border: '1px solid rgba(34,211,238,0.3)',
            borderRadius: '50px',
            padding: '0.2rem 0.75rem',
            fontSize: '0.72rem',
            color: 'var(--accent)',
            fontWeight: 600,
            marginBottom: '0.75rem',
            letterSpacing: '0.05em',
          }}>
            🟢 CURRENTLY ENROLLED
          </div>
        )}

        {/* Level label */}
        <p style={{
          fontSize: '0.78rem',
          color: item.color,
          fontWeight: 600,
          letterSpacing: '0.12em',
          marginBottom: '0.35rem',
          textTransform: 'uppercase',
        }}>
          {item.level}
        </p>

        {/* School name */}
        <h2 style={{
          fontSize: '1.1rem',
          fontWeight: 700,
          color: 'var(--text-main)',
          marginBottom: '0.35rem',
        }}>
          {item.school}
        </h2>

        {/* Course / Strand */}
        <p style={{
          fontSize: '0.9rem',
          color: 'var(--text-muted)',
          marginBottom: '0.75rem',
        }}>
          {item.course}
        </p>

        {/* Year */}
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '0.4rem',
          padding: '0.25rem 0.75rem',
          background: 'var(--bg-card2)',
          border: '1px solid var(--border)',
          borderRadius: '50px',
          fontSize: '0.8rem',
          color: 'var(--text-muted)',
          fontWeight: 500,
        }}>
          📅 {item.year}
        </div>

      </div>
    </div>
  )
}

export default function EducationPage() {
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
            MY ACADEMIC JOURNEY
          </p>
          <h1 style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--text-main)' }}>
            Educational <span style={{ color: 'var(--primary-light)' }}>Background</span>
          </h1>
          <div style={{
            width: '60px', height: '4px',
            background: 'linear-gradient(to right, var(--primary), var(--accent))',
            borderRadius: '2px', marginTop: '0.75rem',
          }} />
          <p style={{ color: 'var(--text-muted)', marginTop: '1rem', fontSize: '0.95rem', maxWidth: '500px', lineHeight: 1.7 }}>
            Here's a look at my academic path — from my early school days all the way to college.
          </p>
        </div>

        {/* Timeline */}
        <div style={{ maxWidth: '680px' }}>
          {education.map((item, index) => (
            <TimelineItem
              key={item.level}
              item={item}
              index={index}
              isLast={index === education.length - 1}
            />
          ))}
        </div>

        {/* Bottom Note */}
        <div style={{
          maxWidth: '680px',
          background: 'linear-gradient(135deg, rgba(14,116,144,0.15), rgba(6,182,212,0.05))',
          border: '1px solid rgba(34,211,238,0.15)',
          borderRadius: '16px',
          padding: '1.75rem 2rem',
          display: 'flex',
          alignItems: 'center',
          gap: '1.25rem',
        }}>
          <span style={{ fontSize: '2.5rem' }}>📖</span>
          <div>
            <p style={{ color: 'var(--text-main)', fontWeight: 600, fontSize: '0.95rem', marginBottom: '0.25rem' }}>
              Still Learning
            </p>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', lineHeight: 1.6 }}>
              Education doesn't stop in the classroom. I'm always picking up new skills through online courses, personal projects, and hands-on experience.
            </p>
          </div>
        </div>

      </main>
    </div>
  )
}