import { useEffect } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import MarqueeStrip from './components/MarqueeStrip'
import Projects from './components/Projects'
import Expertise from './components/Expertise'
import Footer from './components/Footer'
import './App.css'

export default function App() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach(e => {
          if (e.isIntersecting) e.target.classList.add('visible')
        }),
      { threshold: 0.12 }
    )
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <div className="app">
      <Header />
      <Hero />
      <MarqueeStrip />
      <Projects />
      <Expertise />
      <Footer />
    </div>
  )
}
