import Link from "next/link"
import { ArrowLeft, CalendarClock, Sunrise, Sunset, Video, CalendarDays } from "lucide-react"
import { cn, formatNumber } from "@/lib/utils"
import routes from "@/constants/routes"
import type { OnlineSession } from "@/types/community"
import { sessionScheduleLabel } from "@/app/(website)/sessions/_components/session-utils"
import { SectionEmptyState, SectionHeader } from "../intro/SectionHeader"

export default function LandingSessions({ sessions, className }: { sessions: OnlineSession[]; className?: string }) {
  const items = Array.isArray(sessions) ? sessions : []
  const groups = [
    { key: "morning", title: "صبحگاهی", icon: Sunrise, color: "bg-amber-50 text-amber-700" },
    { key: "evening", title: "عصرگاهی", icon: Sunset, color: "bg-primary/10 text-primary" },
    { key: "other", title: "سایر جلسات", icon: CalendarDays, color: "bg-neutral-100 text-neutral-600" },
  ].map((group) => ({
    ...group,
    items: items.filter((session) => group.key === "other"
      ? session.session_type !== "morning" && session.session_type !== "evening"
      : session.session_type === group.key),
  })).filter((group) => group.items.length)

  return (
    <section className={cn("container flex flex-col gap-7", className)} dir="rtl" aria-label="جلسات آنلاین صبحگاهی و عصرگاهی">
      <SectionHeader icon={CalendarClock} eyebrow="کنار هم، هر هفته" title="جلسات آنلاین" description="زمان جلسات را ببینید و به جمع همراهان بپیوندید." href={routes.sessions} ctaLabel="همه جلسات" />
      {!groups.length ? (
        <SectionEmptyState icon={CalendarClock} title="برنامه جلسات در حال به‌روزرسانی است" description="برای اطلاع از برنامه جدید به صفحه جلسات سر بزنید." href={routes.sessions} ctaLabel="مشاهده جلسات" />
      ) : (
        <div className="grid gap-4 lg:grid-cols-2">
          {groups.map(({ key, title, icon: Icon, color, items: groupItems }) => (
            <article key={key} className="rounded-3xl border border-neutral-200/70 bg-white p-5 shadow-[0_24px_70px_-52px_rgba(14,180,141,0.45)] sm:p-6">
              <div className="flex items-center gap-3">
                <span className={cn("flex size-11 shrink-0 items-center justify-center rounded-2xl", color)}><Icon className="size-5" /></span>
                <div className="min-w-0">
                  <h3 className="font-extrabold text-neutral-900">{key === "other" ? title : `جلسات ${title}`}</h3>
                  <p className="mt-1 text-xs text-neutral-400">{formatNumber(groupItems.length)} جلسه در برنامه</p>
                </div>
              </div>
              <div className="mt-4 divide-y divide-neutral-100">
                {groupItems.slice(0, 2).map((session) => (
                  <div key={session.id} className="flex flex-wrap items-center justify-between gap-3 py-3">
                    <div className="min-w-0 flex-1">
                      <h4 className="truncate text-sm font-bold text-neutral-800">{session.title}</h4>
                      <p className="mt-1 text-xs leading-5 text-neutral-500">{sessionScheduleLabel(session).replace(/\d/g, (digit) => "۰۱۲۳۴۵۶۷۸۹"[Number(digit)])}</p>
                    </div>
                    {session.meeting_url ? (
                      <a href={session.meeting_url} target="_blank" rel="noopener noreferrer" className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-xl bg-primary/10 px-3 text-xs font-bold text-primary transition hover:bg-primary hover:text-white">
                        <Video className="size-4" /> ورود
                      </a>
                    ) : <span className="text-xs text-neutral-400">لینک به‌زودی</span>}
                  </div>
                ))}
              </div>
              {groupItems.length > 2 && (
                <Link href={routes.sessions} className="mt-2 inline-flex items-center gap-1 text-xs font-bold text-primary hover:underline">
                  مشاهده {formatNumber(groupItems.length - 2)} جلسه دیگر <ArrowLeft className="size-4" />
                </Link>
              )}
            </article>
          ))}
        </div>
      )}
    </section>
  )
}
