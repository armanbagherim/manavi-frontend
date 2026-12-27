import { getHomeSlider, getLandingPageData, getHomepageSections } from "./actions"
import { getAboutUsData } from "./about-us/actions"
import { fetchGratitudePosts } from "@/lib/api/community"
import { getMarketplaceProductsList } from "./marketplace/data/marketplace"
import { FEATURED_BOOK_TITLES, selectFeaturedBooks } from "./_components/landing/marketplace/featured-books"
import LandingStats from "./_components/landing/Stats"
import LandingIntro from "./_components/landing/intro/LandingIntro"
import LandingSessions from "./_components/landing/sessions/LandingSessions"
import LandingGratitudePreview from "./_components/landing/gratitude/LandingGratitudePreview"
import LandingSpecialCourses from "./_components/landing/special-course/LandingSpecialCourses"
import LandingFeaturedBooks from "./_components/landing/marketplace/LandingFeaturedBooks"
import LandingUserReview from "./_components/landing/user-review/LandingUserReview"
import LandingSupportOptions from "./_components/landing/support/LandingSupportOptions"
import LandingPrayerExcerpt from "./_components/landing/support/LandingPrayerExcerpt"
import LandingBanners from "./_components/landing/LandingBanners"
import LandingOnlineCourses from "./_components/landing/online-courses/LandingOnlineCourses"
import { fetchCuratedCourses, DAILY_CONVERSATION_COURSE_IDS, PRACTICAL_COURSE_IDS, FOUNDATIONAL_COURSE_IDS } from "@/lib/landing-course-sections"
import "./homepage.css"

export const metadata = {
  title: "آموزش معنوی و طریق شکرگزاری | علیرضا عبدی",
  description:
    "دوره‌های آموزشی، جلسات آنلاین، پادکست و کتاب‌های طریق شکرگزاری با تدریس علیرضا عبدی. دستاوردها، نظرات شرکت‌کنندگان و امکان حمایت مالی.",
}

async function safely<T>(request: () => Promise<T>): Promise<T | null> {
  try {
    return await request()
  } catch {
    return null
  }
}

function toPlainText(value?: string | null) {
  return (value ?? "")
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/\s+/g, " ")
    .trim()
}

async function getFeaturedBooks() {
  const pages = await Promise.all(FEATURED_BOOK_TITLES.map((search) => getMarketplaceProductsList({ search, type: "physical", page: 1 })))
  return selectFeaturedBooks(pages.flatMap((page) => page.results))
}

export default async function Landing() {
  const [data, aboutUs, gratitudePosts, featuredBooks, slider] =
    await Promise.all([
      getLandingPageData(),
      safely(() => getAboutUsData()),
      safely(() => fetchGratitudePosts()),
      safely(() => getFeaturedBooks()),
      safely(() => getHomeSlider()),
    ])

  const rawIntro = toPlainText(aboutUs?.journey_start_summary || aboutUs?.about)
  const introSummary = data.introduction_text || rawIntro || null
  const homepageSections = await safely(() => getHomepageSections())
  const section = (key: "daily_conversations" | "practical_courses" | "foundational_offline") =>
    homepageSections?.sections.find((item) => item.key === key)
  const dailySection = section("daily_conversations")
  const practicalSection = section("practical_courses")
  const foundationalSection = section("foundational_offline")
  // If the operational endpoint is reachable, its empty sections are authoritative.
  const [dailyConversations, practicalCourses, foundationalCourses] = await Promise.all([
    homepageSections
      ? dailySection?.courses ?? []
      : fetchCuratedCourses(DAILY_CONVERSATION_COURSE_IDS, ["گفتگو"], data.discussions),
    homepageSections
      ? practicalSection?.courses ?? []
      : fetchCuratedCourses(PRACTICAL_COURSE_IDS, ["شکرگزاری", "هدف گذاری"], data.special_courses),
    homepageSections
      ? foundationalSection?.courses ?? []
      : fetchCuratedCourses(FOUNDATIONAL_COURSE_IDS, ["صفات الهی", "اختیار و اجبار"]),
  ])

  return (
    <main className="homepage">
      <LandingBanners slider={slider} />
      <LandingSessions discussions={dailyConversations} title={dailySection?.title} />
      <LandingSpecialCourses
        courses={practicalCourses}
        title={practicalSection?.title ?? "دوره‌های آموزشی کاربردی"}
        description="دوره‌های کاربردی برای تمرین شکرگزاری و هدف‌گذاری."
        ctaText="همه دوره‌ها"
        ctaHref="/courses"
      />
      <LandingOnlineCourses
        courses={foundationalCourses}
        title={foundationalSection?.title}
      />
      <LandingFeaturedBooks books={featuredBooks ?? []} />
      <LandingPrayerExcerpt content={data} />
      <LandingIntro summary={introSummary} video={aboutUs?.about_video} />
      <LandingSupportOptions content={data} />
      <LandingGratitudePreview posts={gratitudePosts ?? []} />
      <LandingUserReview
        reviews={data.reviews}
        title="دستاوردها و تجربه‌های شرکت‌کنندگان"
        limit={9}
      />
      <LandingStats stats={data.statistics} />
    </main>
  )
}
