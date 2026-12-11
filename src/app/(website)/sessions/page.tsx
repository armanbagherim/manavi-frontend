import { Breadcrumb } from "@/components/ui/breadcrumb"
import { BackButton } from "@/components/shared"
import { auth } from "@/auth"
import { fetchSessions } from "@/lib/api/community"
import { routes } from "@/constants/routes"
import SessionActions from "./_components/session-actions"
import { sessionScheduleLabel, sessionTypeLabel } from "./_components/session-utils"
import type { OnlineSession } from "@/types/community"
import { CalendarDays, Clock, Users, Video } from "lucide-react"

export const metadata = {
  title: "جلسات آنلاین صبحگاهی و عصرگاهی",
  description:
    "ثبت‌نام رایگان در جلسات آنلاین صبحگاهی و عصرگاهی طریق شکرگزاری با علیرضا عبدی.",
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
  let error = false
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
    { label: "جلسات آنلاین", isActive: true },
  ]

  return (
    <main className="container min-h-dvh">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 pt-6">
        <Breadcrumb items={breadcrumbItems} />
        <BackButton useStoredPath={true} fallbackPath="/" variant="link" />
      </div>

      <div className="mb-10 flex flex-col gap-3">
        <h1 className="text-2xl font-extrabold text-neutral-900 sm:text-3xl">
          جلسات آنلاین صبحگاهی و عصرگاهی
        </h1>
        <p className="max-w-2xl text-sm leading-7 text-neutral-600">
          در جلسات آنلاین طریق شکرگزاری شرکت کنید. ثبت‌نام کاملاً رایگان است و
          لینک جلسه پس از ثبت‌نام در اختیار شما قرار می‌گیرد.
        </p>
      </div>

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
              <h2 className="text-xl font-bold text-neutral-900">جلسات صبحگاهی</h2>
              <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                {morning.map((s) => (
                  <SessionCard key={s.id} session={s} />
                ))}
              </div>
            </section>
          )}

          {evening.length > 0 && (
            <section className="flex flex-col gap-4">
              <h2 className="text-xl font-bold text-neutral-900">جلسات عصرگاهی</h2>
              <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                {evening.map((s) => (
                  <SessionCard key={s.id} session={s} />
                ))}
              </div>
            </section>
          )}

          {other.length > 0 && (
            <section className="flex flex-col gap-4">
              <h2 className="text-xl font-bold text-neutral-900">سایر جلسات</h2>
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
