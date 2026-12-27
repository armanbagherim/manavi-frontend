import Link from "next/link"
import Image from "next/image"
import React from "react"
import routes from "@/constants/routes"
import contact from "@/constants/contact"
import { BookIcon, EditIcon, LinkIcon, Radio } from "lucide-react"

interface FooterLink {
  label: string
  href: string
}

const quickLinks: FooterLink[] = [
  { label: "پادکست ها", href: routes.podcasts.list },
  { label: "دوره های آموزشی", href: routes.course.list },
  { label: "مسیرهای آموزشی", href: routes.course.paths },
  { label: "فروشگاه کتاب", href: routes.marketplace.list },
  { label: "بلاگ", href: routes.blogs.list },
]

const communityLinks: FooterLink[] = [
  { label: "گفتگوهای روزانه آنلاین", href: routes.sessions },
  { label: "دیوار شکرگزاری", href: routes.gratitudeWall },
  { label: "همایش ها", href: routes.events },
  { label: "دستاوردهای شما", href: routes.userReviews.list },
  { label: "رادیو طریق شکرگزاری", href: routes.radio },
]

const aboutLinks: FooterLink[] = [
  { label: "درباره علیرضا عبدی", href: routes.aboutUs },
  { label: "حمایت مالی", href: routes.support },
  { label: "تماس با ما", href: routes.contactUs },
  { label: "شرایط و ضوابط", href: routes.terms },
  { label: "سیاست حفظ حریم خصوصی", href: routes.privacy },
]

const socialLinks = [
  {
    label: "Instagram",
    href: contact.instagram,
    icon: "/assets/social-icons/instagram.svg",
  },
  {
    label: "Eitaa",
    href: contact.eitaa,
    icon: "/assets/social-icons/eitaa.svg",
  },
  {
    label: "Telegram",
    href: contact.telegram,
    icon: "/assets/social-icons/telegram.svg",
  },
  {
    label: "Soroosh",
    href: contact.soroosh,
    icon: "/assets/social-icons/soroosh.svg",
  },
]

function FooterHeading({
  icon,
  children,
}: {
  icon: React.ReactNode
  children: React.ReactNode
}) {
  return (
    <div className="flex items-center gap-2.5">
      <span className="flex size-8 items-center justify-center rounded-lg bg-primary/15 text-primary ring-1 ring-primary/20">
        {icon}
      </span>
      <h3 className="text-[13px] font-extrabold text-white sm:text-sm">
        {children}
      </h3>
    </div>
  )
}

function FooterLinkList({ items }: { items: FooterLink[] }) {
  return (
    <ul className="space-y-2.5">
      {items.map((item) => (
        <li key={item.label}>
          <Link
            href={item.href}
            className="group inline-flex items-center gap-2 text-[12px] text-white/60 transition-colors hover:text-primary sm:text-[13px]"
          >
            <span className="size-1.5 shrink-0 rounded-full bg-white/25 transition-colors group-hover:bg-primary" />
            <span>{item.label}</span>
          </Link>
        </li>
      ))}
    </ul>
  )
}

