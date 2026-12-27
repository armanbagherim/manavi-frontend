import Link from "next/link"
import Image from "next/image"
import { cn, formatNumber } from "@/lib/utils"
import type { Course } from "@/types/course"
import { courseStatusFa, courseTypeFa } from "@/types/course"
import routes from "@/constants/routes"
import { ArrowLeft } from "lucide-react"

type SpecialCourseCardProps = {
  course: Course
  className?: string
  ctaText?: string
}

function formatDuration(minutes?: number | null) {
  if (!minutes || minutes <= 0) return null
  const hours = Math.floor(minutes / 60)
  const mins = minutes % 60
  if (hours > 0 && mins > 0) return `${formatNumber(hours)} ساعت و ${formatNumber(mins)} دقیقه`
  if (hours > 0) return `${formatNumber(hours)} ساعت`
  return `${formatNumber(mins)} دقیقه`
}

export default function SpecialCourseCard({
  course,
  className,
  ctaText = "مشاهده دوره",
}: SpecialCourseCardProps) {
  const sessions = course.sessions_count ?? course.total_episodes_count
  const durationLabel = formatDuration(course.duration_minutes ?? course.total_time)
  const typeLabel = courseTypeFa[course.type]
  const statusLabel = courseStatusFa[course.status]
  const metaLabel = [typeLabel, sessions ? `${formatNumber(sessions)} جلسه` : null, durationLabel]
    .filter(Boolean)
    .join(" • ")

  return (
    <Link
      href={routes.course.detail.replace("{id}", course.id.toString())}
      className={cn("block h-full", className)}
    >
      <article
        className="flex h-full flex-col items-stretch overflow-hidden rounded-2xl border border-neutral-200/70 bg-white transition-colors hover:border-neutral-300 sm:flex-row"
        dir="rtl"
      >
        <div className="relative aspect-[16/9] w-full shrink-0 overflow-hidden sm:aspect-auto sm:w-[42%]">
          {course.image ? (
            <Image
              src={course.image}
              alt={course.title}
              fill
              sizes="(min-width: 640px) 420px, 100vw"
              loading="lazy"
              className="object-cover"
              priority={false}
            />
          ) : (
            <div className="absolute inset-0 bg-neutral-100" />
          )}
          {(course.is_free || course.final_price === 0) && (
            <span className="absolute left-3 top-3 rounded-lg bg-white px-2.5 py-1 text-xs font-bold text-emerald-800 shadow-sm">رایگان</span>
          )}
        </div>

        <div className="flex min-w-0 flex-1 flex-col justify-between gap-3 p-4 sm:p-5">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-1.5">
              {typeLabel ? (
                <span className="rounded-full bg-neutral-100 px-2 py-0.5 text-[11px] font-medium text-neutral-600">
                  {typeLabel}
                </span>
              ) : null}
              {statusLabel ? (
                <span className="rounded-full bg-secondary/15 px-2 py-0.5 text-[11px] font-semibold text-secondary">
                  {statusLabel}
                </span>
              ) : null}
            </div>

            <h3 className="line-clamp-2 text-base font-bold leading-6 text-neutral-900 sm:text-lg">
              {course.title}
            </h3>

            {course.sub_title ? (
              <p className="line-clamp-2 text-xs leading-5 text-neutral-500 sm:text-sm">
                {course.sub_title}
              </p>
            ) : null}
          </div>

          <div className="flex items-end justify-between gap-3">
            <p className="min-w-0 truncate text-[11px] text-neutral-500 sm:text-xs">
              {metaLabel || " "}
            </p>
            <span className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-neutral-900 sm:text-sm">
              {ctaText}
              <ArrowLeft className="size-4" />
            </span>
          </div>
        </div>
      </article>
    </Link>
  )
}
