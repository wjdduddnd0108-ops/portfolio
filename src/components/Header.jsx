import { useLang } from '../i18n.jsx'

const LANG_OPTIONS = [
  { code: 'ko', label: 'KO' },
  { code: 'en', label: 'EN' },
]

export default function Header() {
  const { lang, setLang, profile, t } = useLang()

  return (
    <header className="header">
      <div className="container header__inner">
        <a href="#top" className="header__logo">
          {profile.name}
          <span>Portfolio</span>
        </a>
        <nav className="header__nav" aria-label={t.header.navLabel}>
          {t.header.nav.map((m) => (
            <a key={m.href} href={m.href}>
              {m.label}
            </a>
          ))}
        </nav>
        <div className="lang-toggle" role="group" aria-label={t.header.langLabel}>
          {LANG_OPTIONS.map((o, i) => (
            <span key={o.code} className="lang-toggle__item">
              {i > 0 && <span className="lang-toggle__sep" aria-hidden="true">|</span>}
              <button
                type="button"
                lang={o.code}
                aria-pressed={lang === o.code}
                className={`lang-toggle__btn ${lang === o.code ? 'lang-toggle__btn--active' : ''}`}
                onClick={() => setLang(o.code)}
              >
                {o.label}
              </button>
            </span>
          ))}
        </div>
      </div>
    </header>
  )
}
