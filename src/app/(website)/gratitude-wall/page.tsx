import { Breadcrumb } from "@/components/ui/breadcrumb"
import { BackButton } from "@/components/shared"
import { auth } from "@/auth"
import { fetchGratitudePostsPage } from "@/lib/api/community"
import { routes } from "@/constants/routes"
import GratitudeWallClient from "./_components/gratitude-wall-client"
import type { PaginatedResponse, GratitudePost } from "@/types/community"
import { MessageSquareHeart, ShieldCheck, Sparkles } from "lucide-react"

export const metadata = {
  title: "دیوار شکرگزاری",
  description:
    "تجربه‌ها و پیام‌های شکرگزاری همراهان طریق شکرگزاری را بخوانید و تجربه خود را به اشتراک بگذارید.",
}

const EMPTY_PAGE: PaginatedResponse<GratitudePost> = {
  count: 0,
  next: null,
  previous: null,
  results: [],
}

export default async function GratitudeWallPage() {
  const session = await auth()
  const accessToken = session?.accessToken as string | undefined

  let initialPage: PaginatedResponse<GratitudePost> = EMPTY_PAGE
  let initialError = false
  try {
    initialPage = await fetchGratitudePostsPage(
      { limit: 12, offset: 0 },
      accessToken
    )
  } catch {
    initialError = true
  }

  const breadcrumbItems = [
    { label: "خانه", href: routes.home },
    { label: "دیوار شکرگزاری", isActive: true },
  ]

  return (
    <main className="container min-h-dvh px-4 pb-16 sm:px-5 lg:px-6">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 pt-6">
        <Breadcrumb items={breadcrumbItems} />
        <BackButton useStoredPath={true} fallbackPath="/" variant="link" />
      </div>

      <section className="relative mb-8 overflow-hidden rounded-[28px] border border-neutral-200/70 bg-gradient-to-br from-white via-white to-primary/5 px-5 py-8 animate-in fade-in slide-in-from-bottom-4 duration-700 motion-reduce:animate-none sm:px-10 sm:py-12">
        <div
          className="pointer-events-none absolute -left-20 -top-24 size-64 rounded-full bg-primary/10 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-24 right-0 size-56 rounded-full bg-secondary/10 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative flex flex-col gap-5">
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-xs font-bold text-primary">
            <Sparkles className="size-3.5" />
            دیوار شکرگزاری
          </span>

          <div className="flex flex-col gap-3">
            <h1 className="max-w-2xl text-2xl font-extrabold leading-snug tracking-tight text-neutral-900 sm:text-4xl">
              هر شکرگزاری، پژواکی در دل همراهان است
            </h1>
            <p className="max-w-2xl text-sm leading-7 text-neutral-500 sm:text-base">
              تجربه‌ها و پیام‌های شکرگزاری همراهان طریق شکرگزاری را بخوانید و
              تجربه خود را با متن یا پیام صوتی به اشتراک بگذارید.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white/80 px-3 py-1.5 text-[11px] font-bold text-neutral-600 backdrop-blur">
              <MessageSquareHeart className="size-3.5 text-primary" />
              {initialPage.count.toLocaleString("fa-IR")} پیام منتشرشده
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white/80 px-3 py-1.5 text-[11px] font-bold text-neutral-600 backdrop-blur">
              <ShieldCheck className="size-3.5 text-primary" />
              انتشار پس از تایید
            </span>
          </div>
        </div>
      </section>

      <GratitudeWallClient initialPage={initialPage} initialError={initialError} />
    </main>
  )
}
