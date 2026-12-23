import { motion } from 'framer-motion'
import { calligraphy, heroArt } from '../../data/assets'
import { invitation } from '../../data/invitation'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import { ScriptName } from '../ScriptName'

export function HeroSection() {
  const reduced = usePrefersReducedMotion()

  return (
    <section
      id="hero"
      className="relative isolate flex items-center justify-center overflow-hidden bg-paper px-6 py-12 md:min-h-[100svh]"
    >
      <img
        src={heroArt.background}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-[#1b1426]/72" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(74,58,102,0.18),rgba(16,12,24,0.55)_78%)]" />

      <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center pt-4 text-center md:pt-6">
        <motion.img
          src={calligraphy.bismillah}
          alt={invitation.bismillah}
          className="w-[min(42vw,168px)] md:w-[210px]"
          initial={reduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.1, ease: 'easeOut' }}
        />

        <motion.p
          className="mt-6 max-w-xl font-body text-[0.95rem] leading-7 text-[#f3edf7] md:mt-7 md:text-[1.05rem] md:leading-8"
          initial={reduced ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2 }}
        >
          {invitation.blessing}
        </motion.p>

        <motion.p
          className="mt-8 font-sans text-[11px] font-medium tracking-[0.42em] text-[#e7dcf1] uppercase md:mt-10 md:text-xs"
          initial={reduced ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.35 }}
        >
          {invitation.hero.kicker}
        </motion.p>

        <ScriptName
          playOnMount
          className="mt-5 px-2 text-[clamp(2.6rem,10vw,5.8rem)] leading-[1.25] text-[#f4edf8] md:whitespace-nowrap"
          delay={0.45}
        >
          {invitation.hero.scriptNames}
        </ScriptName>
      </div>
    </section>
  )
}
