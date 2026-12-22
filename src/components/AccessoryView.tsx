import { useEffect, useState } from 'react'
import { ACCESSORIES, pad2 } from '../data/products'
import Header from './Header'

const VIEWS = [
  { scale: 1, rotate: 0 },
  { scale: 1.35, rotate: -8 },
  { scale: 1.75, rotate: 14 },
]

export default function AccessoryView() {
  const [selected, setSelected] = useState<number | null>(null)
  const [view, setView] = useState(0)
  const item = selected === null ? null : ACCESSORIES[selected]

  useEffect(() => {
    setView(0)
  }, [selected])

  return (
    <div className={selected === null ? 'view accessory' : 'view accessory is-open'}>
      <Header />

      <div className="acc-tile">
        {ACCESSORIES.map((a, i) => (
          <button
            key={a.slug}
            type="button"
            className={i === selected ? 'acc-piece is-selected' : 'acc-piece'}
            style={{
              left: `${a.x}%`,
              top: `${a.y}%`,
              height: `${a.size}%`,
              transform: `translate(-50%, -50%) rotate(${a.rotate}deg)`,
            }}
            onClick={() => setSelected(i)}
            aria-label={`${a.title} — ${a.label}`}
          >
            <img src={a.img} alt="" draggable={false} style={{ aspectRatio: String(a.aspect) }} />
          </button>
        ))}
      </div>

      <aside className="acc-panel" aria-hidden={item === null}>
        {item && (
          <>
            <div className="acc-panel-top">
              <span className="info-counter">
                {pad2(item.index + 1)} / {pad2(ACCESSORIES.length)}
              </span>
              <span className="acc-panel-label">ACCESSORY</span>
            </div>
            <h2 className="acc-title">{item.title}</h2>
            <p className="info-copy jp acc-copy">{item.copy}</p>
            <div className="acc-hero">
              <img
                key={`${item.slug}-${view}`}
                src={item.img}
                alt={`${item.title} — ${item.label}`}
                style={{
                  aspectRatio: String(item.aspect),
                  transform: `scale(${VIEWS[view].scale}) rotate(${VIEWS[view].rotate}deg)`,
                }}
              />
            </div>
            <div className="acc-detail-row">
              <span>DETAIL</span>
              <span>
                {pad2(view + 1)} / {pad2(VIEWS.length)}
              </span>
            </div>
            <div className="acc-thumbs">
              {VIEWS.map((v, i) => (
                <button
                  key={i}
                  type="button"
                  className={i === view ? 'acc-thumb is-active' : 'acc-thumb'}
                  onClick={() => setView(i)}
                  aria-label={`View ${i + 1}`}
                >
                  <img
                    src={item.img}
                    alt=""
                    style={{ transform: `scale(${v.scale * 0.72}) rotate(${v.rotate}deg)` }}
                  />
                </button>
              ))}
            </div>
            <dl className="meta acc-meta">
              <div>
                <dt>MATERIAL</dt>
                <dd>{item.material}</dd>
              </div>
              <div>
                <dt>FINISH</dt>
                <dd>{item.color}</dd>
              </div>
            </dl>
            <button type="button" className="acc-close" onClick={() => setSelected(null)}>
              CLOSE <span aria-hidden="true">×</span>
            </button>
          </>
        )}
      </aside>

      <footer className="bottom-bar">
        <span className="bottom-left">ACCESSORY / COLLECTION 01</span>
        <span className="bottom-right">{pad2(ACCESSORIES.length)} OBJECTS</span>
      </footer>
    </div>
  )
}
