import Link from "next/link"
import VideoPlayer from "@/components/media/VideoPlayer"

export default function LandingIntro({ summary, video }: { summary?: string | null; video?: string | null }) {
  if (!summary && !video) return null
  const hasVideo = video && !/\.(svg|png|jpe?g|gif|webp)(?:[?#]|$)/i.test(video)
  return (
    <section className="homepage-container homepage-intro" dir="rtl" aria-labelledby="about-heading">
      <div className="homepage-intro-copy">
        <p className="homepage-kicker">درباره مجموعه</p>
        <h2 id="about-heading">چند دقیقه‌ای با علیرضا عبدی...</h2>
        {summary && <div className="homepage-intro-text">{summary.split(/\n+/).filter(Boolean).map((paragraph, index) => <p key={index}>{paragraph}</p>)}</div>}
        <Link className="homepage-text-link" href="/about-us">بیشتر درباره ما بخوانید ←</Link>
      </div>
      {hasVideo && <div className="homepage-intro-video"><VideoPlayer src={video} title="چند دقیقه‌ای با علیرضا عبدی" mediaClassName="[&_video]:object-contain" /></div>}
    </section>
  )
}
