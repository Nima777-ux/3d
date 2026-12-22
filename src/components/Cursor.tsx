import { useEffect, useRef } from 'react'

/** Thin 40px ring that follows the pointer while it is over a garment. */
export default function Cursor() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    let x = window.innerWidth / 2
    let y = window.innerHeight / 2
    let tx = x
    let ty = y
    let raf = 0

    const tick = () => {
      x += (tx - x) * 0.22
      y += (ty - y) * 0.22
      el.style.transform = `translate3d(${x - 20}px, ${y - 20}px, 0)`
      raf = requestAnimationFrame(tick)
    }

    const onMove = (e: PointerEvent) => {
      tx = e.clientX
      ty = e.clientY
      const over = (e.target as HTMLElement | null)?.closest?.('[data-cursor="ring"]')
      el.dataset.on = over ? '1' : '0'
    }
    const onLeave = () => {
      el.dataset.on = '0'
    }

    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerdown', onMove)
    window.addEventListener('pointerleave', onLeave)
    raf = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerdown', onMove)
      window.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  return <div className="cursor-ring" ref={ref} data-on="0" aria-hidden="true" />
}
