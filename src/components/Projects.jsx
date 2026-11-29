import Section from './Section.jsx'
import { useLang } from '../i18n.jsx'

export default function Projects({ projects, onOpen }) {
  const { t } = useLang()
  return (
    <Section id="projects" index="03" title={t.sections.projects} desc={t.sections.projectsDesc}>
      <div className="projects">
        {projects.map((p) => (
          <button
            key={p.id}
            type="button"
            className={`project-card ${p.device === 'phone' ? 'project-card--phone' : ''}`}
            onClick={() => onOpen(p.id)}
          >
            <div className="project-card__thumb">
              <img src={p.cover} alt={t.card.coverAlt(p.name)} loading="lazy" />
              {p.highlight && <span className="badge badge--launch project-card__ribbon">{p.highlight}</span>}
            </div>
            <div className="project-card__body">
              <div className="project-card__meta">
                <span className="badge">{p.label}</span>
                <span>{p.period}</span>
                <span>{t.card.team(p.team)}</span>
              </div>
              <h3>
                {p.name} <small>{p.subtitle}</small>
              </h3>
              <p>{p.summary}</p>
              {p.facts && <p className="project-card__facts">{p.facts.join(' · ')}</p>}
              <p className="project-card__role">
                <strong>{t.card.role}</strong> {p.myRole}
              </p>
              <ul className="chips chips--sm">
                {p.stack.slice(0, 7).map((s) => (
                  <li key={s} className="chip">
                    {s}
                  </li>
                ))}
                {p.stack.length > 7 && <li className="chip chip--more">+{p.stack.length - 7}</li>}
              </ul>
              <span className="project-card__more">{t.card.more}</span>
            </div>
          </button>
        ))}
      </div>
    </Section>
  )
}
