import { useEffect, useRef, useState } from 'react'

const AUDIO_SRC = '/audio/invitation.m4a'

export function SongPlayer() {
  const audioRef = useRef<HTMLAudioElement>(null)
  const [muted, setMuted] = useState(false)

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    audio.loop = true
    audio.volume = 0.85
    audio.muted = false

    const start = () => {
      if (!audio.paused) return
      const attempt = audio.play()
      if (attempt) attempt.catch(() => undefined)
    }

    start()
    audio.addEventListener('canplay', start)
    audio.addEventListener('loadeddata', start)

    const unlock = () => start()
    window.addEventListener('pointerdown', unlock)
    window.addEventListener('keydown', unlock)
    window.addEventListener('touchstart', unlock, { passive: true })

    return () => {
      audio.removeEventListener('canplay', start)
      audio.removeEventListener('loadeddata', start)
      window.removeEventListener('pointerdown', unlock)
      window.removeEventListener('keydown', unlock)
      window.removeEventListener('touchstart', unlock)
      audio.pause()
    }
  }, [])

  const toggleMute = () => {
    const audio = audioRef.current
    if (!audio) return

    if (audio.paused) {
      audio.muted = false
      setMuted(false)
      audio.play().catch(() => undefined)
      return
    }

    const nextMuted = !audio.muted
    audio.muted = nextMuted
    setMuted(nextMuted)
  }

  return (
    <div data-auto-scroll-ignore className="fixed right-4 bottom-4 z-40">
      <audio ref={audioRef} src={AUDIO_SRC} preload="auto" autoPlay loop playsInline />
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
  )
}
