import Link from "next/link"
import { notFound } from "next/navigation"
import { Breadcrumb } from "@/components/ui/breadcrumb"
import { BackButton } from "@/components/shared"
import { routes } from "@/constants/routes"
import { fetchEventDetail } from "@/lib/api/community"
import { auth } from "@/auth"
import type { Event } from "@/types/community"
import {
  Armchair,
  ArrowRight,
  CalendarDays,
  Clock3,
  MapPin,
  ShieldCheck,
  Ticket,
  Users,
  Video,
} from "lucide-react"
import EventDetailRegister from "../_components/event-detail-register"

export const metadata = {
  title: "جزئیات رویداد",
  description: "اطلاعات و ثبت‌نام در همایش‌ها و رویدادهای طریق شکرگزاری.",
}

const EVENT_TYPE_LABELS: Record<string, string> = {
  online: "آنلاین",
  in_person: "حضوری",
  hybrid: "ترکیبی",
}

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

function formatPrice(price: string) {
  const num = Number(price)
  if (!num) return "رایگان"
  return `${num.toLocaleString("fa-IR")} تومان`
}

function InfoTile({
  icon: Icon,
  label,
  children,
}: {
  icon: typeof CalendarDays
  label: string
  children: React.ReactNode
}) {
  return (
    <div className="flex items-start gap-3 rounded-2xl border border-neutral-200/70 bg-white p-4">
      <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
        <Icon className="size-4" />
      </span>
      <div className="flex min-w-0 flex-col gap-1">
        <span className="text-[10px] text-neutral-400">{label}</span>
        <div className="text-xs font-bold leading-6 text-neutral-800">{children}</div>
      </div>
    </div>
  )
}

