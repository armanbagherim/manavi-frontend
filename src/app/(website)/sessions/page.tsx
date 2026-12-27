import { Breadcrumb } from "@/components/ui/breadcrumb"
import { BackButton } from "@/components/shared"
import { auth } from "@/auth"
import { fetchSessions } from "@/lib/api/community"
import { routes } from "@/constants/routes"
import SessionActions from "./_components/session-actions"
import { sessionScheduleLabel, sessionTypeLabel } from "./_components/session-utils"
import type { OnlineSession } from "@/types/community"
import { CalendarDays, Clock, Users, Video } from "lucide-react"
import { getHomepageSections } from "@/app/(website)/actions"
import { DAILY_CONVERSATION_COURSE_IDS, fetchCuratedCourses } from "@/lib/landing-course-sections"
import CourseCard from "@/app/(website)/courses/_components/course-card"

export const metadata = {
  title: "گفتگوهای روزانه آنلاین",
  description:
    "ثبت‌نام رایگان در گفتگوهای روزانه آنلاین طریق شکرگزاری با علیرضا عبدی.",
}

const TYPE_STYLES: Record<string, string> = {
  morning: "bg-amber-50 text-amber-700 border-amber-200",
  evening: "bg-indigo-50 text-indigo-700 border-indigo-200",
  other: "bg-neutral-50 text-neutral-600 border-neutral-200",
}

function SessionCard({ session }: { session: OnlineSession }) {
  const schedule = sessionScheduleLabel(session)
  return (
    <article className="flex flex-col gap-4 rounded-2xl border border-neutral-200/70 bg-white p-5 shadow-sm transition-shadow hover:shadow-md">
      <div className="flex items-start justify-between gap-3">
        <div className="flex flex-col gap-2">
          <span
            className={`w-fit rounded-lg border px-2.5 py-1 text-xs font-bold ${TYPE_STYLES[session.session_type] || TYPE_STYLES.other}`}
          >
            {sessionTypeLabel(session.session_type)}
          </span>
          <h3 className="text-lg font-extrabold text-neutral-900">{session.title}</h3>
        </div>
        <SessionActions session={session} />
      </div>

      {session.description && (
        <p className="text-sm leading-7 text-neutral-600">{session.description}</p>
      )}

      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-neutral-500">
        {schedule && (
          <span className="inline-flex items-center gap-1.5">
            <CalendarDays className="size-3.5" />
            {schedule}
          </span>
        )}
        {session.schedule_time && (
          <span className="inline-flex items-center gap-1.5">
            <Clock className="size-3.5" />
            {session.schedule_time.slice(0, 5)}
          </span>
        )}
        <span className="inline-flex items-center gap-1.5">
          <Users className="size-3.5" />
          {session.capacity
            ? `${session.registered_count} / ${session.capacity} نفر`
            : `${session.registered_count} نفر ثبت‌نام شده`}
        </span>
        {session.meeting_url && (
          <a
            href={session.meeting_url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-emerald-600 hover:underline"
          >
            <Video className="size-3.5" />
            لینک جلسه
          </a>
        )}
      </div>
    </article>
  )
}

export default async function SessionsPage() {
  const session = await auth()
  const accessToken = session?.accessToken as string | undefined

  let sessions: OnlineSession[] = []
  let dailyCourses = [] as Awaited<ReturnType<typeof fetchCuratedCourses>>
  let error = false
  try {
    const sections = await getHomepageSections()
    dailyCourses = sections.sections.find((item) => item.key === "daily_conversations")?.courses ?? []
  } catch {
    dailyCourses = await fetchCuratedCourses(DAILY_CONVERSATION_COURSE_IDS, ["کارگاه شکرگزاری", "گفتگوی صبحگاهی", "گفتگوی عصرگاهی", "مدرسه معنوی"])
  }
  try {
    sessions = await fetchSessions(accessToken)
  } catch {
    error = true
  }

  const morning = sessions.filter((s) => s.session_type === "morning")
  const evening = sessions.filter((s) => s.session_type === "evening")
  const other = sessions.filter(
    (s) => s.session_type !== "morning" && s.session_type !== "evening"
  )

  const breadcrumbItems = [
    { label: "خانه", href: routes.home },
    { label: "گفتگوهای روزانه آنلاین", isActive: true },
  ]

  return (
    <main className="container min-h-dvh">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 pt-6">
        <Breadcrumb items={breadcrumbItems} />
        <BackButton useStoredPath={true} fallbackPath="/" variant="link" />
      </div>

      <div className="mb-10 flex flex-col gap-3">
        <h1 className="text-2xl font-extrabold text-neutral-900 sm:text-3xl">
          گفتگوهای روزانه آنلاین
        </h1>
        <p className="max-w-2xl text-sm leading-7 text-neutral-600">
          در برنامه‌های صبح و عصر، کارگاه‌های شکرگزاری و مدرسه معنوی همراه شوید. برای زمان و روش حضور، جزئیات هر برنامه را ببینید.
        </p>
      </div>

      {dailyCourses.length > 0 && (
        <section className="mb-10 flex flex-col gap-4" aria-labelledby="daily-course-heading">
          <div>
            <h2 id="daily-course-heading" className="text-xl font-bold text-neutral-900">گفت‌وگوها و کارگاه‌های روزانه</h2>
            <p className="mt-1 text-sm leading-7 text-neutral-600">محتوای واقعی منتشرشده در سامانه؛ برای دیدن توضیحات هر برنامه، آن را باز کنید.</p>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {dailyCourses.map((course) => <CourseCard key={course.id} course={course} badgeText="گفتگوی روزانه" />)}
          </div>
        </section>
      )}
      {error ? (
        <div className="rounded-2xl border border-dashed border-neutral-300 bg-neutral-50 px-6 py-10 text-center text-sm text-neutral-500">
          خطا در بارگذاری جلسات. لطفاً دوباره تلاش کنید.
        </div>
      ) : sessions.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-neutral-300 bg-neutral-50 px-6 py-10 text-center text-sm text-neutral-500">
          در حال حاضر جلسه فعالی وجود ندارد.
        </div>
      ) : (
        <div className="flex flex-col gap-10">
          {morning.length > 0 && (
            <section className="flex flex-col gap-4">
              <h2 className="text-xl font-bold text-neutral-900">گفتگوهای صبحگاهی</h2>
              <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                {morning.map((s) => (
                  <SessionCard key={s.id} session={s} />
                ))}
              </div>
            </section>
          )}

          {evening.length > 0 && (
            <section className="flex flex-col gap-4">
              <h2 className="text-xl font-bold text-neutral-900">گفتگوهای عصرگاهی</h2>
              <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                {evening.map((s) => (
                  <SessionCard key={s.id} session={s} />
                ))}
              </div>
            </section>
          )}

          {other.length > 0 && (
            <section className="flex flex-col gap-4">
              <h2 className="text-xl font-bold text-neutral-900">دیگر برنامه‌ها</h2>
              <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                {other.map((s) => (
                  <SessionCard key={s.id} session={s} />
                ))}
              </div>
            </section>
          )}
        </div>
      )}
    </main>
  )
}
