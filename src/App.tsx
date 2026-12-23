import { AnnouncementSection } from './components/sections/AnnouncementSection'
import { EventSection } from './components/sections/EventSection'
import { FamilySection } from './components/sections/FamilySection'
import { FinaleSection } from './components/sections/FinaleSection'
import { HeroSection } from './components/sections/HeroSection'
import { SongPlayer } from './components/SongPlayer'
import { useAutoScroll } from './hooks/useAutoScroll'

export default function App() {
  useAutoScroll()

  return (
    <>
      <a
        href="#hero"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:bg-paper focus:px-3 focus:py-2 focus:text-ink"
      >
        Skip to invitation
      </a>
      <main>
        <HeroSection />
        <FamilySection />
        <AnnouncementSection />
        <EventSection />
        <FinaleSection />
      </main>
      <SongPlayer />
    </>
  )
}
