import { getHomeSlider, getLandingPageData } from "./actions"
import { getAboutUsData } from "./about-us/actions"
import { fetchGratitudePosts } from "@/lib/api/community"
import { getMarketplaceProductsList } from "./marketplace/data/marketplace"
import { FEATURED_BOOK_TITLES, selectFeaturedBooks } from "./_components/landing/marketplace/featured-books"
import LandingStats from "./_components/landing/Stats"
import LandingHero from "./_components/landing/LandingHero"
import LandingIntro from "./_components/landing/intro/LandingIntro"
import LandingSessions from "./_components/landing/sessions/LandingSessions"
import LandingGratitudePreview from "./_components/landing/gratitude/LandingGratitudePreview"
import LandingSpecialCourses from "./_components/landing/special-course/LandingSpecialCourses"
import LandingFeaturedBooks from "./_components/landing/marketplace/LandingFeaturedBooks"
import LandingUserReview from "./_components/landing/user-review/LandingUserReview"
import LandingSeminars from "./_components/landing/seminar/LandingSeminars"
import LandingSupportOptions from "./_components/landing/support/LandingSupportOptions"
import LandingBanners from "./_components/landing/LandingBanners"
import LandingOnlineCourses from "./_components/landing/online-courses/LandingOnlineCourses"
import { getCoursesList } from "./courses/data/courses"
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

  const rawIntro = toPlainText(
    aboutUs?.journey_start_summary || aboutUs?.about
  )
  const introSummary = data.introduction_text || rawIntro || null
  const courseCategory = data.special_courses[0]?.category?.id
  const onlineCourses = courseCategory
    ? await safely(() => getCoursesList({ type: "online", category: String(courseCategory) }))
    : null

  return (
    <main className="homepage">
      <LandingBanners slider={slider} />
      <LandingFeaturedBooks books={featuredBooks ?? []} />
      <LandingHero content={data} />
      <LandingIntro summary={introSummary} video={aboutUs?.about_video} />
      <LandingSupportOptions />
      <LandingOnlineCourses courses={onlineCourses?.results ?? data.special_courses} />
      <LandingSpecialCourses courses={data.special_courses} />
      <LandingSessions discussions={data.discussions} />
      <LandingSeminars seminars={data.seminars} seminar_banners={data.seminar_banners} title="جلسات آفلاین و همایش‌ها" />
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
