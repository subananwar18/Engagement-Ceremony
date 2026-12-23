import { useEffect, useRef, useState } from 'react'
import { botanical, eventArt, ornament } from '../../data/assets'
import { invitation } from '../../data/invitation'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import { Botanical } from '../Botanical'

const DAY = 26

export function EventSection() {
  const { event } = invitation
  const reduced = usePrefersReducedMotion()
  const sectionRef = useRef<HTMLElement>(null)
  const [day, setDay] = useState(reduced ? DAY : 1)
  const [started, setStarted] = useState(false)

  useEffect(() => {
    if (reduced) {
      setDay(DAY)
      return
    }

    const section = sectionRef.current
    if (!section) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setStarted(true)
          observer.disconnect()
        }
      },
      { threshold: 0.35 },
    )

    observer.observe(section)
    return () => observer.disconnect()
  }, [reduced])

  useEffect(() => {
    if (!started || reduced) return

    let frame = 0
    const startedAt = performance.now()
    const duration = 1500

    const tick = (now: number) => {
      const progress = Math.min(1, (now - startedAt) / duration)
      const eased = 1 - (1 - progress) ** 3
      setDay(Math.min(DAY, Math.max(1, Math.round(1 + (DAY - 1) * eased))))
      if (progress < 1) frame = window.requestAnimationFrame(tick)
      else setDay(DAY)
    }

    frame = window.requestAnimationFrame(tick)
    return () => window.cancelAnimationFrame(frame)
  }, [started, reduced])

  return (
    <section
      ref={sectionRef}
      id="event"
      className="relative isolate flex items-center overflow-hidden bg-[#120e18] px-6 py-14 md:min-h-[78svh] md:px-12 md:py-28"
    >
      <img
        src={eventArt.background}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-[#120e18]/66" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(74,58,102,0.14),rgba(10,8,16,0.55)_78%)]" />

      <Botanical
        src={botanical.lavenderArch}
        className="absolute top-12 -left-6 w-20 rotate-[-18deg] opacity-80 md:top-16 md:left-4 md:w-28"
      />
      <Botanical
        src={botanical.lavenderArch}
        className="absolute top-12 -right-6 w-20 -scale-x-100 rotate-[18deg] opacity-80 md:top-16 md:right-4 md:w-28"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-5xl items-center gap-12 px-2 md:grid-cols-2 md:gap-0 md:px-8">
        <div className="text-center md:pr-10 md:pl-12 md:text-left">
          <p
            className="font-sans text-[clamp(5.5rem,16vw,8.75rem)] leading-none font-medium tracking-[-0.06em] text-[#f4edf8] tabular-nums"
            aria-label={event.day}
          >
            <span className="inline-block min-w-[1.7em]">{day}</span>
          </p>
          <h2 className="mt-4 font-sans text-[clamp(1.15rem,2.6vw,1.85rem)] leading-tight font-medium tracking-[0.22em] text-[#e7dcf1] uppercase">
            <span className="sr-only">{event.date}</span>
            <span aria-hidden="true">
              {event.month} {event.year}
            </span>
          </h2>
        </div>

        <div className="border-t border-[#8d7aa3]/45 pt-10 text-center md:border-t-0 md:border-l md:pt-0 md:pl-14 md:text-left">
          <img src={ornament.calendar} alt="" aria-hidden="true" className="mx-auto mb-8 w-14 md:mx-0 md:w-16" />
          <p className="font-sans text-[11px] tracking-[0.34em] text-[#d4c4e4] uppercase">{event.timeLabel}</p>
          <p className="mt-3 font-body text-xl text-[#f3edf7] md:text-2xl">{event.time}</p>

          <p className="mt-10 font-sans text-[11px] tracking-[0.34em] text-[#d4c4e4] uppercase">{event.venueLabel}</p>
          <p className="mt-3 font-body text-xl text-[#f3edf7] md:text-2xl">{event.venue}</p>
          <p className="mt-2 font-body text-base text-[#e6dced]/80">{event.address}</p>
        </div>
      </div>
    </section>
  )
}
