"use client"

import { toast } from "sonner"
import type { EventTicket } from "@/types/community"
import {
  Armchair,
  CalendarDays,
  Copy,
  QrCode,
  Ticket,
  UserRound,
} from "lucide-react"

function formatDate(dateStr: string) {
  try {
    return new Date(dateStr).toLocaleDateString("fa-IR", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })
  } catch {
    return dateStr
  }
}

export default function EventTicketCard({ ticket }: { ticket: EventTicket }) {
  const copyCode = async () => {
    if (!ticket.ticket_code) return
    try {
      await navigator.clipboard.writeText(ticket.ticket_code)
      toast.success("کد بلیت کپی شد")
    } catch {
      toast.error("کپی ناموفق بود، لطفاً کد را به‌صورت دستی یادداشت کنید")
    }
  }

  return (
    <div className="mt-4 overflow-hidden rounded-[24px] border border-primary/20 bg-gradient-to-br from-white to-primary/[0.06] shadow-[0_20px_50px_-40px_rgba(14,180,141,0.8)]">
      <div className="flex items-center gap-2 px-4 py-3">
        <span className="flex size-9 items-center justify-center rounded-xl bg-primary/10 text-primary">
          <Ticket className="size-4" />
        </span>
        <div className="flex min-w-0 flex-col">
          <span className="text-xs font-extrabold text-neutral-900">
            بلیت الکترونیکی شما
          </span>
          {ticket.event_title && (
            <span className="truncate text-[10px] text-neutral-500">
              {ticket.event_title}
            </span>
          )}
        </div>
        {ticket.status && (
          <span className="ms-auto shrink-0 rounded-full bg-white px-2.5 py-1 text-[10px] font-bold text-primary-800 shadow-sm">
            {ticket.status === "active" ? "فعال" : "در انتظار پرداخت"}
          </span>
        )}
      </div>

      <div className="border-t border-dashed border-primary/25" />

      <div className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center">
        <div className="relative flex size-28 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-primary/15 bg-white p-1.5">
          {ticket.qr_image ? (
            // Absolute QR URL comes from the backend; plain img avoids remote-pattern config.
            // eslint-disable-next-line @next/next/no-img-element
            <img src={ticket.qr_image} alt="کد QR بلیت" className="size-full object-contain" />
          ) : (
            <span className="flex flex-col items-center gap-1 px-2 text-center text-[10px] leading-5 text-neutral-400">
              <QrCode className="size-6 text-neutral-300" />
              کد QR پس از تایید پرداخت قابل مشاهده است
            </span>
          )}
        </div>

        <div className="flex min-w-0 flex-1 flex-col gap-3">
          <div className="flex flex-col gap-1">
            <span className="text-[10px] font-medium text-neutral-400">کد بلیت</span>
            <div className="flex items-center gap-2" dir="ltr">
              <span className="max-w-full truncate rounded-xl border border-neutral-200 bg-white px-3 py-1.5 font-mono text-sm font-bold tracking-wider text-neutral-900">
                {ticket.ticket_code || "—"}
              </span>
              {ticket.ticket_code && (
                <button
                  type="button"
                  onClick={copyCode}
                  aria-label="کپی کد بلیت"
                  className="flex size-10 shrink-0 items-center justify-center rounded-lg text-primary transition hover:bg-primary/10"
                >
                  <Copy className="size-4" />
                </button>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-[11px] text-neutral-600">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-2.5 py-1">
              <CalendarDays className="size-3.5 text-primary" />
              {formatDate(ticket.event_date)}
            </span>
            {ticket.seat_number != null && (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-2.5 py-1">
                <Armchair className="size-3.5 text-primary" />
                صندلی {ticket.seat_number.toLocaleString("fa-IR")}
              </span>
            )}
            {ticket.attendee_name && (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-2.5 py-1">
                <UserRound className="size-3.5 text-primary" />
                {ticket.attendee_name}
              </span>
            )}
          </div>
        </div>
      </div>

      <div className="flex items-center justify-center gap-1.5 border-t border-dashed border-primary/20 bg-white/60 px-4 py-2 text-[10px] text-neutral-400">
        <QrCode className="size-3" />
        این بلیت را در ورودی رویداد همراه داشته باشید.
      </div>
    </div>
  )
}