export default async function EventDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const eventId = Number(id)
  if (!Number.isFinite(eventId)) notFound()

  let event: Event
  try {
    const session = await auth()
    event = await fetchEventDetail(eventId, session?.accessToken)
  } catch {
    notFound()
  }

  const breadcrumbItems = [
    { label: "خانه", href: routes.home },
    { label: "همایش‌ها و رویدادها", href: routes.events },
    { label: event.title, isActive: true },
  ]

  const typeLabel = EVENT_TYPE_LABELS[event.event_type] || event.event_type
  const isOnline = event.event_type !== "in_person"
  const isInPerson = event.event_type !== "online"
  const imageUrl = event.image_url || event.image
  const capacityPercent =
    event.capacity && event.capacity > 0
      ? Math.min(100, Math.round((event.registered_count / event.capacity) * 100))
      : null

  return (
    <main className="container min-h-dvh px-4 pb-16 sm:px-5 lg:px-6">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 pt-6">
        <Breadcrumb items={breadcrumbItems} />
        <BackButton useStoredPath={true} fallbackPath="/events" variant="link" />
      </div>

      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,1fr)_360px]">
        <div className="flex flex-col gap-5">
          <div className="relative h-60 w-full overflow-hidden rounded-[28px] border border-neutral-200/70 bg-neutral-100 shadow-[0_30px_80px_-50px_rgba(15,23,42,0.45)] sm:h-80">
            {imageUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={imageUrl}
                alt={event.title}
                className="size-full object-cover"
              />
            ) : (
              <div className="flex size-full items-center justify-center bg-gradient-to-br from-primary-800 via-primary-700 to-primary">
                <span className="text-6xl font-extrabold text-white/80">
                  {event.title.slice(0, 1)}
                </span>
              </div>
            )}
            <div
              className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-neutral-950/60 to-transparent"
              aria-hidden="true"
            />
            <span className="absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1.5 text-[11px] font-bold text-neutral-800 backdrop-blur">
              {event.event_type === "in_person" ? (
                <MapPin className="size-3.5 text-primary" />
              ) : (
                <Video className="size-3.5 text-primary" />
              )}
              {typeLabel}
            </span>
            {event.is_full && (
              <span className="absolute left-4 top-4 rounded-full bg-neutral-900/85 px-3 py-1.5 text-[11px] font-bold text-white backdrop-blur">
                ظرفیت تکمیل شده
              </span>
            )}
          </div>

          <article className="flex flex-col gap-6 rounded-[28px] border border-neutral-200/70 bg-white p-5 shadow-[0_18px_50px_-45px_rgba(15,23,42,0.35)] sm:p-8">
            <div className="flex flex-col gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-[11px] font-bold text-primary">
                  <CalendarDays className="size-3.5" />
                  {formatDate(event.event_date)}
                </span>
                {event.is_free && (
                  <span className="rounded-full border border-secondary/30 bg-secondary/10 px-3 py-1 text-[11px] font-bold text-secondary-800">
                    شرکت رایگان
                  </span>
                )}
              </div>

              <h1 className="text-2xl font-extrabold leading-relaxed tracking-tight text-neutral-900 sm:text-3xl">
                {event.title}
              </h1>
            </div>

            {event.description && (
              <p className="whitespace-pre-wrap text-sm leading-8 text-neutral-600 sm:text-base">
                {event.description}
              </p>
            )}

            <div className="flex flex-col gap-3 border-t border-neutral-100 pt-5">
              <h2 className="text-sm font-extrabold text-neutral-900">
                اطلاعات رویداد
              </h2>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <InfoTile icon={CalendarDays} label="شروع رویداد">
                  {formatDate(event.event_date)}
                </InfoTile>

                {event.end_date && (
                  <InfoTile icon={Clock3} label="پایان رویداد">
                    {formatDate(event.end_date)}
                  </InfoTile>
                )}

                {isOnline && event.online_url && (
                  <InfoTile icon={Video} label="شرکت آنلاین">
                    <a
                      href={event.online_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary-800 underline-offset-4 hover:underline"
                    >
                      ورود به لینک آنلاین
                    </a>
                  </InfoTile>
                )}

                {isInPerson && event.address && (
                  <InfoTile icon={MapPin} label="محل برگزاری">
                    {event.address}
                  </InfoTile>
                )}

                <InfoTile icon={Users} label="ثبت‌نام‌ها">
                  {event.registered_count.toLocaleString("fa-IR")}
                  {event.capacity
                    ? ` از ${event.capacity.toLocaleString("fa-IR")} نفر`
                    : " نفر"}
                </InfoTile>

                {event.seats_enabled && event.available_seats != null && (
                  <InfoTile icon={Armchair} label="صندلی‌های موجود">
                    {event.available_seats.toLocaleString("fa-IR")} صندلی
                  </InfoTile>
                )}
              </div>
            </div>
          </article>
        </div>

        <aside className="flex flex-col gap-4 lg:sticky lg:top-24">
          <div className="relative overflow-hidden rounded-[28px] border border-neutral-200/70 bg-white p-5 shadow-[0_24px_70px_-45px_rgba(14,180,141,0.5)]">
            <div
              className="pointer-events-none absolute -left-16 -top-20 size-44 rounded-full bg-primary/10 blur-3xl"
              aria-hidden="true"
            />

            <div className="relative flex flex-col gap-4">
              <div className="flex items-center gap-2">
                <span className="flex size-9 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Ticket className="size-4" />
                </span>
                <h2 className="text-sm font-extrabold text-neutral-900">
                  ثبت‌نام در رویداد
                </h2>
              </div>

              <div className="flex items-end justify-between gap-3 border-b border-neutral-100 pb-4">
                <div className="flex flex-col gap-1">
                  <span className="text-[10px] text-neutral-400">هزینه شرکت</span>
                  <span
                    className={`text-lg font-extrabold ${
                      event.is_free ? "text-primary-800" : "text-neutral-900"
                    }`}
                  >
                    {formatPrice(event.price)}
                  </span>
                </div>
                {event.my_ticket_status === "active" && (
                  <span className="rounded-full bg-primary/10 px-2.5 py-1 text-[10px] font-bold text-primary-800">
                    ثبت‌نام شده
                  </span>
                )}
              </div>

              {capacityPercent != null && (
                <div className="flex flex-col gap-2">
                  <div className="flex items-center justify-between text-[10px] text-neutral-500">
                    <span>ظرفیت تکمیل‌شده</span>
                    <span className="font-bold text-neutral-700">
                      {capacityPercent.toLocaleString("fa-IR")}%
                    </span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-neutral-100">
                    <div
                      className="h-full rounded-full bg-gradient-to-l from-primary to-primary-500"
                      style={{ width: `${capacityPercent}%` }}
                    />
                  </div>
                </div>
              )}

              <EventDetailRegister event={event} />

              <p className="flex items-start gap-1.5 text-[10px] leading-5 text-neutral-400">
                <ShieldCheck className="mt-0.5 size-3.5 shrink-0 text-primary" />
                بلیت‌های ثبت‌شده را در بخش رویدادهای من در پروفایل مشاهده کنید.
              </p>
            </div>
          </div>

          <div className="rounded-[24px] border border-neutral-200/70 bg-neutral-50/60 p-4">
            <p className="text-[11px] leading-6 text-neutral-500">
              برای تغییر یا لغو ثبت‌نام، از پنل کاربری خود یا پشتیبانی طریق
              شکرگزاری کمک بگیرید.
            </p>
          </div>
        </aside>
      </div>

      <div className="mt-8 flex justify-center">
        <Link
          href="/events/check-in"
          className="inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-[11px] font-medium text-neutral-400 transition hover:text-primary-800"
        >
          ثبت حضور بلیت (برای مسئولان رویداد)
          <ArrowRight className="size-3.5" />
        </Link>
      </div>
    </main>
  )
}
