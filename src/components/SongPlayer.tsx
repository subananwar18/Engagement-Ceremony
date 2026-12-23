import { useEffect, useRef, useState } from 'react'

const AUDIO_ID = 'invitation-audio'

function getAudio() {
  return document.getElementById(AUDIO_ID) as HTMLAudioElement | null
}

function playInvitation(audio: HTMLAudioElement) {
  audio.muted = false
  return audio.play()
}

export function SongPlayer() {
  const startedRef = useRef(false)
  const mutedRef = useRef(false)
  const [muted, setMuted] = useState(false)
  const [needsTouch, setNeedsTouch] = useState(false)

  useEffect(() => {
    const audio = getAudio()
    if (!audio) return

    audio.loop = true
    audio.volume = 0.85
    audio.muted = mutedRef.current
    audio.setAttribute('playsinline', 'true')
    audio.setAttribute('webkit-playsinline', 'true')

    const markStarted = () => {
      startedRef.current = true
      setNeedsTouch(false)
    }

    const tryAutoplay = () => {
      if (startedRef.current || !audio.paused) {
        markStarted()
        return
      }

      audio.muted = mutedRef.current
      const attempt = audio.play()
      if (!attempt) {
        if (!audio.paused) markStarted()
        else setNeedsTouch(true)
        return
      }

      attempt.then(markStarted).catch(() => {
        if (audio.paused) setNeedsTouch(true)
      })
    }

    const unlockFromGesture = (event: Event) => {
      const target = event.target
      if (target instanceof Element && target.closest('[data-song-control]')) return
      if (startedRef.current && !audio.paused) return

      mutedRef.current = false
      setMuted(false)
      const attempt = playInvitation(audio)
      if (!attempt) {
        if (!audio.paused) markStarted()
        return
      }

      attempt.then(markStarted).catch(() => {
        if (audio.paused) setNeedsTouch(true)
      })
    }

    tryAutoplay()
    audio.addEventListener('canplay', tryAutoplay)
    audio.addEventListener('playing', markStarted)

    const gestureEvents = ['touchend', 'pointerup', 'click', 'keydown'] as const
    gestureEvents.forEach((name) => {
      window.addEventListener(name, unlockFromGesture, { capture: true, passive: true })
    })

    const watchdog = window.setTimeout(() => {
      if (audio.paused) setNeedsTouch(true)
    }, 800)

    return () => {
      window.clearTimeout(watchdog)
      audio.removeEventListener('canplay', tryAutoplay)
      audio.removeEventListener('playing', markStarted)
      gestureEvents.forEach((name) => {
        window.removeEventListener(name, unlockFromGesture, { capture: true })
      })
      audio.pause()
    }
  }, [])

  const beginFromTouch = () => {
    const audio = getAudio()
    if (!audio) return

    mutedRef.current = false
    setMuted(false)
    const attempt = playInvitation(audio)
    if (!attempt) {
      if (!audio.paused) {
        startedRef.current = true
        setNeedsTouch(false)
      }
      return
    }

    attempt
      .then(() => {
        startedRef.current = true
        setNeedsTouch(false)
      })
      .catch(() => undefined)
  }

  const toggleMute = () => {
    const audio = getAudio()
    if (!audio) return

    if (audio.paused) {
      beginFromTouch()
      return
    }

    const nextMuted = !audio.muted
    audio.muted = nextMuted
    mutedRef.current = nextMuted
    setMuted(nextMuted)
  }

  return (
    <>
      <audio id={AUDIO_ID} preload="auto" loop playsInline>
        <source src="/audio/invitation.m4a" type="audio/mp4" />
        <source src="/audio/invitation.mp3" type="audio/mpeg" />
      </audio>

      {needsTouch ? (
        <button
          type="button"
          data-auto-scroll-ignore
          className="fixed inset-0 z-50 bg-[#120e18]/22"
          onPointerUp={beginFromTouch}
          onTouchEnd={beginFromTouch}
          onClick={beginFromTouch}
        >
          <span className="absolute bottom-6 left-1/2 -translate-x-1/2 rounded-full border border-[#8d7aa3]/45 bg-[#241c30]/88 px-4 py-2 font-sans text-[11px] tracking-[0.28em] text-[#f3edf7] uppercase">
            Touch to begin
          </span>
        </button>
      ) : null}

      <div data-auto-scroll-ignore data-song-control className="fixed right-4 bottom-4 z-[60]">
        <button
          type="button"
          onClick={toggleMute}
          aria-label={muted ? 'Unmute song' : 'Mute song'}
          aria-pressed={muted}
          className="flex h-12 w-12 items-center justify-center rounded-full border border-[#8d7aa3]/55 bg-[#241c30]/92 text-[#f3edf7] shadow-[0_10px_28px_rgba(12,8,20,0.4)]"
        >
          {muted ? (
            <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.7">
              <path d="M4 10v4h3.2L12 18V6L7.2 10H4z" />
              <path d="M16 9.5 20 14.5M20 9.5 16 14.5" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.7">
              <path d="M4 10v4h3.2L12 18V6L7.2 10H4z" />
              <path d="M16 9.2a4 4 0 0 1 0 5.6M18.4 7a7 7 0 0 1 0 10" />
            </svg>
          )}
        </button>
      </div>
    </>
  )
}
