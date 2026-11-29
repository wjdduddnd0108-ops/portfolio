// 언어(ko/en) 상태를 관리합니다. 라이브러리 없이 React Context만 사용합니다.
// 우선순위: 주소의 ?lang=en|ko → 마지막으로 고른 언어(localStorage) → 한국어
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import * as profileKo from './data/profile.js'
import * as profileEn from './data/profile.en.js'
import { projects as projectsKo } from './data/projects.js'
import { projects as projectsEn } from './data/projects.en.js'
import { ui } from './data/ui.js'

const LANGS = ['ko', 'en']
const STORAGE_KEY = 'portfolio-lang'

const content = {
  ko: { ...profileKo, projects: projectsKo, t: ui.ko },
  en: { ...profileEn, projects: projectsEn, t: ui.en },
}

function readInitialLang() {
  try {
    const fromUrl = new URLSearchParams(window.location.search).get('lang')
    if (LANGS.includes(fromUrl)) return fromUrl
  } catch {
    // 주소를 읽을 수 없는 환경이면 다음 단계로
  }
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    if (LANGS.includes(saved)) return saved
  } catch {
    // 저장소를 쓸 수 없는 환경(사생활 보호 모드 등)
  }
  return 'ko'
}

const LanguageContext = createContext(null)

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(readInitialLang)

  const setLang = useCallback((next) => {
    if (LANGS.includes(next)) setLangState(next)
  }, [])

  useEffect(() => {
    const { t } = content[lang]
    document.documentElement.lang = lang
    document.title = t.meta.title
    document.querySelector('meta[name="description"]')?.setAttribute('content', t.meta.description)

    try {
      window.localStorage.setItem(STORAGE_KEY, lang)
    } catch {
      // 저장이 안 돼도 화면은 그대로 동작
    }

    // 주소도 현재 언어에 맞춰 둡니다 (영어: ?lang=en, 한국어: 파라미터 없음).
    // 그래야 ?lang=en으로 들어와 KO를 고른 뒤 새로고침해도 KO가 유지됩니다.
    try {
      const url = new URL(window.location.href)
      if (lang === 'en') url.searchParams.set('lang', 'en')
      else url.searchParams.delete('lang')
      if (url.href !== window.location.href) window.history.replaceState(null, '', url)
    } catch {
      // 주소를 바꿀 수 없는 환경이면 무시
    }
  }, [lang])

  const value = useMemo(() => ({ lang, setLang, ...content[lang] }), [lang, setLang])
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

// { lang, setLang, t, profile, strengths, skills, certificates, education, growth, projects }
export function useLang() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLang은 LanguageProvider 안에서만 쓸 수 있습니다.')
  return ctx
}
