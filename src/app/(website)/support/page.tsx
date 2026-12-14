import { Breadcrumb } from "@/components/ui/breadcrumb"
import { BackButton } from "@/components/shared"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import {
  ArrowLeft,
  GraduationCap,
  HeartHandshake,
  MessageCircle,
  Phone,
  ReceiptText,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react"
import contact from "@/constants/contact"
import { routes } from "@/constants/routes"
import DonationForm from "./_components/donation-form"
import DonationCampaigns from "./_components/donation-campaigns"
import { fetchDonationCampaigns } from "@/lib/api/community"
import type { DonationCampaign } from "@/types/community"

export const metadata = {
  title: "حمایت مالی | طریق شکرگزاری",
  description:
    "با حمایت مالی خود، به گسترش آموزش‌های معنوی و مسیر شکرگزاری کمک کنید.",
}

const REASONS = [
  {
    icon: GraduationCap,
    title: "تولید محتوای آموزشی",
    text: "کمک‌های مالی شما صرف تولید محتوای آموزشی و برگزاری جلسات طریق شکرگزاری می‌شود.",
  },
  {
    icon: Users,
    title: "دسترسی برای همه",
    text: "بخشی از حمایت‌ها، دسترسی رایگان یا کم‌هزینه همنوایان نیازمند را ممکن می‌کند.",
  },
  {
    icon: ShieldCheck,
    title: "شفاف و قابل پیگیری",
    text: "سوابق حمایت‌ها در پنل کاربری شما ثبت می‌شود و گزارش مشارکت‌ها شفاف ارائه می‌گردد.",
  },
]

export default async function SupportPage() {
  let campaigns: DonationCampaign[] = []
  try {
    campaigns = await fetchDonationCampaigns()
  } catch {
    // Keep the donation form usable when campaigns cannot be loaded.
  }

  const breadcrumbItems = [
    { label: "خانه", href: routes.home },
    { label: "حمایت مالی", isActive: true },
  ]

  return (
    <main className="container min-h-dvh px-4 pb-16 sm:px-5 lg:px-6">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 pt-6">
        <Breadcrumb items={breadcrumbItems} />
        <BackButton useStoredPath={true} fallbackPath="/" variant="link" />
      </div>

      <section className="relative overflow-hidden rounded-[28px] bg-gradient-to-br from-primary-800 via-primary-700 to-primary px-5 py-10 animate-in fade-in slide-in-from-bottom-4 duration-700 motion-reduce:animate-none sm:px-10 sm:py-14">
        <div
          className="pointer-events-none absolute -left-20 -top-24 size-72 rounded-full bg-white/10 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-24 right-0 size-72 rounded-full bg-secondary/20 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.12)_1px,transparent_0)] [background-size:24px_24px] opacity-40"
          aria-hidden="true"
        />

        <div className="relative flex flex-col items-center gap-6 text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-bold text-white backdrop-blur-sm">
            <HeartHandshake className="size-3.5" />
            حمایت مالی
          </span>

          <div className="flex size-16 items-center justify-center rounded-2xl bg-white/15 backdrop-blur-sm">
            <HeartHandshake className="size-8 text-secondary" />
          </div>

          <div className="flex max-w-2xl flex-col gap-4">
            <h1 className="text-2xl font-extrabold leading-snug text-white sm:text-4xl">
              با حمایت شما، این مسیر روشن‌تر ادامه می‌یابد
            </h1>
            <p className="text-sm leading-8 text-white/85 sm:text-base">
              آموزش‌های «طریق شکرگزاری» با حمایت مالی همراهان ادامه می‌یابد. با
              مشارکت خود، به گسترش این مسیر و رسیدن پیام شکرگزاری به زندگی
              افراد بیشتری کمک می‌کنید. هر مبلغی که با نیت خالصانه پرداخت شود،
              در این مسیر اثرگذار خواهد بود.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2">
            <Button
              asChild
              className="h-11 rounded-xl bg-secondary px-6 text-sm font-bold text-neutral-900 hover:bg-secondary-700"
            >
              <Link href="#donate">
                <Sparkles className="size-4" />
                حمایت می‌کنم
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              className="h-11 rounded-xl border-white/30 bg-white/5 px-6 text-sm font-bold text-white backdrop-blur-sm hover:bg-white/15 hover:text-white"
            >
              <Link href={routes.contactUs}>تماس با ما</Link>
            </Button>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2 text-[11px] font-bold text-white/80">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 backdrop-blur-sm">
              <ShieldCheck className="size-3.5 text-secondary" />
              درگاه پرداخت امن
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 backdrop-blur-sm">
              <ReceiptText className="size-3.5 text-secondary" />
              سوابق در پنل کاربری
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 backdrop-blur-sm">
              <HeartHandshake className="size-3.5 text-secondary" />
              مشارکت شفاف
            </span>
          </div>
        </div>
      </section>

      <section className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
        {REASONS.map(({ icon: Icon, title, text }) => (
          <div
            key={title}
            className="group flex flex-col gap-3 rounded-[24px] border border-neutral-200/70 bg-white p-5 transition duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-[0_24px_60px_-45px_rgba(14,180,141,0.5)]"
          >
            <span className="flex size-11 items-center justify-center rounded-2xl bg-primary/10 text-primary">
              <Icon className="size-5" />
            </span>
            <h2 className="text-sm font-extrabold text-neutral-900">{title}</h2>
            <p className="text-sm leading-7 text-neutral-500">{text}</p>
          </div>
        ))}
      </section>

      <div id="campaigns" className="scroll-mt-28"><DonationCampaigns campaigns={campaigns} /></div>

      <section id="donate" className="mt-12 scroll-mt-28">
        <div className="mb-5 flex flex-col gap-2">
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-xs font-bold text-primary">
            <HeartHandshake className="size-3.5" />
            مشارکت مالی
          </span>
          <h2 className="text-xl font-extrabold tracking-tight text-neutral-900 sm:text-2xl">
            مبلغ حمایت خود را انتخاب کنید
          </h2>
          <p className="max-w-2xl text-sm leading-7 text-neutral-500">
            پرداخت از طریق درگاه امن انجام می‌شود و پس از تکمیل، سابقه حمایت در
            پنل کاربری شما ثبت خواهد شد.
          </p>
        </div>

        <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-[minmax(0,1fr)_320px]">
          <DonationForm campaigns={campaigns} />

          <aside className="flex flex-col gap-4 lg:sticky lg:top-24">
            <div className="relative overflow-hidden rounded-[28px] border border-primary/15 bg-gradient-to-br from-white to-primary/[0.06] p-5">
              <span className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <ShieldCheck className="size-5" />
              </span>
              <h3 className="mt-3 text-sm font-extrabold text-neutral-900">
                پرداخت امن و مطمئن
              </h3>
              <ul className="mt-3 flex flex-col gap-2.5 text-[11px] leading-6 text-neutral-500">
                <li className="flex items-start gap-2">
                  <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
                  اتصال به درگاه بانکی معتبر و رمزنگاری‌شده
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
                  ثبت خودکار سابقه حمایت در پنل کاربری
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
                  امکان انتخاب کمپین مورد نظر شما
                </li>
              </ul>
            </div>

            <div className="rounded-[24px] border border-neutral-200/70 bg-white p-5">
              <h3 className="text-xs font-extrabold text-neutral-900">
                سوالی دارید؟
              </h3>
              <p className="mt-2 text-[11px] leading-6 text-neutral-500">
                تیم پشتیبانی طریق شکرگزاری در کنار شماست.
              </p>
              <Link
                href={routes.contactUs}
                className="mt-3 inline-flex items-center gap-1 text-[11px] font-bold text-primary-800 transition hover:gap-2"
              >
                ارتباط با پشتیبانی
                <ArrowLeft className="size-3.5" />
              </Link>
            </div>
          </aside>
        </div>
      </section>

      <section className="mt-12 flex flex-col items-center gap-4 rounded-[28px] border border-neutral-200/70 bg-gradient-to-br from-white via-white to-primary/5 p-6 text-center sm:p-9">
        <span className="flex size-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
          <MessageCircle className="size-5" />
        </span>
        <div className="flex flex-col gap-1.5">
          <h2 className="text-lg font-extrabold text-neutral-900">
            سوال یا مشکلی در پرداخت دارید؟
          </h2>
          <p className="text-xs leading-6 text-neutral-500 sm:text-sm">
            همکاران ما برای راهنمایی شما آماده‌اند.
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-2">
          <Button asChild className="h-11 rounded-xl px-6 text-sm font-bold">
            <Link href={routes.contactUs}>
              <MessageCircle className="size-4" />
              تماس با ما
            </Link>
          </Button>
          <Button
            asChild
            variant="outline"
            className="h-11 rounded-xl border-neutral-200 px-6 text-sm font-bold"
            dir="ltr"
          >
            <a href={`tel:${contact.supportPhone}`}>
              <Phone className="size-4" />
              {contact.supportPhone}
            </a>
          </Button>
        </div>
      </section>
    </main>
  )
}
