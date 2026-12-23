import { announcementArt, calligraphy } from '../../data/assets'
import { invitation } from '../../data/invitation'
import { Reveal } from '../Reveal'
import { ScriptName } from '../ScriptName'

export function AnnouncementSection() {
  const { announcement } = invitation

  return (
    <section
      id="announcement"
      className="relative isolate overflow-hidden bg-[#241c30] px-6 py-14 md:px-10 md:py-36"
    >
      <img
        src={announcementArt.background}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-[#1a1426]/55" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(74,58,102,0.12),rgba(16,12,24,0.42)_80%)]" />

      <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center text-center">
        <Reveal>
          <img
            src={calligraphy.alhamdulillah}
            alt={invitation.hereafter.alhamdulillah}
            className="mb-8 w-[min(68vw,230px)] md:mb-10 md:w-[290px]"
          />
        </Reveal>
        <Reveal>
          <p className="max-w-2xl font-sans text-[11px] leading-7 tracking-[0.28em] text-charcoal uppercase md:text-sm md:tracking-[0.32em]">
            {announcement.lead}
          </p>
        </Reveal>

        <ScriptName className="mt-10 text-[clamp(2.8rem,11vw,6.2rem)] leading-[1.25] text-[#f4edf8] md:whitespace-nowrap" delay={0.1}>
          {announcement.bride.scriptName}
        </ScriptName>
        <Reveal delay={0.18}>
          <p className="mt-4 font-body text-sm leading-7 text-ink md:text-base">{announcement.bride.lineage}</p>
        </Reveal>

        <Reveal delay={0.22} className="my-10 flex w-full max-w-sm items-center gap-4">
          <span className="h-px flex-1 bg-dusty" />
          <span className="font-sans text-[11px] tracking-[0.42em] text-muted uppercase">{announcement.withLabel}</span>
          <span className="h-px flex-1 bg-dusty" />
        </Reveal>

        <ScriptName className="text-[clamp(2.8rem,11vw,6.2rem)] leading-[1.25] text-[#f4edf8] md:whitespace-nowrap" delay={0.28}>
          {announcement.groom.scriptName}
        </ScriptName>
        <Reveal delay={0.34}>
          <p className="mt-4 font-body text-sm leading-7 text-ink md:text-base">{announcement.groom.lineage}</p>
        </Reveal>
      </div>
    </section>
  )
}
