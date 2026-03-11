import { projects } from '../data/projects'

export default function Projects() {
  return (
    <section id="projects" className="projects reveal">
      <div className="section-label">FEATURED WORK</div>
      <div className="projects__grid">
        {projects.map(project => (
          <div
            key={project.id}
            className="project-card"
            style={{ '--card-accent': project.accent }}
          >
            <div className="project-card__icon">
              <div className="project-card__icon-inner" />
            </div>
            <h3 className="project-card__title">{project.title}</h3>
            <p className="project-card__desc">{project.description}</p>
            <div className="project-card__tags">
              {project.tags.map((tag, i) => (
                <span
                  key={tag}
                  className={`project-card__tag${i === 0 ? ' project-card__tag--accent' : ''}`}
                >
                  {tag}
                </span>
              ))}
            </div>
            <div className="project-card__links">
              <a href={project.github} target="_blank" rel="noreferrer" className="project-card__link">
                GitHub ↗
              </a>
              <a href={project.demo} className="project-card__link">
                Live Demo ↗
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
