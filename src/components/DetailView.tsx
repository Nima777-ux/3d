import { useEffect, useMemo, useState } from 'react'
import { GARMENTS, garmentBySlug, pad2 } from '../data/products'
import { navigate } from '../lib/router'
import Header from './Header'
import ProgressRail from './ProgressRail'

const TABS = ['ON BODY', 'BACK', 'FABRIC'] as const
const TAB_MS = 2400

type Props = { slug: string }

export default function DetailView({ slug }: Props) {
  const item = garmentBySlug(slug)
  const [tab, setTab] = useState(0)

  useEffect(() => {
    setTab(0)
  }, [slug])

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = window.setInterval(() => setTab((t) => (t + 1) % TABS.length), TAB_MS)
    return () => window.clearInterval(id)
  }, [slug, tab])

  const images = useMemo(() => {
    if (!item) return []
    return [item.onBody, item.img, item.fabric]
  }, [item])

  if (!item) {
    return (
      <div className="view detail">
        <Header />
        <div className="detail-missing">
          <p className="info-counter">NOT FOUND</p>
          <button className="link-arrow" type="button" onClick={() => navigate('/')}>
            <span>BACK TO COLLECTION</span>
            <i aria-hidden="true">↗</i>
          </button>
        </div>
      </div>
    )
  }

  const prev = GARMENTS[(item.index - 1 + GARMENTS.length) % GARMENTS.length]
  const next = GARMENTS[(item.index + 1) % GARMENTS.length]

  return (
    <div className="view detail">
      <div className="stage stage-detail" aria-hidden="true" />
      <div className="detail-rail" aria-hidden="true" />
      <Header />
      <ProgressRail index={item.index} total={GARMENTS.length} />

      <a
        className="back-link"
        href="/"
        onClick={(e) => {
          e.preventDefault()
          navigate('/')
        }}
      >
        BACK TO COLLECTION <span aria-hidden="true">×</span>
      </a>

      <div className="detail-garment" aria-hidden="true">
        <img src={item.img} alt="" draggable={false} />
      </div>

      <div className="detail-info">
        <p className="info-counter">
          {pad2(item.index + 1)} / {pad2(GARMENTS.length)}
        </p>
        <h1 className="detail-title">
          {item.title[0]}
          <br />
          {item.title[1]}
        </h1>
        <span className="hairline" />
        <p className="info-copy jp">{item.copy}</p>
        <dl className="meta">
          <div>
            <dt>MATERIAL</dt>
            <dd>{item.material}</dd>
          </div>
          <div>
            <dt>COLOR</dt>
            <dd>{item.color}</dd>
          </div>
          <div>
            <dt>SIZE</dt>
            <dd>{item.sizes}</dd>
          </div>
        </dl>
      </div>

      <div className="detail-gallery">
        <div className="tabs">
          <span className="tabs-label">{TABS[tab]}</span>
          <span className="tabs-count">
            {pad2(tab + 1)} / {pad2(TABS.length)}
          </span>
        </div>
        <div className="tab-list">
          {TABS.map((label, i) => (
            <button
              key={label}
              type="button"
              className={i === tab ? 'tab is-active' : 'tab'}
              onClick={() => setTab(i)}
            >
              {pad2(i + 1)} / {label}
            </button>
          ))}
        </div>
        <div className="detail-photo">
          <img
            key={`${item.slug}-${tab}`}
            className="photo-img"
            src={images[tab]}
            alt={`${item.title.join(' ')} — ${TABS[tab]}`}
          />
          <span className="photo-label">VIEW FULL SIZE</span>
          <span className="photo-arrow" aria-hidden="true">
            ↗
          </span>
        </div>
      </div>

      <footer className="bottom-bar">
        <button
          type="button"
          className="bottom-link"
          onClick={() => navigate(`/item/${prev.slug}`)}
        >
          <span aria-hidden="true">←</span> PREV
        </button>
        <button
          type="button"
          className="bottom-link"
          onClick={() => navigate(`/item/${next.slug}`)}
        >
          NEXT <span aria-hidden="true">→</span>
        </button>
      </footer>
    </div>
  )
}
