'use client'
import { useEffect, useState, useRef } from 'react'
import Sidebar from '../components/sidebar'

const skillCategories = [
  {
    category: 'Frontend',
    icon: '🎨',
    color: '#22d3ee',
    skills: [
      { name: 'HTML',       level: 15, icon: '🌐' },
      { name: 'CSS',        level: 15, icon: '🎨' },
      { name: 'JavaScript', level: 15, icon: '⚡' },
     
    ],
  },
  {
    category: 'Backend',
    icon: '⚙️',
    color: '#0e7490',
    skills: [
      { name: 'Python',    level: 50, icon: '🟢' },
      { name: 'PHP',       level: 5, icon: '🐘' },
      { name: 'MySQL',     level: 75, icon: '🗄️' },
      { name: 'Node.js',   level: 15, icon: '🔗' },
    ],
  },
  {
    category: 'Tools & Others',
    icon: '🛠️',
    color: '#06b6d4',
    skills: [
      { name: 'VS Code',      level: 80, icon: '💻' },
      { name: 'Figma',        level: 80, icon: '🖌️' },
    ],
  },
]

function SkillBar({ name, level, icon, color, animate }: {
  name: string, level: number, icon: string, color: string, animate: boolean
}) {
  return (
    <div style={{ marginBottom: '1.1rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.4rem' }}>
        <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem', color: 'var(--text-main)', fontWeight: 500 }}>
          <span>{icon}</span> {name}
        </span>
        <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 600 }}>{level}%</span>
      </div>
      <div style={{
        width: '100%', height: '8px',
        background: 'var(--bg-card2)',
        borderRadius: '50px',
        overflow: 'hidden',
      }}>
        <div style={{
          height: '100%',
          width: animate ? `${level}%` : '0%',
          background: `linear-gradient(to right, ${color}, #22d3ee)`,
          borderRadius: '50px',
          transition: 'width 1.2s cubic-bezier(0.4, 0, 0.2, 1)',
          boxShadow: `0 0 8px ${color}88`,
        }} />
      </div>
    </div>
  )
}

export default function SkillsPage() {
  const [animate, setAnimate] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setAnimate(true) },
      { threshold: 0.1 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: 'var(--bg-dark)' }}>

      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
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
            WHAT I KNOW
          </p>
          <h1 style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--text-main)' }}>
            My <span style={{ color: 'var(--primary-light)' }}>Skills</span>
          </h1>
          <div style={{
            width: '60px', height: '4px',
            background: 'linear-gradient(to right, var(--primary), var(--accent))',
            borderRadius: '2px', marginTop: '0.75rem',
          }} />
          <p style={{ color: 'var(--text-muted)', marginTop: '1rem', fontSize: '0.95rem', maxWidth: '500px', lineHeight: 1.7 }}>
            Here's a snapshot of my technical skills and tools I work with. I'm always learning and adding more to this list!
          </p>
        </div>

        {/* Skill Categories */}
        <div ref={ref} style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
          gap: '1.5rem',
        }}>
          {skillCategories.map((cat) => (
            <div key={cat.category} style={{
              background: 'var(--bg-card)',
              border: '1px solid var(--border)',
              borderRadius: '16px',
              padding: '1.75rem',
              transition: 'transform 0.2s, box-shadow 0.2s',
            }}
            onMouseEnter={e => {
              const el = e.currentTarget as HTMLElement
              el.style.transform = 'translateY(-4px)'
              el.style.boxShadow = `0 8px 30px ${cat.color}22`
            }}
            onMouseLeave={e => {
              const el = e.currentTarget as HTMLElement
              el.style.transform = 'translateY(0)'
              el.style.boxShadow = 'none'
            }}>

              {/* Category Header */}
              <div style={{
                display: 'flex', alignItems: 'center', gap: '0.75rem',
                marginBottom: '1.5rem',
                paddingBottom: '1rem',
                borderBottom: '1px solid var(--border)',
              }}>
                <div style={{
                  width: '40px', height: '40px',
                  borderRadius: '10px',
                  background: `${cat.color}22`,
                  border: `1px solid ${cat.color}44`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '1.2rem',
                }}>
                  {cat.icon}
                </div>
                <h2 style={{ fontWeight: 700, fontSize: '1rem', color: 'var(--text-main)' }}>
                  {cat.category}
                </h2>
              </div>

              {/* Skill Bars */}
              {cat.skills.map(skill => (
                <SkillBar
                  key={skill.name}
                  name={skill.name}
                  level={skill.level}
                  icon={skill.icon}
                  color={cat.color}
                  animate={animate}
                />
              ))}
            </div>
          ))}
        </div>

        {/* Bottom note */}
        <div style={{
          background: 'linear-gradient(135deg, rgba(14,116,144,0.15), rgba(6,182,212,0.05))',
          border: '1px solid rgba(34,211,238,0.15)',
          borderRadius: '16px',
          padding: '1.5rem 2rem',
          display: 'flex',
          alignItems: 'center',
          gap: '1rem',
        }}>
          <span style={{ fontSize: '2rem' }}>📈</span>
          <div>
            <p style={{ color: 'var(--text-main)', fontWeight: 600, fontSize: '0.95rem' }}>
              Always Learning
            </p>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', marginTop: '0.25rem', lineHeight: 1.6 }}>
              These percentages reflect my current comfort level. I'm actively improving every day through projects, courses, and hands-on practice.
            </p>
          </div>
        </div>

      </main>
    </div>
  )
}