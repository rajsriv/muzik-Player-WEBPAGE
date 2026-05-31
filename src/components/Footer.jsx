import styles from './Footer.module.css'

export default function Footer() {
  return (
    <div className={`bento-card ${styles.footerCard} text-light`} id="footer">
      {/* Big CTA */}
      <div className={styles.cta}>
        <h2 className={`heading-xl ${styles.ctaHeading}`}>
          READY<br />
          <span className={styles.ctaOutline}>TO VIBE?</span>
        </h2>
        <div className={styles.ctaRight}>
          <p className="body-md muted-light" style={{ maxWidth: 320 }}>
            Clone the repo, build it, and let the capsules control your music.
          </p>
          <div className={styles.ctaActions}>
            <a
              href="https://github.com/rajsriv/muzik-Player"
              target="_blank"
              rel="noopener noreferrer"
              className="capsule capsule-primary"
              id="footer-github-btn"
            >
              Star on GitHub ↗
            </a>
            <a href="#home" className="capsule capsule-outline" id="footer-top-btn">
              Back to top ↑
            </a>
          </div>
        </div>
      </div>


      {/* Bottom bar */}
      <div className={styles.bottom} style={{ marginTop: 64, borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: 32 }}>
        <div className={styles.brand}>
          <div className={styles.brandMark}>M</div>
          <div>
            <div className={styles.brandName}>Muzik</div>
            <div className={styles.brandSub}>Android Local Player</div>
          </div>
        </div>

        <div className={styles.links}>
          <a href="#/privacy" className={styles.link}>Privacy Policy</a>
          <a href="https://github.com/rajsriv" target="_blank" rel="noopener noreferrer" className={styles.link}>Developer</a>
        </div>

        <div className={styles.credit}>
          Designed & Built by <a href="https://github.com/rajsriv" className={styles.creditLink} target="_blank" rel="noopener noreferrer">Raj Srivastava</a>
        </div>
      </div>

    </div>
  )
}
