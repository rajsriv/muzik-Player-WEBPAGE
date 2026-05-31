import PhoneBezel from './PhoneBezel'
import styles from './Hero.module.css'

export default function Hero() {
  return (
    <section className={`bento-card ${styles.hero} text-dark`} id="home">
      <div className={styles.inner}>

        {/* Left — copy column */}
        <div className={styles.copy}>

          {/* Eyebrow pill */}
          <div className={`${styles.eyebrow} onload delay-1`}>
            <span className={styles.eyebrowDot} />
            <span className="label">Android Music Player</span>
          </div>

          {/* Big editorial headline */}
          <h1 className={`heading-xl ${styles.headline} onload delay-2`}>
            <span>YOUR</span>
            <span className={styles.outlineTextDesktop}>MUZIK</span>
            <span className={styles.outlineTextMobile}>
              <svg viewBox="0 0 162 48" style={{ width: '100%', height: 'auto', display: 'block', overflow: 'visible' }}>
                <text
                  x="0"
                  y="40"
                  fontFamily="Inter, sans-serif"
                  fontWeight="800"
                  fontSize="48"
                  fill="var(--ink-dark)"
                  stroke="var(--ink-dark)"
                  strokeWidth="1.5"
                  letterSpacing="-0.04em"
                >
                  MUZIK
                </text>
              </svg>
            </span>
            <span>YOUR</span>
            <span>VIBE</span>
          </h1>

          {/* Short descriptor */}
          <p className={`body-md ${styles.sub} onload delay-3`}>
            Capsule controls. Live album-art accents.<br />
            A one-tap theming engine. Built entirely in<br />
            Kotlin &amp; Jetpack Compose.
          </p>

          {/* CTA row */}
          <div className={`${styles.actions} onload delay-4`}>
            <a
              href="https://github.com/rajsriv/muzik-Player"
              target="_blank"
              rel="noopener noreferrer"
              className={`capsule capsule-primary`}
              id="hero-github-btn"
            >
              View on GitHub
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M7 17L17 7M17 7H7M17 7v10" />
              </svg>
            </a>
            <a href="#screenshots" className={`capsule capsule-outline`} id="hero-screenshots-btn">
              See Screens
            </a>
          </div>

          {/* Stat strip */}
          <div className={`${styles.stats} onload delay-4`}>
            {[
              { num: '12', label: 'Palettes' },
              { num: '2', label: 'Player views' },
              { num: '3', label: 'Lyrics Mode' },
            ].map(({ num, label }) => (
              <div key={label} className={styles.stat}>
                <span className={styles.statNum}>{num}</span>
                <span className={styles.statLabel}>{label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right — phone cluster */}
        <div className={styles.phones}>
          <div className={`${styles.phoneA} ${styles.heroPhoneA}`}>
            <PhoneBezel src="/screenshots/home.png" alt="Home" delay={0} />
          </div>
          <div className={`${styles.phoneB} ${styles.heroPhoneB}`}>
            <PhoneBezel src="/screenshots/cards.png" alt="Cards" delay={0.7} />
          </div>
        </div>
      </div>
    </section>
  )
}
