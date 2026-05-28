'use client'

import { useState } from 'react'
import Sidebar from '../components/sidebar'

const filters = ['All', 'Web']

const categoryColors = {
  Web: 'rgba(14,116,144,0.2)',
}

const categoryText = {
  Web: '#22d3ee',
}

const projects = [
  {
    id: 1,
    featured: true,
    title: 'School Event Rating System',
    description:
      'A system that allows students to efficiently rate school events and provide feedback, while helping organizers evaluate student ratings and assess the success of each event.',
    category: 'Web',
    tech: ['HTML', 'JavaScript', 'CSS', 'Python', 'MySQL'],
    github: 'https://github.com',
    demo: 'https://example.com',
    color: '#243135',
  },
]

export default function ProjectsPage() {
  const [active, setActive] = useState('All')

  const featured = projects.find((p) => p.featured)

  const filtered = projects
    .filter((p) => !p.featured)
    .filter((p) => active === 'All' || p.category === active)

  return (
    <div
      style={{
        display: 'flex',
        minHeight: '100vh',
        background: 'var(--bg-dark)',
      }}
    >
      <Sidebar />

      <main
        style={{
          marginLeft: '220px',
          flex: 1,
          padding: '3rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '2.5rem',
        }}
      >
        {/* Page Title */}
        <div>
          <p
            style={{
              color: 'var(--accent)',
              fontSize: '0.85rem',
              letterSpacing: '0.2em',
              marginBottom: '0.4rem',
            }}
          >
            WHAT I'VE BUILT
          </p>

          <h1
            style={{
              fontSize: '2.5rem',
              fontWeight: 800,
              color: 'var(--text-main)',
            }}
          >
            My <span style={{ color: 'var(--primary-light)' }}>Projects</span>
          </h1>

          <div
            style={{
              width: '60px',
              height: '4px',
              background:
                'linear-gradient(to right, var(--primary), var(--accent))',
              borderRadius: '2px',
              marginTop: '0.75rem',
            }}
          />

          <p
            style={{
              color: 'var(--text-muted)',
              marginTop: '1rem',
              fontSize: '0.95rem',
              maxWidth: '500px',
              lineHeight: 1.7,
            }}
          >
            A collection of projects I&apos;ve worked on — from school
            requirements to personal passion projects.
          </p>
        </div>

        {/* Featured Project */}
        {featured && (
          <div
            style={{
              background: 'var(--bg-card)',
              border: '1px solid rgba(34,211,238,0.25)',
              borderRadius: '20px',
              padding: '2rem',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            {/* Glow */}
            <div
              style={{
                position: 'absolute',
                top: 0,
                right: 0,
                width: '300px',
                height: '300px',
                background:
                  'radial-gradient(circle, rgba(6,182,212,0.1) 0%, transparent 70%)',
                pointerEvents: 'none',
              }}
            />

            {/* Featured badge */}
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.4rem',
                background: 'rgba(6,182,212,0.15)',
                border: '1px solid rgba(6,182,212,0.3)',
                borderRadius: '50px',
                padding: '0.3rem 0.9rem',
                fontSize: '0.75rem',
                color: 'var(--accent)',
                fontWeight: 600,
                marginBottom: '1.25rem',
                letterSpacing: '0.05em',
              }}
            >
              ⭐ FEATURED PROJECT
            </div>

            <h2
              style={{
                fontSize: '1.6rem',
                fontWeight: 800,
                color: 'var(--text-main)',
                marginBottom: '0.75rem',
              }}
            >
              {featured.title}
            </h2>

            <p
              style={{
                color: 'var(--text-muted)',
                lineHeight: 1.8,
                fontSize: '0.95rem',
                maxWidth: '680px',
                marginBottom: '1.5rem',
              }}
            >
              {featured.description}
            </p>

            {/* Tech Stack */}
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '0.5rem',
                marginBottom: '1.5rem',
              }}
            >
              {featured.tech.map((t) => (
                <span
                  key={t}
                  style={{
                    padding: '0.3rem 0.85rem',
                    background: 'var(--bg-card2)',
                    border: '1px solid var(--border)',
                    borderRadius: '50px',
                    fontSize: '0.8rem',
                    color: 'var(--primary-light)',
                    fontWeight: 500,
                  }}
                >
                  {t}
                </span>
              ))}
            </div>

            {/* Links */}
            <div style={{ display: 'flex', gap: '0.75rem' }}>
              <a
                href={featured.github}
                target="_blank"
                rel="noreferrer"
                style={{
                  padding: '0.6rem 1.25rem',
                  background: 'var(--bg-card2)',
                  border: '1px solid var(--border)',
                  borderRadius: '50px',
                  color: 'var(--text-main)',
                  textDecoration: 'none',
                  fontSize: '0.85rem',
                  fontWeight: 500,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                }}
              >
                🐙 GitHub
              </a>

              <a
                href={featured.demo}
                target="_blank"
                rel="noreferrer"
                style={{
                  padding: '0.6rem 1.25rem',
                  background: 'var(--primary)',
                  borderRadius: '50px',
                  color: '#fff',
                  textDecoration: 'none',
                  fontSize: '0.85rem',
                  fontWeight: 500,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  boxShadow: '0 4px 15px rgba(14,116,144,0.4)',
                }}
              >
                🌐 Live Demo
              </a>
            </div>
          </div>
        )}

        {/* Filter Tabs */}
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActive(f)}
              style={{
                padding: '0.5rem 1.25rem',
                borderRadius: '50px',
                border:
                  active === f
                    ? '1px solid var(--accent)'
                    : '1px solid var(--border)',
                background:
                  active === f
                    ? 'rgba(6,182,212,0.15)'
                    : 'var(--bg-card)',
                color:
                  active === f
                    ? 'var(--accent)'
                    : 'var(--text-muted)',
                fontWeight: active === f ? 600 : 400,
                fontSize: '0.85rem',
                cursor: 'pointer',
                transition: 'all 0.2s',
              }}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Project Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
            gap: '1.25rem',
          }}
        >
          {filtered.length === 0 ? (
            <div
              style={{
                gridColumn: '1 / -1',
                textAlign: 'center',
                padding: '3rem',
                color: 'var(--text-muted)',
                fontSize: '0.95rem',
              }}
            >
              No projects in this category yet. 🚧
            </div>
          ) : (
            filtered.map((project) => (
              <div
                key={project.id}
                style={{
                  background: 'var(--bg-card)',
                  border: '1px solid var(--border)',
                  borderRadius: '16px',
                  padding: '1.5rem',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '1rem',
                  transition: 'transform 0.2s, box-shadow 0.2s',
                  cursor: 'default',
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget
                  el.style.transform = 'translateY(-4px)'
                  el.style.boxShadow = `0 8px 30px ${project.color}33`
                  el.style.borderColor = `${project.color}66`
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget
                  el.style.transform = 'translateY(0)'
                  el.style.boxShadow = 'none'
                  el.style.borderColor = 'var(--border)'
                }}
              >
                {/* Category badge */}
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                  }}
                >
                  <span
                    style={{
                      padding: '0.25rem 0.75rem',
                      borderRadius: '50px',
                      fontSize: '0.75rem',
                      fontWeight: 600,
                      
                    }}
                  >
                    {project.category}
                  </span>
                </div>

                {/* Title & Description */}
                <div>
                  <h3
                    style={{
                      fontSize: '1rem',
                      fontWeight: 700,
                      color: 'var(--text-main)',
                      marginBottom: '0.5rem',
                    }}
                  >
                    {project.title}
                  </h3>

                  <p
                    style={{
                      color: 'var(--text-muted)',
                      fontSize: '0.85rem',
                      lineHeight: 1.7,
                    }}
                  >
                    {project.description}
                  </p>
                </div>

                {/* Tech Stack */}
                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '0.4rem',
                  }}
                >
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      style={{
                        padding: '0.2rem 0.65rem',
                        background: 'var(--bg-card2)',
                        border: '1px solid var(--border)',
                        borderRadius: '50px',
                        fontSize: '0.75rem',
                        color: 'var(--primary-light)',
                      }}
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div
                  style={{
                    display: 'flex',
                    gap: '0.6rem',
                    marginTop: 'auto',
                  }}
                >
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    style={{
                      flex: 1,
                      textAlign: 'center',
                      padding: '0.5rem',
                      background: 'var(--bg-card2)',
                      border: '1px solid var(--border)',
                      borderRadius: '8px',
                      color: 'var(--text-muted)',
                      textDecoration: 'none',
                      fontSize: '0.8rem',
                      fontWeight: 500,
                    }}
                  >
                    🐙 GitHub
                  </a>

                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noreferrer"
                    style={{
                      flex: 1,
                      textAlign: 'center',
                      padding: '0.5rem',
                      background: 'rgba(14,116,144,0.2)',
                      border: '1px solid rgba(14,116,144,0.3)',
                      borderRadius: '8px',
                      color: 'var(--primary-light)',
                      textDecoration: 'none',
                      fontSize: '0.8rem',
                      fontWeight: 500,
                    }}
                  >
                    🌐 Demo
                  </a>
                </div>
              </div>
            ))
          )}
        </div>
      </main>
    </div>
  )
}