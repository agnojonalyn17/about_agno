'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const navLinks = [
  { href: '/home',         label: 'Home',            icon: '🏠' },
  { href: '/about',        label: 'About Me',         icon: '👤' },
  { href: '/skills',       label: 'Skills',           icon: '💡' },
  { href: '/projects',     label: 'Projects',         icon: '🚀' },
  { href: '/hobbies',      label: 'Hobbies',          icon: '🎮' },
  { href: '/education',    label: 'Education',        icon: '🎓' },
  { href: '/achievements', label: 'Achievements',     icon: '🏆' },
  { href: '/resume',       label: 'Resume/CV',        icon: '📄' },
  { href: '/contact',      label: 'Contact',          icon: '📬' },
  { href: '/gallery',      label: 'Gallery',          icon: '🖼️' },
]

export default function Sidebar() {
  const pathname = usePathname()

  return (
    <aside style={{
      width: '220px',
      minHeight: '100vh',
      background: 'var(--bg-card)',
      borderRight: '1px solid var(--border)',
      display: 'flex',
      flexDirection: 'column',
      padding: '2rem 0',
      position: 'fixed',
      top: 0,
      left: 0,
      zIndex: 100,
    }}>
      {/* Logo */}
      <div style={{
        padding: '0 1.5rem 2rem',
        borderBottom: '1px solid var(--border)',
        marginBottom: '1rem',
      }}>
        <span style={{
          fontSize: '1.2rem',
          fontWeight: 700,
          color: 'var(--primary-light)',
          letterSpacing: '0.05em',
        }}>
          My Portfolio
        </span>
      </div>

      {/* Links */}
      <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem', padding: '0 0.75rem' }}>
        {navLinks.map(link => {
          const isActive = pathname === link.href
          return (
            <Link key={link.href} href={link.href} style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem',
              padding: '0.65rem 0.75rem',
              borderRadius: '8px',
              textDecoration: 'none',
              fontSize: '0.9rem',
              fontWeight: isActive ? 600 : 400,
              color: isActive ? 'var(--primary-light)' : 'var(--text-muted)',
              background: isActive ? 'rgba(34,211,238,0.08)' : 'transparent',
              borderLeft: isActive ? '3px solid var(--accent)' : '3px solid transparent',
              transition: 'all 0.2s ease',
            }}>
              <span>{link.icon}</span>
              <span>{link.label}</span>
            </Link>
          )
        })}
      </nav>
    </aside>
  )
}