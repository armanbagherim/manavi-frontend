import Link from "next/link"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { HeartHandshake, ChevronLeft, Sparkles } from "lucide-react"
import { routes } from "@/constants/routes"

type LandingSupportProps = {
  title?: string
  description?: string
  ctaText?: string
  className?: string
}

export default function LandingSupport({
  title = "حمایت مالی",
  description = "مسیر شکرگزاری با همراهی شما ادامه می‌یابد. با حمایت مالی خود، به گسترش آموزش‌های معنوی و رسیدن این پیام به افراد بیشتری کمک کنید.",
  ctaText = "همین حالا حمایت کنید",
  className,
}: LandingSupportProps) {
  return (
    <section
      className={cn("container", className)}
      dir="rtl"
      data-aos="fade-up"
      aria-label="حمایت مالی از طریق شکرگزاری"
    >
      <div className="relative overflow-hidden rounded-[32px] bg-gradient-to-br from-primary-900 via-primary-800 to-primary px-6 py-12 shadow-[0_40px_110px_-55px_rgba(14,180,141,0.85)] sm:px-10 sm:py-16">
        <div
          className="pointer-events-none absolute -left-20 -top-20 size-64 rounded-full bg-white/10 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-24 -right-16 size-72 rounded-full bg-secondary/20 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute left-1/2 top-1/2 size-[26rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10"
          aria-hidden="true"
        />

        <div className="relative mx-auto flex max-w-3xl flex-col items-center gap-6 text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-bold text-white backdrop-blur-sm">
            <HeartHandshake className="size-3.5" aria-hidden="true" />
            همراهی با طریق شکرگزاری
          </span>

          <div className="flex flex-col gap-3">
            <h2 className="text-2xl font-extrabold leading-tight tracking-tight text-white sm:text-3xl">
              {title}
            </h2>
            <p className="text-sm leading-7 text-white/80 sm:text-base">
              {description}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <Button
              asChild
              className="h-11 rounded-full bg-secondary px-6 text-sm font-bold text-neutral-900 shadow-[0_18px_40px_-20px_rgba(217,167,28,0.9)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-secondary-700 focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:ring-offset-2 focus-visible:ring-offset-primary-900 motion-reduce:hover:translate-y-0"
            >
              <Link href={routes.support}>
                {ctaText}
                <ChevronLeft className="size-4" aria-hidden="true" />
              </Link>
            </Button>

            <Button
              asChild
              variant="outline"
              className="h-11 rounded-full border-white/30 bg-white/5 px-6 text-sm font-bold text-white backdrop-blur-sm transition-all duration-300 hover:bg-white/15 hover:text-white"
            >
              <Link href={routes.contactUs}>تماس با ما</Link>
            </Button>
          </div>

          <p className="inline-flex items-center gap-1.5 text-[11px] text-white/60">
            <Sparkles className="size-3 text-secondary/80" aria-hidden="true" />
            هر حمایت، چراغی برای ادامه این مسیر است.
          </p>
        </div>
      </div>
    </section>
  )
}
