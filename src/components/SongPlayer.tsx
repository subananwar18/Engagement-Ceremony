import { useEffect, useRef, useState } from 'react'

const AUDIO_ID = 'invitation-audio'

function getAudio() {
  return document.getElementById(AUDIO_ID) as HTMLAudioElement | null
}

export function SongPlayer() {
  const mutedRef = useRef(false)
  const [muted, setMuted] = useState(false)

  useEffect(() => {
    const audio = getAudio()
    if (!audio) return

    audio.loop = true
    audio.volume = 0.85
    audio.muted = mutedRef.current
    audio.setAttribute('playsinline', 'true')
    audio.setAttribute('webkit-playsinline', 'true')

    const tryAutoplay = () => {
      if (mutedRef.current || !audio.paused) return
      audio.muted = false
      const attempt = audio.play()
      if (attempt) attempt.catch(() => undefined)
    }

    tryAutoplay()
    audio.addEventListener('canplay', tryAutoplay)
    audio.addEventListener('loadeddata', tryAutoplay)

    const retry = window.setInterval(tryAutoplay, 500)
    const stopRetry = window.setTimeout(() => window.clearInterval(retry), 12000)

    const onVisible = () => {
      if (document.visibilityState === 'visible') tryAutoplay()
    }
    document.addEventListener('visibilitychange', onVisible)

    return () => {
      window.clearInterval(retry)
      window.clearTimeout(stopRetry)
      audio.removeEventListener('canplay', tryAutoplay)
      audio.removeEventListener('loadeddata', tryAutoplay)
      document.removeEventListener('visibilitychange', onVisible)
    }
  }, [])

  const toggleMute = () => {
    const audio = getAudio()
    if (!audio) return

    if (audio.paused) {
      mutedRef.current = false
      setMuted(false)
      audio.muted = false
      audio.play().catch(() => undefined)
      return
    }

    const nextMuted = !audio.muted
    audio.muted = nextMuted
    mutedRef.current = nextMuted
    setMuted(nextMuted)
  }

  return (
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
  )
}
