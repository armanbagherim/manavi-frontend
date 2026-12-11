"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { useSession } from "next-auth/react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { registerEvent } from "@/lib/api/community"
import type { Event, EventTicket, PayResponse } from "@/types/community"
import EventTicketCard from "./event-ticket-card"
import { BadgeCheck, CreditCard, Loader2, Ticket } from "lucide-react"

interface EventRegisterButtonProps {
  event: Event
  seatNumber?: number
  seatNumbers?: number[]
  onRegistrationError?: () => void
  onTicketsCreated?: (tickets: EventTicket[]) => void
  finalPurchase?: boolean
}

function isPayResponse(data: EventTicket | { tickets: EventTicket[] } | PayResponse): data is PayResponse {
  return "terminal_url" in data
}

export default function EventRegisterButton({
  event,
  seatNumber,
  seatNumbers,
  onRegistrationError,
  onTicketsCreated,
  finalPurchase = false,
}: EventRegisterButtonProps) {
  const { data: sessionData } = useSession()
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [tickets, setTickets] = useState<EventTicket[]>([])

  const accessToken = sessionData?.accessToken as string | undefined
  const myStatus = event.my_ticket_status

  const handleRegister = async () => {
    if (event.seats_enabled && seatNumber == null && !seatNumbers?.length && myStatus !== "pending") {
      router.push(`/events/${event.id}`)
      return
    }
    if (!accessToken) {
      toast.error("لطفاً ابتدا وارد حساب کاربری خود شوید")
      router.push("/login")
      return
    }
    setLoading(true)
    try {
      const result = await registerEvent(event.id, accessToken, seatNumber, seatNumbers)
      if (isPayResponse(result)) {
        if (result.terminal_url) {
          window.location.href = result.terminal_url
          return
        }
        toast.error(result.msg || "خطا در شروع پرداخت")
      } else {
        const createdTickets = "tickets" in result ? result.tickets : [result]
        setTickets(createdTickets)
        toast.success("ثبت‌نام شما با موفقیت انجام شد")
        if (onTicketsCreated) onTicketsCreated(createdTickets)
        else router.refresh()
      }
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "خطا در ثبت‌نام رویداد")
      onRegistrationError?.()
    } finally {
      setLoading(false)
    }
  }

  let button
  if (myStatus === "active" || tickets.some((ticket) => ticket.status === "active")) {
    button = (
      event.online_url ? (
        <a href={event.online_url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-primary px-3 py-2 text-sm font-bold text-white hover:bg-primary/90">
          <BadgeCheck className="size-4" /> ورود به جلسه
        </a>
      ) : (
        <Link href="/profile/events" className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-primary/20 bg-primary/5 px-3 py-2 text-xs font-bold text-primary-800">
          <BadgeCheck className="size-4" /> ثبت‌نام شده؛ مشاهده بلیت
        </Link>
      )
    )
  } else if (myStatus === "pending") {
    button = (
      <Button onClick={handleRegister} disabled={loading} className="h-11 w-full rounded-xl bg-secondary px-4 text-xs font-bold text-neutral-900">
        <CreditCard className="size-4" /> {loading ? "در حال پردازش..." : "ادامه پرداخت"}
      </Button>
    )
  } else {
    button = (
      <Button
        onClick={handleRegister}
        disabled={loading || event.is_full}
        className="h-11 w-full rounded-xl bg-primary px-4 text-xs font-bold text-white hover:bg-primary/90"
      >
        {event.is_full ? (
          "ظرفیت تکمیل شده"
        ) : loading ? (
          <>
            <Loader2 className="size-4 animate-spin" />
            در حال ثبت‌نام...
          </>
        ) : (
          <>
            <Ticket className="size-4" />
            {finalPurchase ? "خرید نهایی" : event.seats_enabled && seatNumber == null && !seatNumbers?.length ? "انتخاب صندلی" : event.is_free ? "ثبت‌نام رایگان" : "خرید بلیت"}
          </>
        )}
      </Button>
    )
  }

  return (
    <div className="w-full">
      {button}
      {tickets.map((ticket) => <EventTicketCard key={ticket.id} ticket={ticket} />)}
    </div>
  )
}
