const columns = [
  {
    title: 'Cloud & Infrastructure',
    icon: '☁',
    items: ['Azure · AWS · GCP', 'Terraform · IaC', 'CI/CD Pipelines'],
    description: 'Specializing in highly-available, scalable cloud-native architectures.',
  },
  {
    title: 'AI & Intelligent Systems',
    icon: '⚡',
    items: ['Claude · RAG · Agents', 'Vector DBs · Embeddings', 'LLM Architecture'],
    description: 'Building the bridge between static data and intelligent agentic workflows.',
  },
  {
    title: 'Security & Delivery',
    icon: '🛡',
    items: ['Cybersecurity Background', 'SAFe 6.0 · AI Leader', 'Enterprise Delivery'],
    description: 'Ensuring every intelligence solution is secure, compliant, and delivered at scale.',
  },
]

export default function Expertise() {
  return (
    <section className="expertise reveal">
      <div className="section-label">EXPERTISE</div>
      <div className="expertise__list">
        {columns.map(col => (
          <div key={col.title} className="expertise__row">
            <div className="expertise__row-header">
              <span className="expertise__row-icon">{col.icon}</span>
              <h3 className="expertise__row-title">{col.title}</h3>
            </div>
            <div className="expertise__row-content">
              <p className="expertise__row-desc">{col.description}</p>
              <div className="expertise__row-tags">
                {col.items.map(item => (
                  <span key={item} className="expertise__row-tag">{item}</span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
