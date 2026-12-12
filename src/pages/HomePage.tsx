import { ContactCta } from '@/sections/home/ContactCta'
import { CurrentlyBuilding } from '@/sections/home/CurrentlyBuilding'
import { FlagshipTeaser } from '@/sections/home/FlagshipTeaser'
import { GwenFlipBreak } from '@/sections/home/GwenFlipBreak'
import { Hero } from '@/sections/home/Hero'
import { LatestJournal } from '@/sections/home/LatestJournal'
import { MetricStrip } from '@/sections/home/MetricStrip'
import { TechSummary } from '@/sections/home/TechSummary'

export function HomePage() {
  return (
    <div className="container">
      <Hero />
      <MetricStrip />
      <GwenFlipBreak />
      <CurrentlyBuilding />
      <FlagshipTeaser />
      <TechSummary />
      <LatestJournal />
      <ContactCta />
    </div>
  )
}
