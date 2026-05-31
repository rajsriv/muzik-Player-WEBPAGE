import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Features from './components/Features'
import Screenshots from './components/Screenshots'
import ThemeShowcase from './components/ThemeShowcase'
import TechStack from './components/TechStack'
import Footer from './components/Footer'
import PolicyPage from './components/PolicyPage'
import { useState, useEffect } from 'react'
import { flushSync } from 'react-dom'

export default function App() {
  const [screensExpanded, setScreensExpanded] = useState(false)
  const [currentHash, setCurrentHash] = useState(window.location.hash)

  useEffect(() => {
    const onHashChange = () => {
      window.scrollTo(0, 0)
      setCurrentHash(window.location.hash)
    }
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  const toggleScreens = (val) => {
    if (!document.startViewTransition) {
      setScreensExpanded(val)
      return
    }
    document.startViewTransition(() => {
      flushSync(() => {
        setScreensExpanded(val)
      })
    })
  }

  // Global scroll reveal observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add('visible')
        }),
      { threshold: 0.12 }
    )
    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [currentHash]) // Re-run when hash changes so new content gets revealed

  return (
    <div className="bento-app">
      <Navbar />
      <main className="bento-grid">
        {currentHash === '#/privacy' ? (
          <PolicyPage />

        ) : (
          <>
            <Hero />
            <Features collapsed={screensExpanded} />
            <Screenshots expanded={screensExpanded} setExpanded={toggleScreens} />
            <ThemeShowcase />
            <TechStack />
          </>
        )}
        <Footer />
      </main>
    </div>
  )
}
