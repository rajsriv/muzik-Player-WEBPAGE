import { useState, useEffect } from 'react'
import styles from './Navbar.module.css'

const NAV_LINKS = [
  { label: 'HOME',        href: '#home' },
  { label: 'FEATURES',    href: '#features' },
  { label: 'SCREENSHOTS', href: '#screenshots' },
  { label: 'THEMES',      href: '#themes' },
  { label: 'TECH',        href: '#tech' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen]         = useState(false)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  return (
    <nav className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`} id="navbar">
      <div className={`container ${styles.inner}`}>
        <div className={`${styles.leftGroup} onload`}>
          <div className={styles.brandMark}>M</div>
          <div className={styles.brandInfo}>
            <div className={styles.brandName}>MUZIK PLAYER</div>
            <div className={styles.brandSub}>
              <span>Android · Kotlin · Jetpack Compose</span>
              <span className={styles.credit}>Made with intent by @rajsriv</span>
            </div>
          </div>
        </div>

        <div className={`${styles.rightGroup} onload delay-1`}>
          <div className={styles.links}>
            {NAV_LINKS.map(l => (
              <a key={l.label} href={l.href} className={styles.link}>{l.label}</a>
            ))}
          </div>
          
          <button
            className={styles.hamburger}
            onClick={() => setOpen(o => !o)}
            aria-label="Toggle menu"
            id="nav-hamburger"
          >
            <span className={`${styles.bar} ${open ? styles.b1 : ''}`} />
            <span className={`${styles.bar} ${open ? styles.b2 : ''}`} />
            <span className={`${styles.bar} ${open ? styles.b3 : ''}`} />
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div className={styles.drawer}>
          {NAV_LINKS.map(({ label, href }) => (
            <a key={label} href={href} className={styles.drawerLink} onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
          <a
            href="https://github.com/rajsriv/muzik-Player"
            target="_blank"
            rel="noopener noreferrer"
            className={`capsule capsule-primary ${styles.drawerCta}`}
          >
            GitHub ↗
          </a>
        </div>
      )}
    </nav>
  )
}
