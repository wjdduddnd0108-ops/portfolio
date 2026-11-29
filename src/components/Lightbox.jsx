import { useEffect } from 'react'
import { useLang } from '../i18n.jsx'

export default function Lightbox({ images, index, onChange, onClose }) {
  const { t } = useLang()
  const hasMany = images.length > 1
  const prev = () => onChange((index - 1 + images.length) % images.length)
  const next = () => onChange((index + 1) % images.length)

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (hasMany && e.key === 'ArrowLeft') prev()
      if (hasMany && e.key === 'ArrowRight') next()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  return (
    <div className="lightbox" onClick={onClose} role="dialog" aria-modal="true" aria-label={t.lightbox.label}>
      <img src={images[index]} alt="" onClick={(e) => e.stopPropagation()} />
      <button type="button" className="lightbox__close" onClick={onClose} aria-label={t.lightbox.close}>
        ✕
      </button>
      {hasMany && (
        <>
          <button type="button" className="lightbox__nav lightbox__nav--prev" onClick={(e) => { e.stopPropagation(); prev() }} aria-label={t.lightbox.prev}>
            ‹
          </button>
          <button type="button" className="lightbox__nav lightbox__nav--next" onClick={(e) => { e.stopPropagation(); next() }} aria-label={t.lightbox.next}>
            ›
          </button>
          <span className="lightbox__count">
            {index + 1} / {images.length}
          </span>
        </>
      )}
    </div>
  )
}
