import { useEffect, useRef, Fragment } from 'react'
import styles from './Features.module.css'

const FEATURES = [
  {
    tag: '01',
    title: 'Capsule Controls',
    desc: 'Playback lives in a persistent floating pill strip — always visible, never in the way.',
    colorClass: 'var(--card-olive)',
    textClass: 'text-dark',
  },
  {
    tag: '02',
    title: 'Swipeable Cards',
    desc: 'Browse your library as an immersive card stack. No lists. Just cover art.',
    colorClass: 'var(--card-sand)',
    textClass: 'text-dark',
  },
  {
    tag: '03',
    title: 'Tape View',
    desc: 'A retro cassette visualization reimagined. Analog soul, digital precision.',
    colorClass: 'var(--card-peach)',
    textClass: 'text-dark',
  },
  {
    tag: '04',
    title: 'Live Accent Colors',
    desc: 'The UI samples your album art and repaints icons, cards, and backgrounds in real time.',
    colorClass: 'var(--card-white)',
    textClass: 'text-dark',
  },
  {
    tag: '05',
    title: 'Palette Engine',
    desc: 'Four curated visual palettes. One tap — the entire UI repaints. No restart.',
    colorClass: 'var(--card-dark)',
    textClass: 'text-light',
  },
  {
    tag: '06',
    title: 'Ambient Lyrics',
    desc: 'Full-screen lyrics rendered in the mood and color of the current track.',
    colorClass: 'var(--card-orange)',
    textClass: 'text-light',
  },
]

export default function Features({ collapsed }) {
  const ref = useRef(null)

  useEffect(() => {
    const obs = new IntersectionObserver(
      es => es.forEach(e => e.isIntersecting && e.target.classList.add('visible')),
      { threshold: 0.12 }
    )
    ref.current?.querySelectorAll('.reveal').forEach(el => obs.observe(el))
    return () => obs.disconnect()
  }, [collapsed])

  return (
    <div className="contents" ref={ref}>

      {/* Header Card */}
      <div className={`bento-card ${styles.headerCard} reveal text-light`} id="features">
        <div className={styles.headerLeft}>
          <div className="section-pill">
            <span className="label">Design</span>
          </div>
          <h2 className={`heading-lg ${styles.title}`}>
            FEEL&#8209;FIRST<br />DESIGN
          </h2>
        </div>
        <p className={`body-md ${styles.headerDesc} muted-light`}>
          Every interaction was designed from the UI outward — not feature-first, but feel-first.
          Six ways the experience speaks for itself.
        </p>
      </div>

      {/* Feature Cards or Collapsed Row */}
      {collapsed && (
        <div className={`${styles.collapsedRow} reveal`} id="features-collapsed">
          {FEATURES.map(({ tag, title, colorClass, textClass }, i) => (
            <Fragment key={title}>
              {i === 4 && <div className={styles.lineBreak} />}
              <span 
                className={`${styles.circleItem} ${textClass} ${i === 4 ? styles.borderWhite : ''}`} 
                title={title}
                style={{ background: colorClass, viewTransitionName: `feat-${tag}` }}
              >
                {tag}
              </span>
            </Fragment>
          ))}
        </div>
      )}

      <div className={`${styles.sliderWrapper} ${collapsed ? styles.hideOnDesktop : ''}`}>
        {FEATURES.map(({ tag, title, desc }, i) => (
          <div
            key={title}
            className={`bento-card ${styles.itemCard} reveal text-dark`}
            style={{ transitionDelay: `${i * 0.06}s`, viewTransitionName: `feat-${tag}` }}
            id={`feature-${tag}`}
          >
            <div className={styles.itemTop}>
              <span className={`capsule capsule-tag ${styles.itemTag}`}>{tag}</span>
              <div className={styles.itemArrow}>→</div>
            </div>
            <div className={styles.itemBody}>
              <h3 className={`heading-md ${styles.itemTitle}`}>{title}</h3>
              <p className={`body-md ${styles.itemDesc} muted-dark`}>
                {desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
