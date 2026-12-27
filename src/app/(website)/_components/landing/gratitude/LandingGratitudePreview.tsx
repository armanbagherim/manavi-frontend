import { publicName } from "@/lib/public-name"
import Link from "next/link"
import { cn, formatNumber } from "@/lib/utils"
import { WaveformAudioPlayer } from "@/components/media"
import routes from "@/constants/routes"
import type { GratitudePost } from "@/types/community"
import { ChevronLeft, Heart, HeartHandshake, Headphones } from "lucide-react"
import { SectionEmptyState, SectionHeader } from "../intro/SectionHeader"
import { MasonryNote } from "@/components/shared/gratitude-wall-layout"
import { wallTexture } from "@/components/shared/gratitude-wall-style"

interface LandingGratitudePreviewProps {
  posts: GratitudePost[]
  className?: string
}

function formatDate(dateStr: string) {
  try {
    return new Date(dateStr).toLocaleDateString("fa-IR", {
      year: "numeric",
      month: "long",
      day: "numeric",
    })
  } catch {
    return dateStr
  }
}

export default function LandingGratitudePreview({
  posts,
  className,
}: LandingGratitudePreviewProps) {
  const items = Array.isArray(posts) ? posts.slice(0, 3) : []

  return (
    <section
      className={cn("container flex flex-col gap-7", className)}
      dir="rtl"
      data-aos="fade-up"
      aria-label="دیوار شکرگزاری"
    >
      <SectionHeader
        icon={Heart}
        eyebrow="همراهان این مسیر"
        title="دیوار شکرگزاری"
        description="تجربه‌های شکرگزاری همراهان این مسیر را بخوانید."
        href={routes.gratitudeWall}
        ctaLabel="مشاهده همه پیام‌ها"
      />

      {items.length === 0 ? (
        <SectionEmptyState
          icon={HeartHandshake}
          title="هنوز پیامی روی دیوار نیست"
          description="اولین تجربه شکرگزاری خود را با همراهان این مسیر به اشتراک بگذارید."
          href={routes.gratitudeWall}
          ctaLabel="ثبت پیام شکرگزاری"
        />
      ) : (
        <div className="overflow-hidden rounded-[28px] border border-[#cbbba5] bg-[#d9cbb8] px-5 py-8 shadow-[inset_0_2px_20px_rgba(90,66,46,0.12)] sm:px-8 sm:py-10" style={wallTexture}>
          <div className="grid auto-rows-[8px] grid-cols-1 items-start gap-x-7 gap-y-7 md:grid-cols-2 xl:grid-cols-3">
          {items.map((post) => {
            const initial = publicName(post.user_name).charAt(0) || "ش"

            return (
              <MasonryNote key={post.id} postId={post.id}>
              <article className={cn("group relative flex min-w-0 flex-col gap-4 rounded-sm border border-[#d9cdb4]/70 px-5 pb-5 pt-8 shadow-[0_12px_24px_-10px_rgba(66,48,33,0.35)] transition-shadow hover:shadow-[0_18px_35px_-12px_rgba(66,48,33,0.42)]", ["bg-[#fff9e9]", "bg-[#f5faf4]", "bg-[#fff5ef]", "bg-[#f7f6ed]"][post.id % 4])}>
                <span aria-hidden="true" className="pointer-events-none absolute -top-2 left-1/2 h-6 w-20 -translate-x-1/2 rotate-[-3deg] border-x border-white/40 bg-[#e4d7b6]/75 shadow-sm" />

                <div className="relative flex items-center gap-3">
                  <span className="flex size-10 items-center justify-center rounded-full bg-primary/10 text-sm font-extrabold text-primary ring-1 ring-primary/10">
                    {initial}
                  </span>
                  <div className="flex min-w-0 flex-col">
                    <span className="truncate text-sm font-bold text-neutral-900">
                      {publicName(post.user_name, post.is_anonymous ? "کاربر ناشناس" : "کاربر")}
                    </span>
                    <span className="text-[11px] text-neutral-400">
                      {formatDate(post.created_at)}
                    </span>
                  </div>
                </div>

                {post.text ? (
                  <p className="relative line-clamp-4 whitespace-pre-wrap break-words text-[15px] leading-8 text-[#51483c]">
                    {post.text}
                  </p>
                ) : null}

                {post.audio_url ? (
                  <div className="relative flex items-center gap-2 rounded-xl bg-neutral-50 p-2 ring-1 ring-neutral-100">
                    <Headphones
                      className="size-4 shrink-0 text-primary"
                      aria-hidden="true"
                    />
                    <WaveformAudioPlayer src={post.audio_url} compact />
                  </div>
                ) : null}

                <div className="relative mt-auto flex items-center justify-between gap-2 border-t border-[#d9cdb4]/60 pt-3">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-neutral-500">
                    <Heart
                      className="size-3.5 text-secondary"
                      aria-hidden="true"
                    />
                    {formatNumber(post.likes_count)} همراه
                  </span>

                  <Link
                    href={routes.gratitudeWall}
                    className="group/link inline-flex items-center gap-1 text-[11px] font-bold text-primary transition-colors hover:text-primary-800"
                  >
                    خواندن کامل
                    <ChevronLeft
                      className="size-3.5 transition-transform duration-300 group-hover/link:-translate-x-0.5 motion-reduce:group-hover/link:translate-x-0"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </article>
              </MasonryNote>
            )
          })}
          </div>
        </div>
      )}
    </section>
  )
}
