import { botanical, ornament, texture } from '../../data/assets'
import { invitation } from '../../data/invitation'
import { Reveal } from '../Reveal'

export function FinaleSection() {
  const { closing } = invitation

  return (
    <section
      id="finale"
      className="relative isolate overflow-hidden bg-[linear-gradient(180deg,#ffffff_0%,#f7f4ef_55%,#fbfaf8_100%)] px-6 pt-12 pb-0 md:px-12 md:pt-28"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-repeat opacity-50 mix-blend-multiply"
        style={{ backgroundImage: `url(${texture.paper})`, backgroundSize: '220px 220px' }}
      />

      <div className="relative z-10 mx-auto flex max-w-2xl flex-col items-center justify-center text-center md:min-h-[68svh]">
        <Reveal>
          <img
            src={ornament.rings}
            alt=""
            aria-hidden="true"
            className="mx-auto w-[92px] md:w-[112px]"
          />
        </Reveal>
        <Reveal delay={0.06}>
          <p className="mt-8 font-sans text-[11px] tracking-[0.38em] text-[#5c4a72] uppercase">{closing.regards}</p>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="mt-5 font-sans text-3xl tracking-[0.22em] text-[#1c1624] uppercase md:text-4xl">
            {closing.family}
          </h2>
        </Reveal>
        <Reveal delay={0.16}>
          <p className="mt-10 font-body text-base leading-8 text-[#2a2430] md:text-lg md:leading-9">{closing.blessing}</p>
        </Reveal>
        <Reveal delay={0.24}>
          <p className="mt-8 font-sans text-sm tracking-[0.34em] text-[#1c1624] uppercase">{closing.ameen}</p>
        </Reveal>
        <Reveal delay={0.3}>
          <a
            href="#hero"
            className="mt-14 inline-flex font-sans text-[11px] tracking-[0.28em] text-[#5c4a72] uppercase"
          >
            ↑
            <span className="sr-only">Return to the beginning</span>
          </a>
        </Reveal>
      </div>

      <div className="relative z-10 mx-auto mt-7 h-[112px] w-[74px] overflow-hidden md:mt-9 md:h-[148px] md:w-[96px]">
        <img
          src={botanical.roseIvory}
          alt=""
          aria-hidden="true"
          className="block h-auto w-full"
        />
      </div>
    </section>
  )
}
