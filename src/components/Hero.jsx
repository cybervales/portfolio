import { useState, useRef, useEffect } from 'react'
import MarqueeStrip from './MarqueeStrip'

export default function Hero() {
  const scrollToProjects = () =>
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })

  const [history, setHistory] = useState([
    { cmd: 'whoami', result: ' → AI & Cloud Engineer' }
  ])
  const [input, setInput] = useState('')
  const inputRef = useRef(null)

  const handleCommand = (e) => {
    if (e.key === 'Enter') {
      const cmd = input.trim().toLowerCase()
      let result = ''

      if (cmd === 'whoami') result = ' → AI & Cloud Engineer'
      else if (cmd === 'help') result = ' → available commands: whoami, help, projects, resume, clear'
      else if (cmd === 'projects') {
        result = ' → scrolling to projects...'
        scrollToProjects()
      }
      else if (cmd === 'resume') {
        result = ' → Opening resume.pdf...'
        window.open('#', '_blank') // Placeholder for real resume link
      }
      else if (cmd === 'clear') {
        setHistory([])
        setInput('')
        return
      }
      else if (cmd !== '') result = ` → command not found: ${cmd}`

      if (cmd !== '') {
        setHistory(prev => [...prev, { cmd, result }])
      }
      setInput('')
    }
  }

  // Auto-scroll to bottom of terminal
  const terminalRef = useRef(null)
  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight
    }
  }, [history])

  return (
    <section className="hero">
      <div className="hero__bg" />
      <div className="hero__inner">
        <div className="hero__left">
          <div className="hero__terminal" ref={terminalRef} onClick={() => inputRef.current?.focus()}>
            {history.map((entry, i) => (
              <div key={i} className="hero__terminal-line">
                <span className="hero__prompt">~/cybervales $</span>
                <span className="hero__cmd">{entry.cmd}</span>
                <span className="hero__result">{entry.result}</span>
              </div>
            ))}
            <div className="hero__terminal-line hero__terminal-input-line">
              <span className="hero__prompt">~/cybervales $</span>
              <input
                ref={inputRef}
                type="text"
                className="hero__terminal-input"
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={handleCommand}
                spellCheck="false"
                autoComplete="off"
                autoFocus
              />
            </div>
          </div>
          <h1 className="hero__title">
            I build the AI<br />
            <span className="hero__title-stroke">your competitors</span><br />
            are still planning.
          </h1>
          <div className="hero__ctas">
            <button className="hero__cta hero__cta--primary" onClick={scrollToProjects}>
              VIEW MY WORK ↓
            </button>
            <a href="#" className="hero__cta hero__cta--secondary" onClick={e => e.preventDefault()}>
              Upwork ↗
            </a>
          </div>
        </div>
        <div className="hero__stats">
          <div className="hero__stat">
            <span className="hero__stat-value">5+</span>
            <span className="hero__stat-label">YEARS</span>
          </div>
          <div className="hero__stat">
            <span className="hero__stat-value">3</span>
            <span className="hero__stat-label">DEMOS</span>
          </div>
          <div className="hero__stat">
            <span className="hero__stat-value">4</span>
            <span className="hero__stat-label">CERTS</span>
          </div>
          <div className="hero__stat hero__stat--open">
            <span className="hero__stat-open-text">OPEN<br />TO WORK</span>
          </div>
        </div>
      </div>
      
      {/* Marquee and Scroll Indicator Group */}
      <div className="hero__bottom">
        <MarqueeStrip />
        <div className="hero__scroll-indicator" onClick={scrollToProjects}>
          <div className="hero__scroll-mouse">
            <div className="hero__scroll-wheel" />
          </div>
          <span className="hero__scroll-text">SCROLL</span>
        </div>
      </div>
    </section>
  )
}
