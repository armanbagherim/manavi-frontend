import { Breadcrumb } from "@/components/ui/breadcrumb"
import { BackButton } from "@/components/shared"
import { auth } from "@/auth"
import { fetchEventPageHero, fetchEvents } from "@/lib/api/community"
import { routes } from "@/constants/routes"
import EventRegisterButton from "./_components/event-register-button"
import type { Event } from "@/types/community"
import Image from "next/image"
import Link from "next/link"
import { getHomepageSections } from "@/app/(website)/actions"
import { fetchCuratedCourses, CONFERENCE_COURSE_IDS } from "@/lib/landing-course-sections"
import CourseCard from "@/app/(website)/courses/_components/course-card"
import {
  CalendarDays,
  CalendarX2,
  Clock3,
  MapPin,
  Ticket,
  Users,
  Video,
  WifiOff,
} from "lucide-react"

export const metadata = {
  title: "همایش‌ها و رویدادها",
  description: "لیست همایش‌ها و رویدادهای طریق شکرگزاری و ثبت‌نام در آن‌ها.",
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

function EventCard({ event }: { event: Event }) {
  const typeLabel = EVENT_TYPE_LABELS[event.event_type] || event.event_type
  const isOnline = event.event_type !== "in_person"
  const isInPerson = event.event_type !== "online"
  const imageUrl = event.image_url || event.image || "/assets/event-placeholder.svg"

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[28px] border border-neutral-200/70 bg-white shadow-[0_18px_50px_-40px_rgba(15,23,42,0.35)] transition duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-[0_30px_70px_-42px_rgba(14,180,141,0.45)]">
      <Link
        href={`/events/${event.id}`}
        className="relative block h-48 w-full overflow-hidden bg-neutral-100 sm:h-52"
      >
        <Image
          src={imageUrl}
          alt={event.title}
          fill
          className="object-cover transition duration-500 group-hover:scale-[1.04]"
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />

        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-neutral-950/70 to-transparent"
          aria-hidden="true"
        />

        <span className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-bold text-neutral-800 backdrop-blur">
          {event.event_type === "in_person" ? (
            <MapPin className="size-3 text-primary" />
          ) : (
            <Video className="size-3 text-primary" />
          )}
          {typeLabel}
        </span>

        {event.is_full && (
          <span className="absolute left-3 top-3 rounded-full bg-neutral-900/85 px-2.5 py-1 text-[10px] font-bold text-white backdrop-blur">
            ظرفیت تکمیل
          </span>
        )}
        {event.my_ticket_status === "active" && (
          <span className="absolute left-3 bottom-3 rounded-full bg-primary px-3 py-1 text-xs font-bold text-white">
            ثبت‌نام شده
          </span>
        )}

        <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-bold text-neutral-700 backdrop-blur">
          <CalendarDays className="size-3 text-primary" />
          {formatDate(event.event_date)}
        </span>
      </Link>

      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex flex-col gap-1.5">
          <Link
            href={`/events/${event.id}`}
            className="line-clamp-2 text-lg font-extrabold leading-8 text-neutral-900 transition hover:text-primary-800"
          >
            {event.title}
          </Link>
          {event.description && (
            <p className="line-clamp-2 text-sm leading-7 text-neutral-500">
              {event.description}
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-1.5 text-[11px] text-neutral-600">
          {isOnline && event.online_url && (
            <a
              href={event.online_url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-primary/5 px-2.5 py-1 font-bold text-primary-800 transition hover:bg-primary/10"
            >
              <Video className="size-3.5" />
              لینک آنلاین
            </a>
          )}
          {isInPerson && event.address && (
            <span className="inline-flex max-w-full items-center gap-1.5 rounded-full bg-neutral-50 px-2.5 py-1">
              <MapPin className="size-3.5 shrink-0 text-primary" />
              <span className="truncate">{event.address}</span>
            </span>
          )}
          <span className="inline-flex items-center gap-1.5 rounded-full bg-neutral-50 px-2.5 py-1">
            <Users className="size-3.5 text-primary" />
            {event.registered_count.toLocaleString("fa-IR")}
            {event.capacity
              ? ` از ${event.capacity.toLocaleString("fa-IR")}`
              : " ثبت‌نام"}
          </span>
        </div>

        <div className="mt-auto flex flex-col gap-3 border-t border-neutral-100 pt-4">
          <div className="flex items-center justify-between gap-3">
            <div className="flex flex-col">
              <span className="text-[10px] text-neutral-400">هزینه شرکت</span>
              <span
                className={`text-sm font-extrabold ${
                  event.is_free ? "text-primary-800" : "text-neutral-900"
                }`}
              >
                {formatPrice(event.price)}
              </span>
            </div>
            {event.end_date && (
              <span className="inline-flex items-center gap-1 text-[10px] text-neutral-400">
                <Clock3 className="size-3" />
                تا {formatDate(event.end_date)}
              </span>
            )}
          </div>

          <EventRegisterButton event={event} />
          <Link href={`/events/${event.id}`} className="flex min-h-10 items-center justify-center rounded-xl border border-neutral-200 text-xs font-bold text-neutral-700 hover:border-primary/40 hover:text-primary">
            مشاهده جزئیات رویداد
          </Link>
        </div>
      </div>
    </article>
  )
}

export default async function EventsPage() {
  const session = await auth()
  const accessToken = session?.accessToken as string | undefined

  let events: Event[] = []
  const pageHero = await fetchEventPageHero(accessToken)
  let faithCourse = null as Awaited<ReturnType<typeof fetchCuratedCourses>>[number] | null
  try {
    const sections = await getHomepageSections()
    faithCourse = sections.sections.find((item) => item.key === "events_courses")?.courses.find((course) => course.id === 15) ?? null
  } catch {
    faithCourse = (await fetchCuratedCourses(CONFERENCE_COURSE_IDS, ["قدرت ایمان", "شکرگزاری و ایمان"]))[0] ?? null
  }
  let error = false
  try {
    events = await fetchEvents(accessToken)
  } catch {
    error = true
  }

  const breadcrumbItems = [
    { label: "خانه", href: routes.home },
    { label: "همایش‌ها و رویدادها", isActive: true },
  ]

  const heroEvent = events.find((event) => event.image_url || event.image)
  const heroImageUrl = pageHero?.image_url || pageHero?.image || heroEvent?.image_url || heroEvent?.image

  return (
    <main className="container min-h-dvh px-4 pb-16 sm:px-5 lg:px-6">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 pt-6">
        <Breadcrumb items={breadcrumbItems} />
        <BackButton useStoredPath={true} fallbackPath="/" variant="link" />
      </div>

      <section className="relative mb-8 flex min-h-[360px] items-center overflow-hidden rounded-[28px] border border-neutral-200/70 bg-neutral-900 px-5 py-8 animate-in fade-in slide-in-from-bottom-4 duration-700 motion-reduce:animate-none sm:px-10 sm:py-12">
        {heroImageUrl && (
          <>
            <Image
              src={heroImageUrl}
              alt=""
              fill
              priority
              sizes="(max-width: 768px) 100vw, 1280px"
              className="object-cover"
            />
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-l from-neutral-950/85 via-neutral-950/55 to-neutral-950/20"
              aria-hidden="true"
            />
          </>
        )}
        <div
          className="pointer-events-none absolute -left-20 -top-24 size-64 rounded-full bg-primary/20 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-24 right-0 size-56 rounded-full bg-secondary/10 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative z-10 flex w-full flex-col gap-5">
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-white/25 bg-black/25 px-3 py-1 text-xs font-bold text-white backdrop-blur-sm">
            <CalendarDays className="size-3.5" />
            همایش‌ها و رویدادها
          </span>

          <div className="flex flex-col gap-3">
            <h1 className="max-w-2xl text-2xl font-extrabold leading-snug tracking-tight text-white sm:text-4xl">
              {pageHero?.title || "هم‌نوا شوید؛ در لحظه‌هایی که کنار هم می‌سازیم"}
            </h1>
            <p className="max-w-2xl text-sm leading-7 text-white/85 sm:text-base">
              {pageHero?.description || "در همایش‌ها و رویدادهای طریق شکرگزاری شرکت کنید. برای رویدادهای رایگان ثبت‌نام کنید و برای رویدادهای پولی بلیت خریداری نمایید."}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Link href="/profile/events" className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-xs font-bold text-white hover:bg-primary/90">
              <Ticket className="size-4" /> رویدادهای من
            </Link>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-black/30 px-3 py-1.5 text-[11px] font-bold text-white backdrop-blur-sm">
              <Ticket className="size-3.5 text-primary" />
              {events.length.toLocaleString("fa-IR")} رویداد فعال
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-black/30 px-3 py-1.5 text-[11px] font-bold text-white backdrop-blur-sm">
              <Video className="size-3.5 text-primary" />
              حضوری و آنلاین
            </span>
          </div>
        </div>
      </section>

      {faithCourse && (
        <section className="mb-8 flex flex-col gap-4" aria-labelledby="faith-course-heading">
          <div>
            <h2 id="faith-course-heading" className="text-xl font-bold text-neutral-900">آموزه ویژه شکرگزاری و ایمان</h2>
            <p className="mt-1 text-sm leading-7 text-neutral-600">این دوره از فهرست همایش‌ها جداست و اطلاعات و دسترسی آن از کاتالوگ اصلی دریافت می‌شود.</p>
          </div>
          <div className="max-w-3xl"><CourseCard course={faithCourse} badgeText="آموزه همایش · رایگان" /></div>
        </section>
      )}

      {error ? (
        <div className="flex flex-col items-center gap-4 rounded-[28px] border border-dashed border-red-200 bg-red-50/40 px-6 py-14 text-center">
          <span className="flex size-14 items-center justify-center rounded-2xl bg-white text-red-400 shadow-sm">
            <WifiOff className="size-6" />
          </span>
          <div className="flex max-w-sm flex-col gap-1.5">
            <h2 className="text-base font-extrabold text-neutral-900">
              بارگذاری رویدادها ممکن نشد
            </h2>
            <p className="text-sm leading-6 text-neutral-500">
              لطفاً چند لحظه بعد دوباره تلاش کنید.
            </p>
          </div>
          <Link
            href={routes.events}
            className="inline-flex h-10 items-center rounded-full border border-primary/30 px-5 text-xs font-bold text-primary-800 transition hover:bg-primary/5"
          >
            تلاش مجدد
          </Link>
        </div>
      ) : events.length === 0 ? (
        <div className="flex flex-col items-center gap-4 rounded-[28px] border border-dashed border-primary/25 bg-primary/[0.03] px-6 py-16 text-center">
          <span className="flex size-14 items-center justify-center rounded-2xl bg-white text-primary shadow-[0_18px_40px_-28px_rgba(14,180,141,0.8)]">
            <CalendarX2 className="size-6" />
          </span>
          <div className="flex max-w-sm flex-col gap-1.5">
            <h2 className="text-base font-extrabold text-neutral-900">
              در حال حاضر رویداد فعالی وجود ندارد
            </h2>
            <p className="text-sm leading-6 text-neutral-500">
              رویدادهای جدید به‌زودی در همین صفحه اعلام می‌شوند.
            </p>
          </div>
          <Link
            href={routes.home}
            className="inline-flex h-10 items-center rounded-full bg-primary px-5 text-xs font-bold text-white transition hover:bg-primary/90"
          >
            بازگشت به صفحه اصلی
          </Link>
        </div>
      ) : (
        <div id="events-list" className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {events.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      )}
    </main>
  )
}
