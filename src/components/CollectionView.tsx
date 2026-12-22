import { useCallback, useEffect, useRef, useState } from 'react'
import { GARMENTS, pad2 } from '../data/products'
import { navigate, useReducedMotion } from '../lib/router'
import Header from './Header'
import ProgressRail from './ProgressRail'

const DUR = 900
const DZ = 0.16 // perspective depth per slot
const STEP = 0.21 // rail step in viewport widths
const SLOPE = 0.6
const HOOK_X = 0.26
const HOOK_Y = 0.025
const GARMENT_H = 0.92
const MAX_VISIBLE = 8

export default function CollectionView() {
  const [index, setIndex] = useState(0)
  const reduced = useReducedMotion()
  const items = useRef<Array<HTMLDivElement | null>>([])
  const progress = useRef(0)
  const indexRef = useRef(0)
  const tween = useRef<{ from: number; to: number; start: number; dur: number } | null>(null)
  const raf = useRef(0)

  const layout = useCallback((p: number) => {
    const W = window.innerWidth
    const H = window.innerHeight
    const narrow = W < 900
    const hookX = W * (narrow ? 0.46 : HOOK_X)
    const hookY = H * (narrow ? 0.07 : HOOK_Y)
    const baseH = H * (narrow ? 0.42 : GARMENT_H)
    const step = W * (narrow ? 0.46 : STEP)
    const slope = narrow ? 0.34 : SLOPE

    GARMENTS.forEach((g, i) => {
      const el = items.current[i]
      if (!el) return
      const s = i - p
      if (s > MAX_VISIBLE || s < -1.6) {
        el.style.visibility = 'hidden'
        return
      }
      const denom = 1 + DZ * s
      const scale = 1 / denom
      let x = hookX + step * (s / denom)
      let y = hookY + slope * (x - hookX)
      let opacity = 1
      if (s < 0) {
        y += H * 0.3 * -s
        opacity = Math.max(0, 1 + s / 1.15)
      }
      const ih = baseH * g.heightScale * scale
      const iw = ih * g.aspect
      el.style.visibility = 'visible'
      el.style.width = `${iw}px`
      el.style.height = `${ih}px`
      el.style.transform = `translate3d(${x - iw * g.hookX}px, ${y - ih * g.hookY}px, 0)`
      el.style.opacity = opacity.toFixed(3)
      el.style.zIndex = String(400 - Math.round(Math.abs(s) * 10))
      el.style.pointerEvents = s > 0.45 ? 'none' : 'auto'
    })
  }, [])

  const animate = useCallback(() => {
    const t = tween.current
    if (!t) return
    const p = Math.min(1, (performance.now() - t.start) / t.dur)
    const e = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2
    progress.current = t.from + (t.to - t.from) * e
    layout(progress.current)
    if (p < 1) raf.current = requestAnimationFrame(animate)
    else {
      progress.current = t.to
      tween.current = null
    }
  }, [layout])

  const goTo = useCallback(
    (next: number) => {
      const clamped = Math.max(0, Math.min(GARMENTS.length - 1, next))
      if (clamped === indexRef.current) return
      indexRef.current = clamped
      setIndex(clamped)
      tween.current = {
        from: progress.current,
        to: clamped,
        start: performance.now(),
        dur: reduced ? 220 : DUR,
      }
      cancelAnimationFrame(raf.current)
      raf.current = requestAnimationFrame(animate)
    },
    [animate, reduced],
  )

  useEffect(() => {
    layout(progress.current)
    const onResize = () => layout(progress.current)
    window.addEventListener('resize', onResize)
    return () => {
      window.removeEventListener('resize', onResize)
      cancelAnimationFrame(raf.current)
    }
  }, [layout])

  useEffect(() => {
    let acc = 0
    let last = 0
    const onWheel = (e: WheelEvent) => {
      e.preventDefault()
      const now = performance.now()
      if (now - last > 220) acc = 0
      last = now
      acc += e.deltaY + e.deltaX
      if (Math.abs(acc) > 34) {
        goTo(indexRef.current + Math.sign(acc))
        acc = 0
      }
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
        e.preventDefault()
        goTo(indexRef.current + 1)
      }
      if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
        e.preventDefault()
        goTo(indexRef.current - 1)
      }
    }
    window.addEventListener('wheel', onWheel, { passive: false })
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('wheel', onWheel)
      window.removeEventListener('keydown', onKey)
    }
  }, [goTo])

  useEffect(() => {
    let startX: number | null = null
    let startY = 0
    const onDown = (e: PointerEvent) => {
      if ((e.target as HTMLElement)?.closest('a, button')) return
      startX = e.clientX
      startY = e.clientY
    }
    const onUp = (e: PointerEvent) => {
      if (startX === null) return
      const dx = e.clientX - startX
      const dy = e.clientY - startY
      if (Math.abs(dx) > 70 || Math.abs(dy) > 70) {
        const d = Math.abs(dx) > Math.abs(dy) ? dx : dy
        goTo(indexRef.current + Math.sign(d))
      }
      startX = null
    }
    window.addEventListener('pointerdown', onDown)
    window.addEventListener('pointerup', onUp)
    return () => {
      window.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointerup', onUp)
    }
  }, [goTo])

  const current = GARMENTS[index]

  return (
    <div className="view collection">
      <div className="stage" aria-hidden="true" />
      <div className="rail-line" aria-hidden="true" />
      <Header />
      <ProgressRail index={index} total={GARMENTS.length} />

      <div className="rack">
        {GARMENTS.map((g, i) => (
          <div
            key={g.slug}
            className="garment"
            ref={(el) => {
              items.current[i] = el
            }}
            data-cursor="ring"
            onClick={() => {
              if (i === indexRef.current) navigate(`/item/${g.slug}`)
              else goTo(i)
            }}
            onPointerEnter={() => {
              if (i === indexRef.current) document.body.classList.add('custom-cursor')
            }}
            onPointerLeave={() => document.body.classList.remove('custom-cursor')}
          >
            <div className="garment-inner" style={{ animationDelay: `${(i % 7) * 0.8}s` }}>
              <img src={g.img} alt={`${g.title.join(' ')} — ${g.color}`} draggable={false} />
            </div>
          </div>
        ))}
      </div>

      <section className="info" aria-live="polite">
        <div className="info-block" key={current.slug}>
          <p className="info-counter">
            {pad2(current.index + 1)} / {pad2(GARMENTS.length)}
          </p>
          <h1 className="info-title">
            {current.title[0]}
            <br />
            {current.title[1]}
          </h1>
          <span className="hairline" />
          <p className="info-copy jp">{current.copy}</p>
          <dl className="meta">
            <div>
              <dt>MATERIAL</dt>
              <dd>{current.material}</dd>
            </div>
            <div>
              <dt>COLOR</dt>
              <dd>{current.color}</dd>
            </div>
            <div>
              <dt>SIZE</dt>
              <dd>{current.sizes}</dd>
            </div>
          </dl>
          <a
            className="link-arrow"
            href={`/item/${current.slug}`}
            onClick={(e) => {
              e.preventDefault()
              navigate(`/item/${current.slug}`)
            }}
          >
            <span>VIEW DETAILS</span>
            <i aria-hidden="true">↗</i>
          </a>
        </div>
      </section>

      <footer className="bottom-bar">
        <span className="bottom-left">ORZR COLLECTION / {pad2(current.index + 1)}</span>
        <div className="bottom-nav">
          <button
            type="button"
            className="arrow-button"
            aria-label="Previous garment"
            onClick={() => goTo(indexRef.current - 1)}
          >
            ←
          </button>
          <span className="bottom-counter">
            {pad2(index + 1)} / {pad2(GARMENTS.length)}
          </span>
          <button
            type="button"
            className="arrow-button"
            aria-label="Next garment"
            onClick={() => goTo(indexRef.current + 1)}
          >
            →
          </button>
        </div>
      </footer>
    </div>
  )
}
