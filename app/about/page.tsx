'use client'
import Sidebar from '../components/sidebar'

export default function AboutPage() {
  const details = [
    { label: 'Full Name',  value: 'Jonalyn C. Agno',                      icon: '👤' },
    { label: 'Birthday',   value: 'April 17, 2006',                       icon: '🎂' },
    { label: 'Age',        value: '20 years old',                         icon: '🗓️' },
    { label: 'Location',   value: 'Philippines',                          icon: '📍' },
    { label: 'Course',     value: 'BS Information Technology',            icon: '💻' },
    { label: 'School',     value: 'Pamantasan ng Lungsod ng San Pablo',   icon: '🎓' },
    { label: 'Email',      value: 'agnojonalyn@gmail.com',                 icon: '📧' },
  ]

  const funFacts = [
    '🌊 I love anything related to the ocean especially whales',
    '☕ I can\'t start my day without coffee',
    '🎧 Music is my fuel when coding',
    '📚 I enjoy learning new technologies',
    '👧🏻 I am the youngest daughter of my parents'
  ]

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
            GET TO KNOW ME
          </p>
          <h1 style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--text-main)' }}>
            About <span style={{ color: 'var(--primary-light)' }}>Me</span>
          </h1>
          <div style={{
            width: '60px', height: '4px',
            background: 'linear-gradient(to right, var(--primary), var(--accent))',
            borderRadius: '2px', marginTop: '0.75rem',
          }} />
        </div>

        {/* Top Section — Bio + Photo */}
        <div style={{
          display: 'flex',
          gap: '3rem',
          alignItems: 'flex-start',
          flexWrap: 'wrap',
        }}>

          {/* Left — Bio & Details */}
          <div style={{ flex: 1, minWidth: '280px', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>

            {/* Bio */}
            <div style={{
              background: 'var(--bg-card)',
              border: '1px solid var(--border)',
              borderRadius: '16px',
              padding: '1.75rem',
            }}>
              <h2 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--primary-light)', marginBottom: '1rem' }}>
                👋 Hello There!
              </h2>
              <p style={{ color: 'var(--text-muted)', lineHeight: 1.8, fontSize: '0.95rem' }}>
                I'm <strong style={{ color: 'var(--text-main)' }}>Jonalyn Agno</strong>, I'm an IT student who enjoys 
                exploring technology while balancing life with music, games, movies, and random late-night 
                series marathons. I also play the guitar whenever I want to unwind, because sometimes music says 
                things words cannot.
              </p>
              <p style={{ color: 'var(--text-muted)', lineHeight: 1.8, fontSize: '0.95rem', marginTop: '1rem' }}>
                People often describe me as soft, understanding, and open-minded, and I think that shows in how much 
                I value the people around me. Outside of academics and hobbies, I'm also a proud 
                loving tita whose favorite people will always be my nephews. My biggest strength and 
                weakness is my family—they're the reason I keep pushing myself to dream bigger, 
                work harder, and hopefully build a future where I can give them the life they deserve.
              </p>
            </div>

            {/* Personal Details */}
            <div style={{
              background: 'var(--bg-card)',
              border: '1px solid var(--border)',
              borderRadius: '20px',
              padding: '2 rem',
            }}>
              <h2 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--primary-light)', marginBottom: '1.25rem' }}>
                📋 Personal Details
              </h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {details.map((item) => (
                  <div key={item.label} style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.8rem',
                    padding: '0.6rem 0.70rem',
                    borderRadius: '8px',
                    background: 'var(--bg-card2)',
                  }}>
                    <span style={{ fontSize: '1rem' }}>{item.icon}</span>
                    <span style={{ color: 'var(--text-muted)', fontSize: '0.8rem', minWidth: '65px' }}>
                      {item.label}
                    </span>
                    <span style={{ color: 'var(--text-main)', fontSize: '0.8rem', fontWeight: 500 }}>
                      {item.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right — Profile Picture */}
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '1.5rem',
          }}>
            {/* Profile Picture */}
            <div style={{
              width: '220px',
              height: '220px',
              borderRadius: '20px',
              border: '3px solid var(--accent)',
              overflow: 'hidden',
              boxShadow: '0 0 40px rgba(6,182,212,0.3)',
              background: 'var(--bg-card2)',
            }}>
              <img
                src="profile.jpg"
                alt="Profile"
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </div>

            {/* Name badge under photo */}
            <div style={{
              textAlign: 'center',
              background: 'var(--bg-card)',
              border: '1px solid var(--border)',
              borderRadius: '12px',
              padding: '1rem 1.5rem',
            }}>
              <p style={{ fontWeight: 700, fontSize: '1rem', color: 'var(--text-main)' }}>Jonalyn Agno</p>
              <p style={{ color: 'var(--accent)', fontSize: '0.85rem', marginTop: '0.25rem' }}>IT Student</p>
              <div style={{
                marginTop: '0.75rem',
                padding: '0.35rem 0.85rem',
                background: 'rgba(6,182,212,0.1)',
                border: '1px solid rgba(6,182,212,0.3)',
                borderRadius: '50px',
                fontSize: '0.78rem',
                color: 'var(--primary-light)',
              }}>
                🟢 Open to Opportunities
              </div>
            </div>
          </div>
        </div>

        {/* Quote Section */}
        <div style={{
          background: 'linear-gradient(135deg, rgba(14,116,144,0.2), rgba(6,182,212,0.05))',
          border: '1px solid rgba(34,211,238,0.2)',
          borderRadius: '16px',
          padding: '2rem',
          textAlign: 'center',
          position: 'relative',
        }}>
          <span style={{
            fontSize: '4rem',
            color: 'var(--primary)',
            lineHeight: 1,
            position: 'absolute',
            top: '0.5rem',
            left: '1.5rem',
            opacity: 0.4,
          }}>"</span>
          <p style={{
            fontSize: '1.15rem',
            color: 'var(--text-main)',
            fontStyle: 'italic',
            lineHeight: 1.8,
            maxWidth: '600px',
            margin: '0 auto',
            zIndex: 1,
            position: 'relative',
          }}>
            I am the main character of my life. I am writing my own story now, and protecting my peace is part of the plot.
          </p>
          <p style={{ color: 'var(--accent)', fontSize: '0.85rem', marginTop: '1rem' }}>— Jeon Jungkook</p>
        </div>

        {/* Fun Facts */}
        <div style={{
          background: 'var(--bg-card)',
          border: '1px solid var(--border)',
          borderRadius: '16px',
          padding: '1.75rem',
        }}>
          <h2 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--primary-light)', marginBottom: '1.25rem' }}>
            ⚡ Fun Facts About Me
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '0.75rem' }}>
            {funFacts.map((fact, i) => (
              <div key={i} style={{
                padding: '0.85rem 1rem',
                background: 'var(--bg-card2)',
                border: '1px solid var(--border)',
                borderRadius: '10px',
                fontSize: '0.9rem',
                color: 'var(--text-muted)',
                lineHeight: 1.5,
              }}>
                {fact}
              </div>
            ))}
          </div>
        </div>

      </main>
    </div>
  )
}