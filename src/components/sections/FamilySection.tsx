import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { botanical, texture } from '../../data/assets'
import { invitation } from '../../data/invitation'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'

const HOLD_MS = 4200

export function FamilySection() {
  const reduced = usePrefersReducedMotion()
  const [index, setIndex] = useState(0)
  const current = invitation.family[index]

  useEffect(() => {
    const timer = window.setInterval(() => {
      setIndex((value) => (value + 1) % invitation.family.length)
    }, HOLD_MS)
    return () => window.clearInterval(timer)
  }, [])

  return (
    <section
      id="family"
      className="relative isolate flex items-center justify-center overflow-hidden bg-[linear-gradient(180deg,#fbf9f6_0%,#f4efe8_52%,#f8f5f1_100%)] px-6 pt-12 pb-28 md:min-h-[72svh] md:py-24"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-repeat opacity-55 mix-blend-multiply"
        style={{ backgroundImage: `url(${texture.paper})`, backgroundSize: '220px 220px' }}
      />

      <img
        src={botanical.hydrangeaWhite}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[-16%] left-[-12%] w-[34vw] max-w-[124px] md:bottom-[-6%] md:left-[-2%] md:w-[180px] md:max-w-none lg:left-[3%] lg:w-[210px]"
      />
      <img
        src={botanical.hydrangeaWhite}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute right-[-12%] bottom-[-16%] w-[34vw] max-w-[124px] -scale-x-100 md:right-[-2%] md:bottom-[-6%] md:w-[180px] md:max-w-none lg:right-[3%] lg:w-[210px]"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-xl flex-col items-center px-3 text-center md:max-w-2xl md:px-16">
        <p className="font-body text-base tracking-[0.04em] text-[#5c4a72] md:text-lg">
          {invitation.familyLead}
        </p>
        <div
          className="relative mt-8 flex min-h-[168px] w-full items-center justify-center md:min-h-[190px]"
          aria-live="polite"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={current.title}
              initial={reduced ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={reduced ? undefined : { opacity: 0 }}
              transition={{ duration: reduced ? 0 : 0.9, ease: 'easeInOut' }}
              className="absolute inset-x-0"
            >
              <p className="font-sans text-xs tracking-[0.36em] text-[#5c4a72] uppercase md:text-sm">
                {current.title}
              </p>
              <p className="mt-6 font-body text-[1.2rem] leading-relaxed text-black md:text-3xl lg:text-4xl">
                {current.names}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-10 flex items-center gap-3" aria-hidden="true">
          {invitation.family.map((member, memberIndex) => (
            <span
              key={member.title}
              className={`h-2 w-2 rounded-full ${memberIndex === index ? 'bg-[#4a3a60]' : 'bg-[#d9cfe4]'}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
