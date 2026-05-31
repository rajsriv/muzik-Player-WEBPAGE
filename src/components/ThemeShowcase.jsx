import { useState, useEffect, useRef } from 'react'
import styles from './ThemeShowcase.module.css'

const PALETTES = [
  { id: 'candy',  name: 'White Candy', tag: 'LIGHT',       
    dot1: '#F8F8F8', dot2: '#E0E0E0', dot3: '#C0C0C0', bgColor: '#F4F4F5', acc: '#000000',
    maskC: '244, 244, 245',
    g1: 'rgba(255, 255, 255, 1)', g2: 'rgba(230, 230, 235, 0.8)', g3: 'rgba(200, 200, 210, 0.5)'
  },
  { id: 'sunset', name: 'Sunset Gold', tag: 'WARM',        
    dot1: '#F59E0B', dot2: '#F97316', dot3: '#EF4444', bgColor: '#F4F4F5', acc: '#F59E0B',
    maskC: '244, 244, 245',
    g1: 'rgba(245, 158, 11, 0.6)', g2: 'rgba(249, 115, 22, 0.7)', g3: 'rgba(239, 68, 68, 0.8)'
  },
  { id: 'ice',    name: 'Ice Blue',    tag: 'COOL',        
    dot1: '#38BDF8', dot2: '#818CF8', dot3: '#6366F1', bgColor: '#F4F4F5', acc: '#38BDF8',
    maskC: '244, 244, 245',
    g1: 'rgba(56, 189, 248, 0.6)', g2: 'rgba(129, 140, 248, 0.7)', g3: 'rgba(99, 102, 241, 0.8)'
  },
  { id: 'neon',   name: 'Neon Pink',   tag: 'HIGH ENERGY', 
    dot1: '#EC4899', dot2: '#F43F5E', dot3: '#A855F7', bgColor: '#F4F4F5', acc: '#EC4899',
    maskC: '244, 244, 245',
    g1: 'rgba(236, 72, 153, 0.6)', g2: 'rgba(244, 63, 94, 0.7)', g3: 'rgba(168, 85, 247, 0.8)'
  },
]

export default function ThemeShowcase() {
  const [active, setActive] = useState(0)
  const [isVisible, setIsVisible] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const obs = new IntersectionObserver(
      es => es.forEach(e => {
        if (e.isIntersecting) setIsVisible(true)
      }),
      { threshold: 0.12 }
    )
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])

  const p = PALETTES[active]
  const isCandy = p.id === 'candy'
  const textColorClass = 'text-dark' // All themes now have a white background

  return (
    <div 
      className={`bento-card ${styles.showcaseCard} ${textColorClass} reveal ${isVisible ? 'visible' : ''}`} 
      id="themes" 
      ref={ref}
      style={{ 
        backgroundColor: p.bgColor, 
        '--acc': p.acc, 
        '--g1': p.g1, '--g2': p.g2, '--g3': p.g3,
        '--mask-c': p.maskC,
        '--grid-shadow': isCandy ? 'rgba(0,0,0,0.06)' : 'rgba(255, 255, 255, 1)',
        '--grid-hl': isCandy ? 'rgba(255,255,255,0.8)' : 'rgba(0, 0, 0, 0.04)',
        '--grid-ambient': isCandy ? 'rgba(0,0,0,0.04)' : 'rgba(255, 255, 255, 0.8)',
        transition: 'background-color 0.8s ease, color 0.8s ease, --g1 0.8s ease, --g2 0.8s ease, --g3 0.8s ease, --grid-shadow 0.8s ease, --grid-hl 0.8s ease, --grid-ambient 0.8s ease',
        zIndex: 0 /* Context for pseudo elements */
      }}
    >
      <div className={styles.header} style={{ position: 'relative', zIndex: 10 }}>
        <div className={`section-pill ${textColorClass}`} style={{ backgroundColor: 'rgba(0,0,0,0.05)' }}><span className="label">Theming</span></div>
        <h2 className={`heading-lg ${styles.title}`}>ONE TAP.<br />NEW WORLD.</h2>
        <p className={`body-md ${styles.sub}`} style={{ opacity: 0.8 }}>
          Four hand-crafted palettes. Tap any to preview — the whole UI repaints instantly.
        </p>
      </div>

      <div className={styles.inner}>
        {/* Palette selector — pill tabs */}
        <div className={styles.tabGroup}>
          {PALETTES.map(({ id, name, dot1, acc }, i) => (
            <button
              key={id}
              id={`palette-${id}`}
              onClick={() => setActive(i)}
              className={`${styles.paletteTab} ${i === active ? styles.paletteTabActive : ''}`}
              style={i === active ? { borderColor: acc === '#FFFFFF' ? '#000' : acc } : {}}
            >
              <div className={styles.paletteTabDot} style={{ background: dot1, border: dot1 === '#F8F8F8' ? '1px solid #ccc' : 'none' }} />
              <span>{name}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
