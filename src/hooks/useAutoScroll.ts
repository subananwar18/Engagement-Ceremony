import { useEffect } from 'react'
import { usePrefersReducedMotion } from './usePrefersReducedMotion'

const START_DELAY_MS = 2800
const SPEED_PX_PER_SEC = 34
const SCROLL_KEYS = new Set(['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', 'Home', 'End', ' ', 'Spacebar'])

let activeScroll = 0

export function useAutoScroll() {
  const reduced = usePrefersReducedMotion()

  useEffect(() => {
    if (reduced) return

    const scrollId = ++activeScroll
    let frame = 0
    let stopped = false
    let origin = 0
    let startedAt = 0

    const stop = () => {
      if (stopped) return
      stopped = true
      window.clearTimeout(startTimer)
      window.cancelAnimationFrame(frame)
      document.documentElement.classList.remove('auto-scrolling')
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (SCROLL_KEYS.has(event.key)) stop()
    }

    const tick = (now: number) => {
      if (stopped || scrollId !== activeScroll) return

      const maxScroll = document.documentElement.scrollHeight - window.innerHeight
      const next = Math.min(maxScroll, origin + (SPEED_PX_PER_SEC * (now - startedAt)) / 1000)

      window.scrollTo({ top: next, behavior: 'instant' })

      if (next < maxScroll - 1) frame = window.requestAnimationFrame(tick)
      else stop()
    }

    const startTimer = window.setTimeout(() => {
      if (stopped || scrollId !== activeScroll) return
      origin = window.scrollY
      startedAt = performance.now()
      document.documentElement.classList.add('auto-scrolling')
      frame = window.requestAnimationFrame(tick)
    }, START_DELAY_MS)

    const stopUnlessSongControl = (event: Event) => {
      const target = event.target
      if (target instanceof Element && target.closest('[data-auto-scroll-ignore]')) return
      stop()
    }

    window.addEventListener('wheel', stop, { passive: true })
    window.addEventListener('touchstart', stopUnlessSongControl, { passive: true })
    window.addEventListener('pointerdown', stopUnlessSongControl)
    window.addEventListener('keydown', onKeyDown)

    return () => {
      stop()
      if (activeScroll === scrollId) activeScroll += 1
      window.removeEventListener('wheel', stop)
      window.removeEventListener('touchstart', stopUnlessSongControl)
      window.removeEventListener('pointerdown', stopUnlessSongControl)
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [reduced])
}
