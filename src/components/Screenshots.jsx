import { useState, useEffect, useRef } from 'react'
import PhoneBezel from './PhoneBezel'
import styles from './Screenshots.module.css'

const SCREENS = [
  { src: '/screenshots/home.png',      label: 'Home',      desc: 'The starting point. Clean, fast, and driven by your algorithms. Dive back into what you love instantly.', rot: -4 },
  { src: '/screenshots/cards.png',     label: 'Cards',     desc: 'Swipe through your library visually with beautiful, oversized card art that puts the album front and center.', rot: 3 },
  { src: '/screenshots/tape.png',      label: 'Tape View', desc: 'A nostalgic callback to physical media. Watch the tape spin and feel the analog warmth.', rot: -2 },
  { src: '/screenshots/lyrics.png',    label: 'Lyrics',    desc: 'An immersive, ambient canvas that pulses to the beat while your lyrics scroll gracefully.', rot: 5 },
  { src: '/screenshots/settings.png',  label: 'Settings',  desc: 'Fine-tune your audio engine, adjust themes, and sculpt your exact listening environment.', rot: -3 },
  { src: '/screenshots/playlists.png', label: 'Playlists', desc: 'Your curated moods, beautifully stacked and organized for instant access anywhere.', rot: 2 },
]

export default function Screenshots({ expanded, setExpanded }) {
  const [isVisible, setIsVisible] = useState(false)
  const [activeIndex, setActiveIndex] = useState(0)
  const ref = useRef(null)

  useEffect(() => {
    const obs = new IntersectionObserver(
      es => es.forEach(e => {
        if (e.isIntersecting) setIsVisible(true)
      }),
      { threshold: 0.08 }
    )
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])

  // Auto-expand when scrolling down to it
  useEffect(() => {
    if (expanded) return
    const handleAutoExpand = () => {
      if (!ref.current) return
      const rect = ref.current.getBoundingClientRect()
      // Trigger expand when the card reaches the middle of the screen
      if (rect.top <= window.innerHeight * 0.5 && rect.top > 0) {
        setExpanded(true)
        // Scroll perfectly to the top of the section after layout morphs
        setTimeout(() => {
          ref.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
        }, 100)
      }
    }
    window.addEventListener('scroll', handleAutoExpand, { passive: true })
    return () => window.removeEventListener('scroll', handleAutoExpand)
  }, [expanded, setExpanded])

  // Native Sticky Scroll tracking
  useEffect(() => {
    if (!expanded) return

    const handleScroll = () => {
      if (!ref.current) return
      const rect = ref.current.getBoundingClientRect()
      
      // If the top of the container is at or above the viewport, we are inside the sticky area
      if (rect.top <= 0) {
        // rect.top is negative as we scroll down. 
        // 100vh = 1 screen length.
        const scrollDepth = -rect.top
        const viewportHeight = window.innerHeight
        
        // Calculate index based on how many viewport heights we've scrolled past
        let newIndex = Math.floor(scrollDepth / viewportHeight)
        
        // Clamp between 0 and 5 (the 6 screens)
        newIndex = Math.max(0, Math.min(5, newIndex))
        
        if (newIndex !== activeIndex) {
          setActiveIndex(newIndex)
        }
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    // Fire once to set initial state correctly if already scrolled past
    handleScroll()
    
    return () => window.removeEventListener('scroll', handleScroll)
  }, [expanded, activeIndex])

  return (
    <div 
      className={`bento-card ${styles.screenshotsCard} ${expanded ? styles.expanded + ' text-light' : 'text-dark'} reveal ${isVisible ? 'visible' : ''}`} 
      id="screenshots" 
      ref={ref}
    >
      {!expanded ? (
        <div onClick={() => setExpanded(true)} style={{ cursor: 'pointer', height: '100%' }}>
          <div className={styles.header}>
            <div className={`section-pill text-dark`}><span className="label">Screens</span></div>
            <h2 className={`heading-lg ${styles.title}`}>SIX VIEWS.<br />ONE SOUL.</h2>
            <p className={`body-md ${styles.sub} muted-dark`}>
              Every screen is a visual statement — from the floating capsule player to the ambient lyrics canvas.
            </p>
          </div>
        </div>
      ) : (
        <div className={styles.stickyContainer}>
          {/* Top Header */}
          <div className={styles.topHeader}>
            <div className="section-pill text-light"><span className="label">Screens</span></div>
            <h2 className={`heading-lg ${styles.title}`} style={{ marginTop: 24 }}>SIX VIEWS.<br />ONE SOUL.</h2>
          </div>

          {/* Background Massive Text Layer */}
          <div className={styles.bgTextLayer}>
            {SCREENS.map((s, i) => {
              let statusClass = styles.next
              if (i === activeIndex) statusClass = styles.active
              else if (i < activeIndex) statusClass = styles.prev
              return (
                <div key={s.label} className={`${styles.bgText} ${statusClass}`}>
                  {s.label}
                </div>
              )
            })}
          </div>

          {/* Centered Phone Layer */}
          <div className={styles.centerPhoneLayer}>
            {SCREENS.map((s, i) => {
              let statusClass = styles.next
              if (i === activeIndex) statusClass = styles.active
              else if (i < activeIndex) statusClass = styles.prev
              return (
                <div 
                  key={s.label} 
                  className={`${styles.phoneStack} ${statusClass}`}
                  style={{ '--rot': `${s.rot}deg` }}
                >
                  <PhoneBezel src={s.src} alt={s.label} delay={0} />
                </div>
              )
            })}
          </div>

          {/* Bottom Left Detail Layer */}
          <div className={styles.bottomDetailLayer}>
            {SCREENS.map((s, i) => {
              let statusClass = styles.next
              if (i === activeIndex) statusClass = styles.active
              else if (i < activeIndex) statusClass = styles.prev
              return (
                <div key={s.label} className={`${styles.detailItem} ${statusClass}`}>
                  <h3 className={`heading-md ${styles.detailTitle}`}>{s.label}</h3>
                  <p className="body-md muted-light">{s.desc}</p>
                </div>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}
