export interface NavbarChild {
  title: string
  href: string
  description?: string
}

export interface NavbarItem {
  id: number
  title: string
  href?: string
  children?: NavbarChild[]
}

export const NAVBAR_ITEMS: NavbarItem[] = [
  {
    id: 1,
    title: "خانه",
    href: "/",
  },
  {
    id: 2,
    title: "دوره‌ها",
    href: "/courses",
    children: [
      {
        title: "همه دوره‌ها",
        href: "/courses",
        description: "مرور کامل دوره‌های آموزشی",
      },
      {
        title: "مسیرهای یادگیری",
        href: "/courses/paths",
        description: "مسیرهای پیشنهادی برای شروع",
      },
      {
        title: "جلسات آنلاین",
        href: "/sessions",
        description: "جلسات صبحگاهی و عصرگاهی",
      },
    ],
  },
  {
    id: 3,
    title: "همراهی",
    children: [
      {
        title: "دیوار شکرگزاری",
        href: "/gratitude-wall",
        description: "پیام و تجربه‌های همراهان",
      },
      {
        title: "دستاوردهای شما",
        href: "/user-reviews",
        description: "روایت‌های واقعی شرکت‌کنندگان",
      },
      {
        title: "همایش‌ها",
        href: "/events",
        description: "رویدادها و بلیت الکترونیکی",
      },
      {
        title: "رادیو شکرگزاری",
        href: "/radio",
        description: "صداهایی برای آرامش و همراهی",
      },
    ],
  },
  {
    id: 4,
    title: "فروشگاه",
    href: "/marketplace",
  },
  {
    id: 5,
    title: "دیوار شکرگزاری",
    href: "/gratitude-wall",
  },
  {
    id: 6,
    title: "حمایت مالی",
    href: "/support",
  },
]

// این موارد از منوی اصلی حذف و در فوتر قرار گرفته‌اند
export const FOOTER_ONLY_ITEMS: NavbarChild[] = [
  { title: "درباره علیرضا عبدی", href: "/about-us" },
  { title: "تماس با ما", href: "/contact-us" },
  { title: "قوانین و مقررات", href: "/terms" },
  { title: "حریم خصوصی", href: "/privacy" },
]
