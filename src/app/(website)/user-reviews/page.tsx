import Link from "next/link"
import UserReviewsGrid from "./_components/UserReviewsGrid"
import { getUserReviewsPageData } from "./actions"
import { routes } from "@/constants/routes"
import { Breadcrumb } from "@/components/ui/breadcrumb"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import { headers } from "next/headers"
import { getSelectorsByUserAgent } from "react-device-detect"
import { BookOpenText, PenLine, Quote, Sparkles } from "lucide-react"

export const metadata = {
  title: "تجربیات همراهان و هم‌مسیران | طریق شکرگزاری",
  description: "تجربه‌ها و روایت‌های همراهان و هم‌مسیران از مسیر شکرگزاری.",
}

export default async function UserReviewsPage() {
  const data = await getUserReviewsPageData()
  const userAgent = (await headers()).get("user-agent") || ""
  const { isMobile, isTablet, isDesktop } = getSelectorsByUserAgent(userAgent)

  const heroSrc = (() => {
    if ((isDesktop || isTablet) && data.hero_image) return data.hero_image
    if (isMobile && data.hero_image_mobile) return data.hero_image_mobile
  })()

  const breadcrumbItems = [
    { label: "خانه", href: routes.home },
    { label: "نظرات کاربران", href: routes.userReviews.list, isActive: true },
  ]

  const reviewsCount = data.reviews?.length ?? 0

  return (
    <div className="container flex flex-col gap-8 px-4 py-8 pb-16 sm:px-5 lg:px-6">
      <Breadcrumb items={breadcrumbItems} />

      {heroSrc && (
        <div className="overflow-hidden rounded-[28px] border border-neutral-200/70 bg-neutral-100 shadow-[0_30px_80px_-50px_rgba(15,23,42,0.45)]">
          <Image
            src={heroSrc}
            alt="تجربیات همراهان و هم‌مسیران طریق شکرگزاری"
            width={1600}
            height={700}
            priority
            className="h-auto w-full object-cover"
          />
        </div>
      )}

      <section
        className={
          heroSrc
            ? "flex flex-col gap-5 animate-in fade-in slide-in-from-bottom-4 duration-700 motion-reduce:animate-none"
            : "relative overflow-hidden rounded-[28px] border border-neutral-200/70 bg-gradient-to-br from-white via-white to-primary/5 px-5 py-8 animate-in fade-in slide-in-from-bottom-4 duration-700 motion-reduce:animate-none sm:px-10 sm:py-12"
        }
      >
        {!heroSrc && (
          <>
            <div
              className="pointer-events-none absolute -left-20 -top-24 size-64 rounded-full bg-primary/10 blur-3xl"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -bottom-24 right-0 size-56 rounded-full bg-secondary/10 blur-3xl"
              aria-hidden="true"
            />
          </>
        )}

        <div className="relative flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex max-w-2xl flex-col gap-3">
            <span className="inline-flex w-fit items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-xs font-bold text-primary">
              <Quote className="size-3.5" />
              نظرات کاربران
            </span>
            <h1 className="text-2xl font-extrabold leading-snug tracking-tight text-neutral-900 sm:text-4xl">
              تجربیات همراهان و هم‌مسیران
            </h1>
            <p className="text-sm leading-7 text-neutral-500 sm:text-base">
              روایت‌های واقعی همراهان طریق شکرگزاری؛ از تغییرهای کوچک روزانه تا
              دگرگونی‌های بزرگ در مسیر زندگی.
            </p>
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-neutral-200 bg-white px-3 py-1.5 text-[11px] font-bold text-neutral-600">
                <BookOpenText className="size-3.5 text-primary" />
                {reviewsCount.toLocaleString("fa-IR")} تجربه منتشرشده
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-neutral-200 bg-white px-3 py-1.5 text-[11px] font-bold text-neutral-600">
                <Sparkles className="size-3.5 text-primary" />
                انتشار پس از تایید
              </span>
            </div>
          </div>

          <Button
            asChild
            className="h-11 w-fit shrink-0 rounded-xl bg-primary px-5 text-sm font-bold text-white hover:bg-primary/90"
          >
            <Link href="/user-reviews/submit">
              <PenLine className="size-4" />
              ثبت تجربه من
            </Link>
          </Button>
        </div>
      </section>

      <div>
        {data.reviews?.length ? (
          <UserReviewsGrid reviews={data.reviews} />
        ) : (
          <div className="flex flex-col items-center gap-4 rounded-[28px] border border-dashed border-primary/25 bg-primary/[0.03] px-6 py-14 text-center">
            <span className="flex size-14 items-center justify-center rounded-2xl bg-white text-primary shadow-[0_18px_40px_-28px_rgba(14,180,141,0.8)]">
              <Quote className="size-6" />
            </span>
            <div className="flex max-w-sm flex-col gap-1.5">
              <h2 className="text-base font-extrabold text-neutral-900">
                هنوز تجربه‌ای منتشر نشده است
              </h2>
              <p className="text-sm leading-6 text-neutral-500">
                می‌توانید اولین تجربه خود از مسیر شکرگزاری را ثبت کنید و آغازگر
                این صفحه باشید.
              </p>
            </div>
            <Button asChild className="h-10 rounded-full px-5 text-xs font-bold">
              <Link href="/user-reviews/submit">
                <PenLine className="size-4" />
                ثبت اولین تجربه
              </Link>
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}
