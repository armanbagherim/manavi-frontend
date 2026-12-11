import Link from "next/link"
import Image from "next/image"
import { cn, formatNumber } from "@/lib/utils"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { CalendarDays, ChevronLeft, Clock, GraduationCap, MonitorPlay, type LucideIcon } from "lucide-react"
import { Course } from '@/types/course'
import { routes } from "@/constants/routes"
import { courseTypeFa } from "@/types/course"

type DiscussionCardProps = {
  discussion: Course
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

export default function DiscussionCard({
  discussion,
  className,
  ctaText = "مشاهده",
}: DiscussionCardProps) {
  const sessions = discussion.sessions_count ?? discussion.total_episodes_count
  const durationLabel = formatDuration(discussion.duration_minutes ?? discussion.total_time)
  const formatLabel = courseTypeFa[discussion.type]
  const teacherName = discussion.author?.full_name || discussion.author?.username
  const metaItems: { icon: LucideIcon; label: string }[] = [
    sessions ? { icon: CalendarDays, label: `${formatNumber(sessions)} جلسه` } : null,
    durationLabel ? { icon: Clock, label: durationLabel } : null,
    formatLabel ? { icon: MonitorPlay, label: `برگزاری: ${formatLabel}` } : null,
    teacherName ? { icon: GraduationCap, label: `مدرس: ${teacherName}` } : null,
  ].filter((item): item is { icon: LucideIcon; label: string } => Boolean(item))

  return (
    <Link href={routes.course.detail.replace("{id}", discussion.id.toString())} className={cn("block h-full", className)}>
      <Card className="flex h-full flex-col overflow-hidden rounded-2xl border px-3 pb-3 pt-3 transition-colors hover:border-neutral-300" dir="rtl">
        {/* Media */}
        <div className="relative h-32 w-full overflow-hidden rounded-2xl">
          {discussion.image ? (
            <Image
              src={discussion.image}
              alt={discussion.title}
              fill
              sizes="(min-width: 768px) 320px, 100vw"
              loading="lazy"
              className="object-cover"
              priority={false}
            />
          ) : (
            <div className="absolute inset-0 bg-gradient-to-br from-neutral-800 to-neutral-700" />
          )}

          {/* Badge */}
          {/* {discussion.type ? (
            <Badge className="absolute bottom-2.5 left-2.5 z-10 rounded-full bg-white/90 px-2 py-0.5 text-[11px] font-semibold text-neutral-800 backdrop-blur">
              {courseTypeFa[discussion.type]}
            </Badge>
          ) : null} */}
        </div>

        {/* Content */}
        <div className="mt-3 flex-1 space-y-1.5">
          <h3 className="text-sm line-clamp-2 font-semibold leading-5 text-neutral-800">{discussion.title}</h3>
          <p className="line-clamp-2 h-8 text-xs leading-4 text-neutral-500">{discussion.sub_title}</p>
        </div>

        {/* Meta */}
        {metaItems.length > 0 ? (
          <div className="mt-2 flex flex-wrap items-center gap-1.5">
            {metaItems.map((item) => {
              const Icon = item.icon
              return (
                <span key={item.label} className="inline-flex max-w-full items-center gap-1 rounded-full bg-neutral-100 px-2 py-1 text-[11px] font-medium text-neutral-600">
                  <Icon className="size-3.5 shrink-0 text-neutral-400" />
                  <span className="truncate">{item.label}</span>
                </span>
              )
            })}
          </div>
        ) : null}

        {/* CTA */}
        <div className="mt-auto pt-3">
          <Button size="sm" className="flex h-9 w-full items-center justify-center rounded-lg bg-primary text-xs font-bold text-white hover:bg-primary/90">
            {ctaText}
            <ChevronLeft className="ms-1" size={16} />
          </Button>
        </div>
      </Card>
    </Link>
  )
}


