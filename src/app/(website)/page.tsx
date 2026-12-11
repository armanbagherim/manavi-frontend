import { getLandingPageData } from "./actions"
import { getAboutUsData } from "./about-us/actions"
import { fetchGratitudePosts, fetchSessions } from "@/lib/api/community"
import { getMarketplaceProductsList } from "./marketplace/data/marketplace"
import type { MarketplaceProduct } from "@/types/marketplace"
import LandingStats from "./_components/landing/Stats"
import LandingHero from "./_components/landing/LandingHero"
import LandingIntro from "./_components/landing/intro/LandingIntro"
import LandingSessions from "./_components/landing/sessions/LandingSessions"
import LandingGratitudePreview from "./_components/landing/gratitude/LandingGratitudePreview"
import LandingDonationCampaigns from "./_components/landing/support/LandingDonationCampaigns"
import LandingSpecialCourses from "./_components/landing/special-course/LandingSpecialCourses"
import LandingMarketPlace from "./_components/landing/marketplace/LandingMarketPlace"
import LandingUserReview from "./_components/landing/user-review/LandingUserReview"
import LandingSeminars from "./_components/landing/seminar/LandingSeminars"
import LandingSupport from "./_components/landing/support/LandingSupport"
import LandingOnlineCourses from "./_components/landing/online-courses/LandingOnlineCourses"
import { getCoursesList } from "./courses/data/courses"
import "./homepage.css"

export const metadata = {
  title: "آموزش معنوی و طریق شکرگزاری | علیرضا عبدی",
  description:
    "دوره‌های آموزشی، جلسات آنلاین، پادکست و کتاب‌های طریق شکرگزاری با تدریس علیرضا عبدی. دستاوردها، نظرات شرکت‌کنندگان و امکان حمایت مالی.",
}

interface DonationCampaignPreview {
  id: number
  name: string
  description?: string
  target_amount?: string | number
  raised_amount?: string | number
  progress_percent?: string | number
  image?: string | null
  is_active?: boolean
}

async function fetchOptional<T>(path: string): Promise<T | null> {
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_V1}${path}`,
      { cache: "no-store" }
    )
    return response.ok ? ((await response.json()) as T) : null
  } catch {
    return null
  }
}

async function safely<T>(request: () => Promise<T>): Promise<T | null> {
  try {
    return await request()
  } catch {
    return null
  }
}

function unwrapList<T>(value: T[] | { results?: T[] } | null): T[] {
  if (!value) return []
  if (Array.isArray(value)) return value
  return value.results ?? []
}

function toPlainText(value?: string | null) {
  return (value ?? "")
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/\s+/g, " ")
    .trim()
}

async function getLatestProducts(): Promise<MarketplaceProduct[]> {
  const first = await getMarketplaceProductsList({ ordering: "-created_at", page: 1 })
  const products = [...first.results]
  if (products.length < 15 && first.next) {
    const second = await safely(() => getMarketplaceProductsList({ ordering: "-created_at", page: 2 }))
    if (second) products.push(...second.results)
  }
  return products.slice(0, 15)
}

export default async function Landing() {
  const [data, aboutUs, sessions, gratitudePosts, campaignsData, latestProducts, onlineCourses] =
    await Promise.all([
      getLandingPageData(),
      safely(() => getAboutUsData()),
      safely(() => fetchSessions()),
      safely(() => fetchGratitudePosts()),
      fetchOptional<
        DonationCampaignPreview[] | { results?: DonationCampaignPreview[] }
      >("/community/donation-campaigns/"),
      safely(() => getLatestProducts()),
      safely(() => getCoursesList({ type: "online" })),
    ])

  const campaigns = unwrapList(campaignsData)
  const rawIntro = toPlainText(
    aboutUs?.journey_start_summary || aboutUs?.about
  )
  const introSummary = rawIntro ? rawIntro.slice(0, 420) : null

  return (
    <main className="homepage">
      <LandingHero content={data} />
      <LandingIntro summary={introSummary} image={aboutUs?.hero_image || data.hero_image} />
      <LandingSpecialCourses courses={data.special_courses} />
      <LandingMarketPlace
        className="homepage-books"
        products={(latestProducts ?? []).filter((product) => product.type === "physical")}
        title="کتاب‌ها و تألیفات"
        ctaText="همه کتاب‌ها و محصولات"
      />
      <LandingOnlineCourses courses={onlineCourses?.results ?? []} />
      <LandingSessions sessions={sessions ?? []} />
      <LandingSeminars seminars={data.seminars} seminar_banners={data.seminar_banners} title="جلسات آفلاین و همایش‌ها" />
      <LandingGratitudePreview posts={gratitudePosts ?? []} />
      <LandingDonationCampaigns campaigns={campaigns} />
      <LandingSupport />
      <LandingUserReview
        reviews={data.reviews}
        title="دستاوردها و تجربه‌های شرکت‌کنندگان"
        limit={9}
      />
      <LandingStats stats={data.statistics} />
    </main>
  )
}