export default function Footer() {
  return (
    <footer
      className="relative overflow-hidden rounded-[32px] bg-[#06231F] text-white shadow-[0_30px_90px_-60px_rgba(6,35,31,0.9)]"
      dir="rtl"
    >
      {/* subtle ambient decoration */}
      <div
        className="pointer-events-none absolute -left-28 -top-32 size-80 rounded-full bg-primary/10 blur-[100px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-40 right-0 size-96 rounded-full bg-secondary/10 blur-[110px]"
        aria-hidden="true"
      />

      <div className="relative px-5 pt-12 sm:px-8 sm:pt-14 lg:px-12">
        <div className="grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-12">
          {/* About / brand column */}
          <div className="flex flex-col items-start gap-4 sm:col-span-2 lg:col-span-4">
            <div className="flex items-center gap-3">
              <div className="relative size-12 shrink-0">
                <Image
                  src="/assets/logo-fill.svg"
                  alt="طریق شکرگزاری"
                  fill
                  sizes="48px"
                  className="object-contain"
                />
              </div>
              <div>
                <p className="text-sm font-extrabold text-white">
                  طریق شکرگزاری
                </p>
                <p className="text-[10px] text-white/45">
                  آموزش، همراهی و رشد
                </p>
              </div>
            </div>

            <FooterHeading icon={<EditIcon className="size-4" />}>
              درباره علیرضا عبدی
            </FooterHeading>
            <p className="max-w-md text-[12px] leading-7 text-white/60 sm:text-[13px]">
              علیرضا عبدی، بنیان&#8204;گذار «طریق شکرگزاری»، سال&#8204;ها در جست&#8204;وجوی معنای زندگی، شناخت خویشتن و درک حضور خدا در لحظه&#8204;لحظه هستی بوده است. این جست&#8204;وجو در گذر از چالش&#8204;ها و تاریکی&#8204;ها، او را به کشف نیروی دگرگون&#8204;کننده شکرگزاری رساند؛ مسیری که امروز با آموزش آن، الهام&#8204;بخش آرامش، امید و برکت در زندگی دیگران است.
            </p>
            <Link
              href={routes.aboutUs}
              className="inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/10 px-3.5 py-1.5 text-[11px] font-bold text-primary transition-colors hover:bg-primary hover:text-white"
            >
              مطالعه بیشتر
            </Link>
          </div>

          {/* Quick access */}
          <div className="lg:col-span-2">
            <FooterHeading icon={<BookIcon className="size-4" />}>
              دسترسی سریع
            </FooterHeading>
            <div className="mt-5">
              <FooterLinkList items={quickLinks} />
            </div>
          </div>

          {/* Learning & community */}
          <div className="lg:col-span-2">
            <FooterHeading icon={<Radio className="size-4" />}>
              همراهی و آموزش
            </FooterHeading>
            <div className="mt-5">
              <FooterLinkList items={communityLinks} />
            </div>
          </div>

          {/* More information */}
          <div className="lg:col-span-2">
            <FooterHeading icon={<LinkIcon className="size-4" />}>
              اطلاعات بیشتر
            </FooterHeading>
            <div className="mt-5">
              <FooterLinkList items={aboutLinks} />
            </div>
          </div>

          {/* Contact + trust */}
          <div className="flex flex-col gap-6 sm:col-span-2 lg:col-span-2">
            <div>
              <FooterHeading icon={<LinkIcon className="size-4" />}>
                ارتباط با ما
              </FooterHeading>
              <div className="mt-5 flex flex-wrap items-center gap-2.5">
                {socialLinks.map((social) => (
                  <Link
                    key={social.label}
                    target="_blank"
                    href={social.href}
                    aria-label={social.label}
                    className="flex size-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.06] transition-colors hover:border-primary/40 hover:bg-primary/15"
                  >
                    <Image
                      src={social.icon}
                      alt={social.label}
                      width={20}
                      height={20}
                      className="size-5 object-contain"
                    />
                  </Link>
                ))}
              </div>
              <div className="mt-4 flex flex-col gap-1.5 text-[12px] text-white/60">
                <a
                  href={`tel:${contact.supportPhone}`}
                  dir="ltr"
                  className="w-fit transition-colors hover:text-primary"
                >
                  {contact.supportPhone}
                </a>
                <Link
                  href={routes.contactUs}
                  className="w-fit transition-colors hover:text-primary"
                >
                  ارسال پیام به پشتیبانی
                </Link>
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-3">
              <h3 className="mb-2 text-[12px] font-extrabold text-white/80">
                نماد اعتماد
              </h3>
              <div
                dangerouslySetInnerHTML={{
                  __html: `<a referrerpolicy='origin' target='_blank' href='https://trustseal.enamad.ir/?id=740223&Code=gBncMOFBYaTwQ6uaqLhvEvz2yxZvup2g'><img referrerpolicy='origin' src='https://trustseal.enamad.ir/logo.aspx?id=740223&Code=gBncMOFBYaTwQ6uaqLhvEvz2yxZvup2g' alt='enamad' style='cursor:pointer;width:84px;height:auto;display:block' code='gBncMOFBYaTwQ6uaqLhvEvz2yxZvup2g'></a>`,
                }}
              />
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 py-6 text-[11px] text-white/40">
          <span>تمامی حقوق برای طریق شکرگزاری محفوظ است.</span>
          <span className="inline-flex items-center gap-1.5">
            ساخته شده با
            <span className="text-primary">شکرگزاری</span>
          </span>
        </div>
      </div>
    </footer>
  )
}
