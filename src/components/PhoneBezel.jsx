import styles from './PhoneBezel.module.css'

export default function PhoneBezel({ src, alt = 'App screenshot', delay = 0, label }) {
  return (
    <div className={styles.wrapper} style={{ '--delay': `${delay}s` }}>
      <div className={styles.imageWrap}>
        <img src={src} alt={alt} className={styles.screenshot} />
      </div>
      {label && (
        <div className={styles.label}>
          <span>{label}</span>
        </div>
      )}
    </div>
  )
}
