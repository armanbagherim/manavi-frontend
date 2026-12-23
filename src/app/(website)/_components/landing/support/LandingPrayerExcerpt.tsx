import { AudioLines, BookOpenText } from "lucide-react"
import WaveformAudioPlayer from "@/components/media/WaveformAudioPlayer"

interface PrayerContent {
  hero_heading: string
  hero_subtitle: string
  hero_description: string
  hero_is_visible: boolean
  hero_audio: string | null
}

export default function LandingPrayerExcerpt({ content }: { content: PrayerContent }) {
  if (!content.hero_is_visible || (!content.hero_description && !content.hero_audio)) return null

  return (
    <section className="container mb-8" dir="rtl" aria-label={content.hero_heading || "دعای شکرگزاری"}>
      <article className="grid items-center gap-6 rounded-2xl bg-white p-6 text-right shadow-sm md:grid-cols-2 md:p-8">
        <div className="min-w-0">
          <div className="mb-3 flex items-center gap-2 text-primary">
            <BookOpenText aria-hidden="true" className="size-5 shrink-0" />
            <h2 className="text-lg font-bold">{content.hero_heading || "دعای شکرگزاری"}</h2>
          </div>
          {content.hero_subtitle && (
            <p className="mb-3 font-semibold text-neutral-800">{content.hero_subtitle}</p>
          )}
          {content.hero_description && (
            <p className="whitespace-pre-line leading-8 text-neutral-600">{content.hero_description}</p>
          )}
        </div>
        <div className="min-w-0">
          <div className="mb-3 flex items-center gap-2 text-primary">
            <AudioLines aria-hidden="true" className="size-5 shrink-0" />
            <h3 className="text-base font-bold">شنیدن دعا</h3>
          </div>
          {content.hero_audio ? (
            <WaveformAudioPlayer src={content.hero_audio} title={content.hero_heading} />
          ) : (
            <p className="text-sm text-neutral-400">فایل صوتی این بخش به‌زودی اضافه می‌شود.</p>
          )}
        </div>
      </article>
    </section>
  )
}
