const columns = [
  {
    title: 'Cloud & Infrastructure',
    items: ['Azure · AWS · GCP', 'Terraform · IaC', 'CI/CD pipelines'],
  },
  {
    title: 'AI & Intelligent Systems',
    items: ['Claude · RAG · Agents', 'Vector DBs · Embeddings', 'LLM architecture'],
  },
  {
    title: 'Security & Delivery',
    items: ['Cybersecurity background', 'SAFe 6.0 · AI Leader Certified', 'Enterprise delivery'],
  },
]

export default function Expertise() {
  return (
    <section className="expertise reveal">
      <div className="section-label">EXPERTISE</div>
      <div className="expertise__grid">
        {columns.map(col => (
          <div key={col.title} className="expertise__col">
            <h3 className="expertise__col-title">{col.title}</h3>
            {col.items.map(item => (
              <p key={item} className="expertise__col-item">{item}</p>
            ))}
          </div>
        ))}
      </div>
    </section>
  )
}
