import Image from "next/image"
import Link from "next/link"

interface HeroContent {
  hero_image: string | null
  hero_heading: string
  hero_subtitle: string
  hero_description: string
  hero_primary_label: string
  hero_primary_url: string
  hero_secondary_label: string
  hero_secondary_url: string
  hero_is_visible: boolean
}

export default function LandingHero({ content }: { content: HeroContent }) {
  if (!content.hero_is_visible) return null
  const image = content.hero_image
  return (
    <section className="homepage-hero" dir="rtl" aria-labelledby="homepage-title">
      <div className="homepage-container homepage-hero-grid">
        <div className="homepage-hero-copy">
          {content.hero_subtitle && <p className="homepage-kicker">{content.hero_subtitle}</p>}
          <h1 id="homepage-title">{content.hero_heading}</h1>
          {content.hero_description && <p className="homepage-hero-description">{content.hero_description}</p>}
          <div className="homepage-hero-actions">
            {content.hero_primary_label && content.hero_primary_url && <Link className="homepage-action" href={content.hero_primary_url}>{content.hero_primary_label} <span aria-hidden="true">←</span></Link>}
            {content.hero_secondary_label && content.hero_secondary_url && <Link className="homepage-text-link" href={content.hero_secondary_url}>{content.hero_secondary_label} ←</Link>}
          </div>
        </div>
        {image && <div className="homepage-hero-image"><Image src={image} alt={content.hero_heading} fill priority sizes="(max-width: 768px) 100vw, 48vw" className="object-contain" /></div>}
      </div>
    </section>
  )
}
