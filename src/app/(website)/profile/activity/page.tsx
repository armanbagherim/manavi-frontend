import { auth } from "@/auth"
import { redirect } from "next/navigation"
import {
  fetchMySessions,
  fetchMyDonations,
  fetchMyTickets,
} from "@/lib/api/community"
import type { SessionRegistration, Donation, EventTicket } from "@/types/community"
import { sessionTypeLabel } from "../../sessions/_components/session-utils"
import { Video, CalendarDays, HeartHandshake, Ticket } from "lucide-react"

export const metadata = {
  title: "فعالیت‌های من",
}

const DONATION_STATUS: Record<string, { label: string; className: string }> = {
  successful: { label: "موفق", className: "bg-emerald-50 text-emerald-700" },
  pending: { label: "در انتظار", className: "bg-amber-50 text-amber-700" },
  failed: { label: "ناموفق", className: "bg-red-50 text-red-700" },
}

const TICKET_STATUS: Record<string, { label: string; className: string }> = {
  active: { label: "فعال", className: "bg-emerald-50 text-emerald-700" },
  pending: { label: "در انتظار پرداخت", className: "bg-amber-50 text-amber-700" },
  cancelled: { label: "لغو شده", className: "bg-red-50 text-red-700" },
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

export default async function ActivityPage() {
  const session = await auth()
  if (!session?.accessToken) redirect("/login")
  const token = session.accessToken as string

  const [sessions, donations, tickets] = await Promise.all([
    fetchMySessions(token).catch(() => [] as SessionRegistration[]),
    fetchMyDonations(token).catch(() => [] as Donation[]),
    fetchMyTickets(token).catch(() => [] as EventTicket[]),
  ])

  return (
    <div className="flex flex-col gap-8">
      {/* Sessions */}
      <section className="flex flex-col gap-4">
        <div className="flex items-center gap-2">
          <Video className="size-5 text-emerald-600" />
          <h2 className="text-xl font-extrabold text-neutral-900">جلسات من</h2>
        </div>
        {sessions.length === 0 ? (
          <p className="rounded-2xl border border-dashed border-neutral-300 bg-neutral-50 px-4 py-6 text-center text-sm text-neutral-500">
            در هیچ جلسه‌ای ثبت‌نام نکرده‌اید.
          </p>
        ) : (
          <div className="flex flex-col gap-3">
            {sessions.map((reg) => {
              const dayLabel =
                reg.schedule_day !== null && reg.schedule_day !== undefined
                  ? ["شنبه", "یکشنبه", "دوشنبه", "سه‌شنبه", "چهارشنبه", "پنجشنبه", "جمعه"][
                      reg.schedule_day
                    ]
                  : ""
              const timeLabel = reg.schedule_time
                ? reg.schedule_time.slice(0, 5)
                : ""
              const schedule = [dayLabel, timeLabel].filter(Boolean).join(" - ")
              return (
                <div
                  key={reg.id}
                  className="flex items-center justify-between gap-3 rounded-2xl border border-neutral-200/70 bg-white p-4"
                >
                  <div className="flex flex-col gap-1">
                    <span className="text-sm font-bold text-neutral-900">
                      {reg.session_title}
                    </span>
                    <span className="text-xs text-neutral-500">
                      {sessionTypeLabel(reg.session_type)}
                      {schedule ? ` — ${schedule}` : ""}
                    </span>
                  </div>
                  <span className="rounded-lg bg-emerald-50 px-2.5 py-1 text-xs font-bold text-emerald-700">
                    فعال
                  </span>
                </div>
              )
            })}
          </div>
        )}
      </section>

      {/* Donations */}
      <section className="flex flex-col gap-4">
        <div className="flex items-center gap-2">
          <HeartHandshake className="size-5 text-emerald-600" />
          <h2 className="text-xl font-extrabold text-neutral-900">سوابق حمایت مالی</h2>
        </div>
        {donations.length === 0 ? (
          <p className="rounded-2xl border border-dashed border-neutral-300 bg-neutral-50 px-4 py-6 text-center text-sm text-neutral-500">
            هنوز حمایتی ثبت نکرده‌اید.
          </p>
        ) : (
          <div className="flex flex-col gap-3">
            {donations.map((donation) => {
              const status = DONATION_STATUS[donation.status] || DONATION_STATUS.pending
              return (
                <div
                  key={donation.id}
                  className="flex items-center justify-between gap-3 rounded-2xl border border-neutral-200/70 bg-white p-4"
                >
                  <div className="flex flex-col gap-1">
                    <span className="text-sm font-bold text-neutral-900">
                      {Number(donation.amount).toLocaleString("fa-IR")} تومان
                    </span>
                    <span className="text-xs text-neutral-500">
                      {formatDate(donation.created_at)}
                      {donation.note ? ` — ${donation.note}` : ""}
                    </span>
                  </div>
                  <span className={`rounded-lg px-2.5 py-1 text-xs font-bold ${status.className}`}>
                    {status.label}
                  </span>
                </div>
              )
            })}
          </div>
        )}
      </section>

      {/* Tickets */}
      <section className="flex flex-col gap-4">
        <div className="flex items-center gap-2">
          <Ticket className="size-5 text-emerald-600" />
          <h2 className="text-xl font-extrabold text-neutral-900">بلیت‌های رویدادها</h2>
        </div>
        {tickets.length === 0 ? (
          <p className="rounded-2xl border border-dashed border-neutral-300 bg-neutral-50 px-4 py-6 text-center text-sm text-neutral-500">
            بلیتی برای رویدادی ندارید.
          </p>
        ) : (
          <div className="flex flex-col gap-3">
            {tickets.map((ticket) => {
              const status = TICKET_STATUS[ticket.status] || TICKET_STATUS.pending
              return (
                <div
                  key={ticket.id}
                  className="flex items-center justify-between gap-3 rounded-2xl border border-neutral-200/70 bg-white p-4"
                >
                  <div className="flex flex-col gap-1">
                    <span className="text-sm font-bold text-neutral-900">
                      {ticket.event_title}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs text-neutral-500">
                      <CalendarDays className="size-3" />
                      {formatDate(ticket.event_date)}
                    </span>
                  </div>
                  <span className={`rounded-lg px-2.5 py-1 text-xs font-bold ${status.className}`}>
                    {status.label}
                  </span>
                </div>
              )
            })}
          </div>
        )}
      </section>
    </div>
  )
}
