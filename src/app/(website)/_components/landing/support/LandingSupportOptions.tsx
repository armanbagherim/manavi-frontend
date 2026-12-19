import Link from "next/link"
import { AudioLines, BookOpenText, HeartHandshake, HandHeart } from "lucide-react"
import WaveformAudioPlayer from "@/components/media/WaveformAudioPlayer"

interface PrayerContent {
  hero_heading: string
  hero_subtitle: string
  hero_description: string
  hero_is_visible: boolean
  hero_audio: string | null
}

export default function LandingSupportOptions({ content }: { content?: PrayerContent }) {
  const showPrayer = Boolean(
    content?.hero_is_visible && (content.hero_description || content.hero_audio)
  )

  if (showPrayer && content) {
    const text = content.hero_description || content.hero_subtitle || content.hero_heading
    return (
      <section className="homepage-support-options" dir="rtl" aria-labelledby="support-options-title">
        <div className="homepage-container">
          <h2 id="support-options-title">{content.hero_heading || "همراهی با شکرگزاری"}</h2>
          {content.hero_subtitle && (
            <p className="homepage-support-lead">{content.hero_subtitle}</p>
          )}
          <div className="homepage-support-grid">
            <article>
              <div className="homepage-support-heading"><BookOpenText aria-hidden="true" /><h3>متن دعا</h3></div>
              <p className="whitespace-pre-line">{text}</p>
            </article>
            <article>
              <div className="homepage-support-heading"><AudioLines aria-hidden="true" /><h3>شنیدن دعا</h3></div>
              {content.hero_audio ? (
                <WaveformAudioPlayer src={content.hero_audio} title={content.hero_heading} />
              ) : (
                <p>فایل صوتی این بخش به‌زودی اضافه می‌شود.</p>
              )}
            </article>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="homepage-support-options" dir="rtl" aria-labelledby="support-options-title">
      <div className="homepage-container">
        <h2 id="support-options-title">همراهی با طریق شکرگزاری</h2>
        <p className="homepage-support-lead">با مشارکت در کمپین‌ها یا حمایت مالی، همراه این مسیر باشید.</p>
        <div className="homepage-support-grid">
          <article>
            <div className="homepage-support-heading"><HeartHandshake aria-hidden="true" /><h3>کمپین‌های حمایتی</h3></div>
            <p>کمپین‌های جاری را ببینید و برای مشارکت، کمپین مورد نظر خود را انتخاب کنید.</p>
            <Link href="/support#campaigns" className="homepage-action">مشاهده کمپین‌ها ←</Link>
          </article>
          <article>
            <div className="homepage-support-heading"><HandHeart aria-hidden="true" /><h3>حمایت مالی</h3></div>
            <p>با حمایت مالی خود، به گسترش آموزش‌های معنوی و رسیدن این پیام به افراد بیشتری کمک کنید.</p>
            <Link href="/support" className="homepage-action">حمایت مالی ←</Link>
          </article>
        </div>
      </div>
    </section>
  )
}
