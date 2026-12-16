import WaveformAudioPlayer from "@/components/media/WaveformAudioPlayer"

interface HeroContent {
  hero_heading: string
  hero_subtitle: string
  hero_description: string
  hero_is_visible: boolean
  hero_audio: string | null
}

export default function LandingHero({ content }: { content: HeroContent }) {
  if (!content.hero_is_visible) return null
  return (
    <section className="homepage-container homepage-prayer" dir="rtl" aria-labelledby="homepage-prayer-title">
      <h1 id="homepage-prayer-title">{content.hero_heading}</h1>
      {content.hero_subtitle && (
        <p className="homepage-prayer-subtitle">{content.hero_subtitle}</p>
      )}
      {content.hero_description && (
        <p className="homepage-prayer-description">{content.hero_description}</p>
      )}
      {content.hero_audio && (
        <div className="homepage-prayer-player">
          <WaveformAudioPlayer src={content.hero_audio} title={content.hero_heading} />
        </div>
      )}
    </section>
  )
}
