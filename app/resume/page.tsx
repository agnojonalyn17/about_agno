'use client'
import Sidebar from '../components/sidebar'

export default function ResumePage() {

  const handlePrint = () => window.print()

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: 'var(--bg-dark)' }}>

      <Sidebar />

      <main style={{
        marginLeft: '220px',
        flex: 1,
        padding: '3rem',
        display: 'flex',
        flexDirection: 'column',
        gap: '2rem',
      }}>

        {/* Page Title + Download Button */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <p style={{ color: 'var(--accent)', fontSize: '0.85rem', letterSpacing: '0.2em', marginBottom: '0.4rem' }}>
              MY CURRICULUM VITAE
            </p>
            <h1 style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--text-main)' }}>
              Resume <span style={{ color: 'var(--primary-light)' }}>/CV</span>
            </h1>
            <div style={{
              width: '60px', height: '4px',
              background: 'linear-gradient(to right, var(--primary), var(--accent))',
              borderRadius: '2px', marginTop: '0.75rem',
            }} />
          </div>

          {/* Download Button */}
          <button onClick={handlePrint} style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            padding: '0.7rem 1.5rem',
            background: 'var(--primary)',
            border: 'none',
            borderRadius: '50px',
            color: '#fff',
            fontWeight: 600,
            fontSize: '0.9rem',
            cursor: 'pointer',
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
          }}>
            📄 Download / Print PDF
          </button>
        </div>

        {/* CV Card */}
        <div id="resume-card" style={{
          background: 'var(--bg-card)',
          border: '1px solid var(--border)',
          borderRadius: '20px',
          overflow: 'hidden',
          maxWidth: '860px',
        }}>

          {/* CV Header */}
          <div style={{
            background: 'linear-gradient(135deg, var(--primary-dark), var(--primary))',
            padding: '2.5rem',
            display: 'flex',
            alignItems: 'center',
            gap: '2rem',
            flexWrap: 'wrap',
          }}>
            {/* Avatar */}
            <div style={{
              width: '90px', height: '90px',
              borderRadius: '50%',
              border: '3px solid rgba(255,255,255,0.3)',
              overflow: 'hidden',
              flexShrink: 0,
              background: 'var(--bg-card2)',
            }}>
              <img
                src="profile.jpg"
                alt="Profile"
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </div>

            {/* Name & Title */}
            <div style={{ flex: 1 }}>
              <h2 style={{ fontSize: '1.8rem', fontWeight: 800, color: '#fff', marginBottom: '0.25rem' }}>
                Jonalyn Calingasan Agno
              </h2>
              <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: '1rem', marginBottom: '0.75rem' }}>
                IT Student — BS Information Technology
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
                {[
                  { icon: '📧', text: 'agnojonalyn@gmail.com' },
                  { icon: '📍', text: 'Philippines' },
                  { icon: '🐙', text: 'github.com/yourhandle' },
                ].map(item => (
                  <span key={item.text} style={{
                    display: 'flex', alignItems: 'center', gap: '0.35rem',
                    fontSize: '0.82rem',
                    color: 'rgba(255,255,255,0.7)',
                  }}>
                    {item.icon} {item.text}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* CV Body */}
          <div style={{ padding: '2.5rem', display: 'flex', flexDirection: 'column', gap: '2.25rem' }}>

            {/* Section Component inline */}
            {[
              {
                title: 'Skills',
                icon: '💡',
                content: (
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                    {['HTML', 'CSS', 'JavaScript', 'Python', 'C#', 'PHP', 'MySQL', 'Figma'].map(skill => (
                      <span key={skill} style={{
                        padding: '0.3rem 0.85rem',
                        background: 'rgba(14,116,144,0.15)',
                        border: '1px solid rgba(14,116,144,0.3)',
                        borderRadius: '50px',
                        fontSize: '0.8rem',
                        color: 'var(--primary-light)',
                        fontWeight: 500,
                      }}>{skill}</span>
                    ))}
                  </div>
                ),
              },
              {
                title: 'Education',
                icon: '🎓',
                content: (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {[
                      { school: 'Pamantasan ng Lungsod ng San Pablo',      course: 'BS Information Technology',  year: '2024 — Present' },
                      { school: 'Laguna State Polytechnic University - San Pablo City',   course: 'STEM Strand',           year: '2022 — 2024'   },
                      { school: 'San Pablo City Integrated High School',   course: 'Junior High School Diploma',  year: '2018 — 2022'   },
                      { school: 'Ambray Elementary School',    course: 'Elementary Diploma',           year: '2012 — 2018'   },
                    ].map(ed => (
                      <div key={ed.school} style={{
                        display: 'flex', justifyContent: 'space-between',
                        alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.5rem',
                        paddingBottom: '0.75rem',
                        borderBottom: '1px solid var(--border)',
                      }}>
                        <div>
                          <p style={{ fontWeight: 600, fontSize: '0.9rem', color: 'var(--text-main)' }}>{ed.school}</p>
                          <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>{ed.course}</p>
                        </div>
                        <span style={{
                          fontSize: '0.78rem', color: 'var(--accent)',
                          fontWeight: 600, whiteSpace: 'nowrap',
                        }}>{ed.year}</span>
                      </div>
                    ))}
                  </div>
                ),
              },
              {
                title: 'Projects',
                icon: '🚀',
                content: (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {[
                      { name: 'School Event Rating System', tech: 'HTML, JavaScript, CSS, Python, MySQL',    desc: 'A system that allows students to efficiently rate school events and provide feedback, while helping organizers evaluate student ratings and assess the success of each event.' },
                    ].map(proj => (
                      <div key={proj.name} style={{
                        paddingBottom: '0.75rem',
                        borderBottom: '1px solid var(--border)',
                      }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.4rem' }}>
                          <p style={{ fontWeight: 600, fontSize: '0.9rem', color: 'var(--text-main)' }}>{proj.name}</p>
                          <span style={{
                            fontSize: '0.75rem', color: 'var(--accent)',
                            fontWeight: 500,
                          }}>{proj.tech}</span>
                        </div>
                        <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginTop: '0.3rem', lineHeight: 1.6 }}>{proj.desc}</p>
                      </div>
                    ))}
                  </div>
                ),
              },
              {
                title: 'Achievements',
                icon: '🏆',
                content: (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                    {[
                      { title: "Class Achiever",                   org: 'Laguna State Polytechnic University', year: '2024' },
                      { title: 'BigSayWit 2018',         org: 'Ambray Elementary School', year: '2018' },
                      { title: 'BigsayWit 2017',        org: 'Ambray Elementary School', year: '2017' },
                    ].map(ach => (
                      <div key={ach.title} style={{
                        display: 'flex', justifyContent: 'space-between',
                        alignItems: 'center', flexWrap: 'wrap', gap: '0.4rem',
                        padding: '0.5rem 0.75rem',
                        background: 'var(--bg-card2)',
                        borderRadius: '8px',
                      }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                          <span style={{ fontSize: '0.85rem' }}>🏅</span>
                          <span style={{ fontSize: '0.87rem', color: 'var(--text-main)', fontWeight: 500 }}>{ach.title}</span>
                        </div>
                        <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                          <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{ach.org}</span>
                          <span style={{ fontSize: '0.75rem', color: 'var(--accent)', fontWeight: 600 }}>{ach.year}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                ),
              },
              {
                title: 'Contact',
                icon: '📬',
                content: (
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                    {[
                      { icon: '📧', label: 'Email',    value: 'agnojonalyn@gmail.com'      },
                      { icon: '📍', label: 'Location', value: 'Philippines'              },
                      { icon: '🐙', label: 'GitHub',   value: 'github.com/yourhandle'   },
                    ].map(c => (
                      <div key={c.label} style={{
                        display: 'flex', alignItems: 'center', gap: '0.6rem',
                        padding: '0.6rem 1rem',
                        background: 'var(--bg-card2)',
                        border: '1px solid var(--border)',
                        borderRadius: '10px',
                        minWidth: '200px',
                      }}>
                        <span style={{ fontSize: '1rem' }}>{c.icon}</span>
                        <div>
                          <p style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginBottom: '0.1rem' }}>{c.label}</p>
                          <p style={{ fontSize: '0.85rem', color: 'var(--text-main)', fontWeight: 500 }}>{c.value}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                ),
              },
            ].map(section => (
              <div key={section.title}>
                {/* Section Header */}
                <div style={{
                  display: 'flex', alignItems: 'center', gap: '0.6rem',
                  marginBottom: '1.1rem',
                  paddingBottom: '0.6rem',
                  borderBottom: '2px solid var(--border)',
                }}>
                  <span style={{ fontSize: '1.1rem' }}>{section.icon}</span>
                  <h3 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--primary-light)' }}>
                    {section.title}
                  </h3>
                </div>
                {section.content}
              </div>
            ))}

          </div>
        </div>

        {/* Print styles */}
        <style>{`
          @media print {
            body { background: white !important; color: black !important; }
            aside, button { display: none !important; }
            main { margin-left: 0 !important; padding: 0 !important; }
            #resume-card {
              border: none !important;
              border-radius: 0 !important;
              max-width: 100% !important;
            }
          }
        `}</style>

      </main>
    </div>
  )
}