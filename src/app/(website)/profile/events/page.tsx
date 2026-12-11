import Link from "next/link"
import { redirect } from "next/navigation"
import { auth } from "@/auth"
import { fetchMyTickets } from "@/lib/api/community"
import EventTicketCard from "../../events/_components/event-ticket-card"
import type { EventTicket } from "@/types/community"

export default async function MyEventsPage() {
  const session = await auth()
  if (!session?.accessToken) redirect("/login")

  let tickets: EventTicket[] = []
  let failed = false
  try {
    tickets = await fetchMyTickets(session.accessToken)
  } catch {
    failed = true
  }

  return (
    <section className="rounded-3xl border border-neutral-200 bg-white p-5 sm:p-8">
      <h1 className="text-xl font-extrabold">رویدادها و همایش‌های من</h1>
      <p className="mt-2 text-sm text-neutral-500">بلیت‌ها و اطلاعات ورود به رویدادهای شما</p>
      {failed ? (
        <p className="mt-6 text-sm text-red-600">دریافت بلیت‌ها ممکن نشد؛ لطفاً دوباره تلاش کنید.</p>
      ) : tickets.length === 0 ? (
        <p className="mt-6 text-sm text-neutral-500">هنوز در رویدادی ثبت‌نام نکرده‌اید. <Link href="/events" className="font-bold text-primary">مشاهده رویدادها</Link></p>
      ) : (
        <div className="mt-4 space-y-5">
          {tickets.map((ticket) => (
            <div key={ticket.id}>
              <EventTicketCard ticket={ticket} />
              <Link href={`/events/${ticket.event}`} className="mt-3 inline-flex rounded-xl bg-primary px-4 py-2 text-sm font-bold text-white">
                مشاهده رویداد و ورود به جلسه
              </Link>
            </div>
          ))}
        </div>
      )}
    </section>
  )
}
