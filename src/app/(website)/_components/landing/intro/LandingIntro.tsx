import Image from "next/image"
import Link from "next/link"

export default function LandingIntro({ summary, image }: { summary?: string | null; image?: string | null }) {
  if (!summary && !image) return null
  return (
    <section className="homepage-container homepage-intro" dir="rtl" aria-labelledby="about-heading">
      <div className="homepage-intro-copy">
        <p className="homepage-kicker">درباره مجموعه</p>
        <h2 id="about-heading">آشنایی با علیرضا عبدی و طریق شکرگزاری</h2>
        {summary && <p>{summary}</p>}
        <Link className="homepage-text-link" href="/about-us">بیشتر درباره ما بخوانید ←</Link>
      </div>
      {image && <div className="homepage-intro-image"><Image src={image} alt="معرفی علیرضا عبدی" fill sizes="(max-width: 768px) 100vw, 42vw" className="object-contain" /></div>}
    </section>
  )
}
