import Section from './Section.jsx'
import { useLang } from '../i18n.jsx'

export default function Credentials() {
  const { certificates, education, t } = useLang()
  return (
    <Section id="credentials" index="05" title={t.sections.credentials}>
      <div className="credentials">
        <div>
          <h3 className="detail__label">{t.sections.certificates}</h3>
          <ul className="timeline">
            {certificates.map((c) => (
              <li key={c.name}>
                <span className="timeline__date">{c.date}</span>
                <div>
                  <strong>{c.name}</strong>
                  <span>{c.issuer}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="detail__label">{t.sections.education}</h3>
          <ul className="timeline">
            {education.map((e) => (
              <li key={e.name}>
                <span className="timeline__date">{e.period}</span>
                <div>
                  <strong>{e.name}</strong>
                  <span>{e.detail}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  )
}
