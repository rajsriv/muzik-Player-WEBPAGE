import { useEffect, useRef } from 'react'
import styles from './TechStack.module.css'

const STACK = [
  'Kotlin', 'Jetpack Compose', 'MVVM', 'MediaStore',
  'AnimatedVisibility', 'StateFlow', 'Custom Service', 'AGP 8.1.1',
]

const ARCH = [
  { step: '01', title: 'UI Layer',      sub: 'Compose Screens observe StateFlow' },
  { step: '02', title: 'ViewModel',     sub: 'Manages player state and accent color' },
  { step: '03', title: 'Media Service', sub: 'Handles audio focus and background play' },
  { step: '04', title: 'Data Layer',    sub: 'Audio sourced via Android MediaStore' },
]

export default function TechStack() {
  const ref = useRef(null)

  useEffect(() => {
    const obs = new IntersectionObserver(
      es => es.forEach(e => e.isIntersecting && e.target.classList.add('visible')),
      { threshold: 0.12 }
    )
    ref.current?.querySelectorAll('.reveal').forEach(el => obs.observe(el))
    return () => obs.disconnect()
  }, [])

  return (
    <div className={`bento-card ${styles.techCard} text-dark reveal`} id="tech" ref={ref}>
      <div className={styles.header}>
        <div className="section-pill text-dark"><span className="label">Under the Hood</span></div>
        <h2 className={`heading-lg ${styles.title}`}>BUILT WITH<br />INTENT.</h2>
      </div>

      <div className={styles.inner}>
        {/* Stack pills */}
        <div className={styles.col}>
          <p className="label" style={{ marginBottom: 20 }}>Tech Stack</p>
          <div className={styles.pills}>
            {STACK.map(s => (
              <span key={s} className={`capsule capsule-outline ${styles.stackPill}`} id={`stack-${s.toLowerCase().replace(/\s+/g,'-')}`}>
                {s}
              </span>
            ))}
          </div>
        </div>

        {/* Architecture steps */}
        <div className={styles.col}>
          <p className="label" style={{ marginBottom: 20 }}>Architecture (MVVM)</p>
          <div className={styles.arch}>
            {ARCH.map(({ step, title, sub }, i) => (
              <div key={step} className={styles.archRow}>
                <div className={styles.archStepWrap}>
                  <span className={`capsule capsule-tag ${styles.archStep}`}>{step}</span>
                  {i < ARCH.length - 1 && <div className={styles.archLine} />}
                </div>
                <div className={styles.archText}>
                  <span className={styles.archTitle}>{title}</span>
                  <span className={`body-md ${styles.archSub} muted-dark`}>{sub}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
