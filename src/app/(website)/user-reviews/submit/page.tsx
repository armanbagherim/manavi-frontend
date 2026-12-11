import Link from "next/link"
import { Breadcrumb } from "@/components/ui/breadcrumb"
import { Button } from "@/components/ui/button"
import { ArrowRight, Clock3, Lightbulb, PenLine, ShieldCheck } from "lucide-react"
import { routes } from "@/constants/routes"
import UserReviewSubmitForm from "../_components/user-review-submit-form"

export const metadata = {
  title: "ثبت تجربه | نظرات کاربران",
  description: "تجربه خود از مسیر شکرگزاری را با دیگران به اشتراک بگذارید.",
}

const GUIDES = [
  {
    icon: Lightbulb,
    title: "از جزئیات بگویید",
    text: "یک لحظه مشخص، یک تمرین یا یک تغییر کوچک می‌تواند برای دیگران الهام‌بخش باشد.",
  },
  {
    icon: ShieldCheck,
    title: "صادقانه و محترمانه",
    text: "تجربه واقعی خود را بنویسید؛ از بیان اطلاعات شخصی حساس پرهیز کنید.",
  },
  {
    icon: Clock3,
    title: "پس از تایید منتشر می‌شود",
    text: "تیم طریق شکرگزاری تجربه شما را بررسی می‌کند و سپس آن را منتشر می‌کند.",
  },
]

export default function SubmitUserReviewPage() {
  const breadcrumbItems = [
    { label: "خانه", href: routes.home },
    { label: "نظرات کاربران", href: routes.userReviews.list },
    { label: "ثبت تجربه", isActive: true },
  ]

  return (
    <div className="container flex flex-col gap-7 px-4 py-8 pb-16 sm:px-5 lg:px-6">
      <Breadcrumb items={breadcrumbItems} />

      <section className="relative overflow-hidden rounded-[28px] border border-neutral-200/70 bg-gradient-to-br from-white via-white to-primary/5 px-5 py-7 animate-in fade-in slide-in-from-bottom-4 duration-700 motion-reduce:animate-none sm:px-9 sm:py-9">
        <div
          className="pointer-events-none absolute -left-20 -top-24 size-56 rounded-full bg-primary/10 blur-3xl"
          aria-hidden="true"
        />
        <div className="relative flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex max-w-2xl flex-col gap-3">
            <span className="inline-flex w-fit items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-xs font-bold text-primary">
              <PenLine className="size-3.5" />
              ثبت تجربه
            </span>
            <h1 className="text-2xl font-extrabold leading-snug tracking-tight text-neutral-900 sm:text-3xl">
              تجربه خود را با همنوایان به اشتراک بگذارید
            </h1>
            <p className="text-sm leading-7 text-neutral-500">
              تجربه خود را با متن، تصویر، ویدیو یا پیام صوتی ثبت کنید. پیام شما
              پس از تایید در صفحه نظرات کاربران منتشر می‌شود.
            </p>
          </div>
          <Button asChild variant="outline" className="h-10 w-fit shrink-0 rounded-xl border-neutral-200 bg-white/70">
            <Link href="/user-reviews">
              <ArrowRight className="size-4" />
              بازگشت به نظرات
            </Link>
          </Button>
        </div>
      </section>

      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,1fr)_300px]">
        <UserReviewSubmitForm />

        <aside className="flex flex-col gap-3 lg:sticky lg:top-24">
          <div className="rounded-[28px] border border-neutral-200/70 bg-white p-5">
            <h2 className="text-sm font-extrabold text-neutral-900">
              برای یک تجربه اثرگذار
            </h2>
            <ul className="mt-4 flex flex-col gap-4">
              {GUIDES.map(({ icon: Icon, title, text }) => (
                <li key={title} className="flex gap-3">
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Icon className="size-4" />
                  </span>
                  <div className="flex flex-col gap-1">
                    <span className="text-xs font-bold text-neutral-800">{title}</span>
                    <p className="text-[11px] leading-6 text-neutral-500">{text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="relative overflow-hidden rounded-[28px] border border-secondary/20 bg-secondary/[0.06] p-5">
            <p className="text-xs leading-6 text-neutral-600">
              «شکرگزاری، دیدن همان چیزهای همیشگی با چشمی تازه است.»
            </p>
            <span className="mt-2 block text-[11px] font-bold text-secondary-800">
              طریق شکرگزاری
            </span>
          </div>
        </aside>
      </div>
    </div>
  )
}
