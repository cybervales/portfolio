const TECH = 'Claude AI · Azure · AWS · GCP · Terraform · RAG · React · Python · Agent Architecture · Vector DBs · Cybersecurity · CI/CD · SAFe 6.0 · '

export default function MarqueeStrip() {
  return (
    <div className="marquee-outer">
      <div className="marquee-track">
        <span className="marquee-text">{TECH}</span>
        <span className="marquee-text" aria-hidden="true">{TECH}</span>
      </div>
    </div>
  )
}
