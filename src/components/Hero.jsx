export default function Hero() {
  const scrollToProjects = () =>
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section className="hero">
      <div className="hero__bg" />
      <div className="hero__inner">
        <div className="hero__left">
          <div className="hero__terminal">
            <span className="hero__prompt">~/cybervales $</span>
            <span className="hero__whoami">
              whoami<span className="hero__whoami-result"> → AI &amp; Cloud Engineer</span>
            </span>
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
    </section>
  )
}
