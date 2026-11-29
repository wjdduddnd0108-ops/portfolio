import { useLang } from '../i18n.jsx'

export default function Hero() {
  const { profile, t } = useLang()

  return (
    <section className="hero" id="top">
      <div className="container hero__inner">
        <p className="hero__role">{profile.role}</p>
        <h1 className="hero__title">
          {profile.headline.split('\n').map((line) => (
            <span key={line}>{line}</span>
          ))}
        </h1>
        <p className="hero__intro">
          {t.hero.greetingBefore}
          <strong>{profile.name}</strong>
          {t.hero.greetingAfter}
          {profile.intro}
        </p>
        <div className="hero__actions">
          <a className="btn btn--primary" href="#projects">
            {t.hero.viewProjects}
          </a>
          <a className="btn btn--ghost" href={profile.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
        </div>

        <dl className="hero__facts">
          <div>
            <dt>Projects</dt>
            <dd>{t.hero.projectsFact}</dd>
          </div>
          <div>
            <dt>Certificates</dt>
            <dd>{t.hero.certificatesFact}</dd>
          </div>
          <div>
            <dt>Main Stack</dt>
            <dd>Java · Spring Boot · React · Oracle</dd>
          </div>
        </dl>
      </div>
    </section>
  )
}
