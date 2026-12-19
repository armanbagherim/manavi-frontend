"use client"

import { useCallback, useEffect, useState } from "react"
import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation"
import { Armchair, RefreshCw } from "lucide-react"
import { fetchEventSeats } from "@/lib/api/community"
import type { Event, EventTicket } from "@/types/community"
import EventRegisterButton from "./event-register-button"
import EventTicketCard from "./event-ticket-card"
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog"

const SEATS_PER_ROW = 8

export default function EventDetailRegister({ event }: { event: Event }) {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [seatNumbers, setSeatNumbers] = useState<number[]>([])
  const [taken, setTaken] = useState<number[]>([])
  const [total, setTotal] = useState<number | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)
  const [open, setOpen] = useState(false)
  const [createdTickets, setCreatedTickets] = useState<EventTicket[]>([])
  const seatsEnabled = Boolean(event.seats_enabled && event.total_seats) && event.my_ticket_status !== "active" && event.my_ticket_status !== "pending"

  const loadSeats = useCallback(async () => {
    setLoading(true)
    setError(false)
    try {
      const result = await fetchEventSeats(event.id, session?.accessToken)
      const occupied = result.taken_seats.map(Number).filter(Number.isFinite)
      setTaken(occupied)
      setTotal(result.total_seats)
      setSeatNumbers((current) => current.filter((seat) => !occupied.includes(seat)))
    } catch {
      setError(true)
    } finally {
      setLoading(false)
    }
  }, [event.id, session?.accessToken])

  useEffect(() => {
    if (seatsEnabled && status !== "loading") void loadSeats()
  }, [seatsEnabled, status, loadSeats])

  return (
    <div className="flex flex-col gap-4">
      {seatsEnabled && (
        <Dialog open={open} onOpenChange={(next) => {
          setOpen(next)
          if (!next && createdTickets.length) router.refresh()
          if (next && !createdTickets.length && status !== "loading") void loadSeats()
        }}>
          <DialogTrigger asChild>
            <button type="button" className="flex min-h-12 w-full items-center justify-center gap-2 rounded-xl border border-primary/30 bg-primary/5 px-4 text-sm font-bold text-primary transition hover:bg-primary/10">
              <Armchair className="size-4" />
              {seatNumbers.length ? `تغییر ${seatNumbers.length.toLocaleString("fa-IR")} صندلی انتخاب‌شده` : "انتخاب صندلی"}
            </button>
          </DialogTrigger>
          <DialogContent dir="rtl" className="flex max-h-[90dvh] flex-col overflow-hidden rounded-3xl bg-white p-5 sm:max-w-xl sm:p-6">
            <div className="pe-8">
              <DialogTitle className="text-right text-lg font-extrabold">{createdTickets.length ? "بلیت‌های شما" : "انتخاب صندلی"}</DialogTitle>
              <DialogDescription className="mt-2 text-right text-xs leading-6">{createdTickets.length ? "ثبت‌نام انجام شد؛ بلیت‌ها در پروفایل شما نیز در دسترس هستند." : "تا ۲۰ صندلی آزاد انتخاب کنید؛ برای هر صندلی بلیت جدا صادر می‌شود."}</DialogDescription>
            </div>
        {createdTickets.length ? (
          <div className="min-h-0 overflow-y-auto">
            {createdTickets.map((ticket) => <EventTicketCard key={ticket.id} ticket={ticket} />)}
          </div>
        ) : (
          <>
        <div className="min-h-0 overflow-y-auto rounded-2xl border border-neutral-200 bg-neutral-50/70 p-4">
          <div className="flex items-center justify-between gap-2">
            <h3 className="flex items-center gap-2 text-sm font-extrabold text-neutral-900"><Armchair className="size-4 text-primary" /> نقشه سالن</h3>
            <button type="button" onClick={loadSeats} disabled={loading} className="rounded-lg p-2 text-primary hover:bg-primary/10" aria-label="به‌روزرسانی صندلی‌ها"><RefreshCw className={`size-4 ${loading ? "animate-spin" : ""}`} /></button>
          </div>
          <div className="mt-4 rounded-t-[50%] border-t-4 border-primary/40 bg-primary/5 py-2 text-center text-xs font-bold text-primary">جایگاه / سن</div>
          <div className="mt-4 flex flex-wrap gap-3 text-[11px] text-neutral-600">
            <span className="flex items-center gap-1"><span className="size-3 rounded bg-white ring-1 ring-neutral-300" /> آزاد</span>
            <span className="flex items-center gap-1"><span className="size-3 rounded bg-primary" /> انتخاب شما</span>
            <span className="flex items-center gap-1"><span className="size-3 rounded bg-neutral-300" /> رزرو شده</span>
          </div>
          {loading ? <p className="py-6 text-center text-xs text-neutral-500">در حال دریافت صندلی‌ها...</p> : error ? (
            <p role="alert" className="py-6 text-center text-xs text-red-600">دریافت صندلی‌ها ناموفق بود. لطفاً دوباره تلاش کنید.</p>
          ) : !total ? (
            <p role="alert" className="py-6 text-center text-xs text-neutral-500">تعداد صندلی‌های رویداد هنوز تنظیم نشده است.</p>
          ) : (
            <div className="mt-4 max-h-80 overflow-auto" aria-label="نقشه صندلی‌ها">
              {Array.from({ length: Math.ceil(total / SEATS_PER_ROW) }, (_, row) => (
                <div key={row} className="mb-2 flex min-w-[280px] items-center gap-2">
                  <span className="w-10 shrink-0 text-[10px] text-neutral-500">ردیف {(row + 1).toLocaleString("fa-IR")}</span>
                  <div className="grid flex-1 grid-cols-8 gap-1">
                    {Array.from({ length: Math.min(SEATS_PER_ROW, total - row * SEATS_PER_ROW) }, (_, index) => {
                      const number = row * SEATS_PER_ROW + index + 1
                      const occupied = taken.includes(number)
                      const selected = seatNumbers.includes(number)
                      return <button key={number} type="button" disabled={occupied || (!selected && seatNumbers.length >= 20)} aria-label={`صندلی ${number.toLocaleString("fa-IR")}${occupied ? "، رزرو شده" : ""}`} aria-pressed={selected} onClick={() => setSeatNumbers((current) => selected ? current.filter((seat) => seat !== number) : [...current, number])} className={`aspect-square rounded-t-xl rounded-b-md border text-xs font-bold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${occupied ? "cursor-not-allowed border-neutral-200 bg-neutral-300 text-neutral-500" : selected ? "border-primary bg-primary text-white" : "border-neutral-200 bg-white text-neutral-600 hover:border-primary hover:text-primary disabled:opacity-40"}`}>{number.toLocaleString("fa-IR")}</button>
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}
          {seatNumbers.length > 0 && <p className="mt-3 text-xs font-bold text-primary">صندلی‌های انتخاب‌شده: {[...seatNumbers].sort((a, b) => a - b).map((seat) => seat.toLocaleString("fa-IR")).join("، ")}</p>}
        </div>
            {seatNumbers.length > 0 && <p className="text-sm font-bold text-neutral-700">مبلغ کل: {event.is_free ? "رایگان" : `${(Number(event.price) * seatNumbers.length).toLocaleString("fa-IR")} تومان`}</p>}
            {seatNumbers.length > 0 && !loading && !error ? (
              <EventRegisterButton event={event} seatNumbers={seatNumbers} onRegistrationError={loadSeats} onTicketsCreated={setCreatedTickets} finalPurchase />
            ) : (
              <button type="button" disabled className="min-h-11 w-full rounded-xl bg-primary px-4 text-sm font-bold text-white opacity-50">خرید نهایی</button>
            )}
          </>
        )}
          </DialogContent>
        </Dialog>
      )}
      {!seatsEnabled && <EventRegisterButton event={event} />}
    </div>
  )
}
