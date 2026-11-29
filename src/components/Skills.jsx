import Section from './Section.jsx'
import { useLang } from '../i18n.jsx'

export default function Skills() {
  const { skills, t } = useLang()
  return (
    <Section id="skills" index="02" title={t.sections.skills} tone="alt">
      <div className="skills">
        {skills.map((g) => (
          <div key={g.group} className="skills__group">
            <h3>
              {g.group}
              {g.note && <small className="skills__note">{g.note}</small>}
            </h3>
            <ul className="chips">
              {g.items.map((item) => (
                <li key={item} className={`chip ${g.extra ? 'chip--extra' : ''}`}>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  )
}
