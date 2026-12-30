import { Suspense, lazy, useEffect, useState } from 'react'
import Loader from './components/Loader'
import ScrollProgress from './components/ScrollProgress'
import CustomCursor from './components/CustomCursor'
import BackToTop from './components/BackToTop'
import FestiveOverlay from './components/FestiveOverlay'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'

// Toggle this flag to false to disable the holiday overlay in one line.
const ENABLE_FESTIVE_OVERLAY = true

const Timeline = lazy(() => import('./components/Timeline'))
const Services = lazy(() => import('./components/Services'))
const GithubStats = lazy(() => import('./components/GithubStats'))
const Contact = lazy(() => import('./components/Contact'))
const Footer = lazy(() => import('./components/Footer'))

export default function App() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1400)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    document.body.style.overflow = loading ? 'hidden' : 'auto'
  }, [loading])

  return (
    <>
      <Loader show={loading} />
      {ENABLE_FESTIVE_OVERLAY && <FestiveOverlay />}
      <ScrollProgress />
      <CustomCursor />
      <Navbar />

      <main id="main-content">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Suspense fallback={null}>
          <Timeline />
          <Services />
          <GithubStats />
          <Contact />
        </Suspense>
      </main>

      <Suspense fallback={null}>
        <Footer />
      </Suspense>

      <BackToTop />
    </>
  )
}
