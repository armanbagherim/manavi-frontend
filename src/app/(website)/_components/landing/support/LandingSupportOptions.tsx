import { AudioLines, BookOpenText } from "lucide-react"
import WaveformAudioPlayer from "@/components/media/WaveformAudioPlayer"

interface SupportContent {
  support_heading: string
  support_description: string
  support_is_visible: boolean
  support_audio: string | null
}

export default function LandingSupportOptions({ content }: { content: SupportContent }) {
  if (!content.support_is_visible) return null

  return (
    <section className="homepage-support-options" dir="rtl" aria-labelledby="support-options-title">
      <div className="homepage-container">
        <h2 id="support-options-title">همراهی با طریق شکرگزاری</h2>
        <article className="grid items-center gap-6 rounded-2xl bg-white p-6 text-right md:grid-cols-2 md:p-8">
          <div className="min-w-0">
            <div className="mb-3 flex items-center gap-2 text-primary">
              <BookOpenText aria-hidden="true" className="size-5 shrink-0" />
              <h3 className="text-lg font-bold">{content.support_heading || "حمایت از مسیر شکرگزاری"}</h3>
            </div>
            {content.support_description && (
              <p className="whitespace-pre-line leading-8 text-neutral-600">{content.support_description}</p>
            )}
          </div>
          <div className="min-w-0">
            <div className="mb-3 flex items-center gap-2 text-primary">
              <AudioLines aria-hidden="true" className="size-5 shrink-0" />
              <h3 className="text-base font-bold">شنیدن پیام همراهی</h3>
            </div>
            {content.support_audio ? (
              <WaveformAudioPlayer src={content.support_audio} title={content.support_heading} />
            ) : (
              <p className="text-sm text-neutral-400">فایل صوتی این بخش از پنل مدیریت قابل تنظیم است.</p>
            )}
          </div>
        </article>
      </div>
    </section>
  )
}
