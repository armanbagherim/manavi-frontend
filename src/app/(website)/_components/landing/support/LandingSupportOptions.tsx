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

  return (
    <section className="homepage-support-options" dir="rtl" aria-labelledby="support-options-title">
      <div className="homepage-container">
        <h2 id="support-options-title">همراهی با طریق شکرگزاری</h2>
        <p className="homepage-support-lead">با مشارکت در کمپین‌ها یا حمایت مالی، همراه این مسیر باشید.</p>

        {showPrayer && content && (
          <article className="mb-6 grid items-center gap-6 rounded-2xl bg-white p-6 text-right md:grid-cols-2 md:p-8" aria-label={content.hero_heading}>
            <div className="min-w-0">
              <div className="homepage-support-heading mb-3"><BookOpenText aria-hidden="true" /><h3>{content.hero_heading || "دعای شکرگزاری"}</h3></div>
              {content.hero_subtitle && <p className="mb-3 font-semibold text-neutral-800">{content.hero_subtitle}</p>}
              {content.hero_description && (
                <p className="whitespace-pre-line leading-8 text-neutral-600">{content.hero_description}</p>
              )}
            </div>
            <div className="min-w-0">
              <div className="homepage-support-heading mb-3"><AudioLines aria-hidden="true" /><h3>شنیدن دعا</h3></div>
              {content.hero_audio ? (
                <WaveformAudioPlayer src={content.hero_audio} title={content.hero_heading} />
              ) : (
                <p className="text-sm text-neutral-400">فایل صوتی این بخش به‌زودی اضافه می‌شود.</p>
              )}
            </div>
          </article>
        )}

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
