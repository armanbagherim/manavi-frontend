import { Breadcrumb } from "@/components/ui/breadcrumb"
import { BackButton } from "@/components/shared"
import { toPersianDigits } from "@/components/ui/input"
import CourseDetailsSection from "./_components/course-details-section"
import CourseContent from "./_components/course-content"
import CourseFAQ from "./_components/course-faq"
import { CourseDescriptionContent } from "./_components/course-description-content"
import { getCourseDetailById } from "@/app/(website)/courses/data/courses"
import { notFound } from "next/navigation"
import CommentSection from "@/components/comment/CommentSection"
import { DetailPageNavigator } from "@/components/shared"
import CoursePrologue from "./_components/course-prologue"
import CoursePresenting from "./_components/course-presenting"
import Link from "next/link"
import { ArrowLeft, Route, BookOpen, Check, Sparkles } from "lucide-react"

// Generate metadata for SEO
export async function generateMetadata({
  params,
}: {
  params: Promise<{ params: string[] }>
}) {
  const { params: routeParams } = await params
  const courseId = routeParams[0] // First param is always the ID

  try {
    const courseData = await getCourseDetailById(courseId)

    return {
      title: courseData.title,
      description: courseData.description
        .replace(/<[^>]*>/g, "")
        .substring(0, 160), // Strip HTML tags and limit length
      openGraph: {
        title: courseData.title,
        description: courseData.description
          .replace(/<[^>]*>/g, "")
          .substring(0, 160),
      },
    }
  } catch {
    return {
      title: "دوره",
      description: "جزئیات دوره",
    }
  }
}

export default async function CoursePage({
  params,
  searchParams,
}: {
  params: Promise<{ params: string[] }>
  searchParams: Promise<{ scrollToChapter?: string }>
}) {
  const { params: routeParams } = await params
  const { scrollToChapter } = await searchParams
  const courseId = routeParams[0] // First param is always the ID

  let courseData
  try {
    // Use force-cache to prevent server refetching that causes flickering
    courseData = await getCourseDetailById(courseId)
  } catch (error) {
    console.error("Failed to fetch course detail:", error)

    // Handle specific error types
    if (error instanceof Error) {
      if (error.message === "COURSE_NOT_FOUND") {
        notFound()
      }
      if (error.message === "SERVER_ERROR") {
        throw new Error("خطا در ارتباط با سرور. لطفاً دوباره تلاش کنید.")
      }
      if (error.message === "INVALID_RESPONSE") {
        throw new Error("خطا در پردازش پاسخ سرور.")
      }
    }

    // For any other errors, throw a generic error
    throw new Error("خطا در بارگذاری اطلاعات دوره.")
  }

  // Note: slug is optional and used for SEO purposes
  // The course data is fetched using the ID, so slug validation is not needed here

const PERSIAN_DIGITS = "۰۱۲۳۴۵۶۷۸۹"
const toFaDigits = (value: number): string =>
  String(value).replace(/\d/g, (digit) => PERSIAN_DIGITS[Number(digit)])

  const breadcrumbItems = [
    { label: "خانه", href: "/" },
    { label: "دوره ها", href: "/courses" },
    { label: courseData.title, isActive: true },
  ]

  const navigationItems = [
    { id: "presenting", label: "ورود به جلسه آنلاین", sectionId: "course-presenting", visible: !!courseData.has_presenting || !!courseData.presenting_url || !!courseData.presenting_text },
    {
      id: "prologue", label: "پیش درآمد", sectionId: "course-prologue", visible: !!courseData.prologue_file || !!courseData.prologue_text
    },
    { id: "chapters", label: "جلسات درباره چه موضوعاتی", sectionId: "course-chapters" },
    { id: "description", label: "این آموزه ها چه کمکی به زندگی ما می کند؟", sectionId: "course-description", visible: courseData.description_visible },
    { id: "faq", label: "بانک سوالات", sectionId: "course-faq", visible: !!courseData.faqs?.length },
    { id: "comments", label: "نظرات", sectionId: "course-comments" },
  ]

  return (
    <main className="container min-h-dvh pt-6 pb-16">
      {/* Breadcrumbs and Back Button Section */}
      <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
        <Breadcrumb items={breadcrumbItems} />

        <BackButton
          useStoredPath={true}
          fallbackPath="/courses"
          variant="link"
        />
      </div>

      {/* Hero Section */}
      <section className="relative mb-12 overflow-hidden rounded-[28px] border border-primary/15 bg-gradient-to-br from-white via-white to-primary/5 p-6 shadow-[0_24px_70px_-40px_rgba(14,180,141,0.45)] lg:p-9">
        <div className="absolute -top-24 -left-20 size-64 rounded-full bg-primary/10 blur-3xl" />
        <div className="relative flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
          <div className="min-w-0 flex-1">
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-xs font-bold text-primary">
              <Route className="size-4" />
              دورهٔ آموزشی
            </span>
            <h1 className="mt-4 text-2xl font-extrabold leading-9 tracking-tight text-neutral-900 sm:text-3xl sm:leading-[42px]">
              {courseData.title}
            </h1>
            {courseData.sub_title && (
              <p className="mt-3 max-w-2xl text-sm leading-7 text-neutral-500 sm:text-base sm:leading-8">
                {courseData.sub_title}
              </p>
            )}
            <div className="mt-6 flex flex-wrap items-center gap-2 text-xs font-bold text-neutral-500">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-neutral-200 bg-white px-3 py-1.5">
                <BookOpen className="size-3.5 text-primary" />
                {toFaDigits(courseData.total_chapters_count)} فصل
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-neutral-200 bg-white px-3 py-1.5">
                {toFaDigits(courseData.total_episodes_count)} جلسه
              </span>
              {courseData.total_time < 60 ? (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-neutral-200 bg-white px-3 py-1.5">
                  {toFaDigits(courseData.total_time)} دقیقه محتوا
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-neutral-200 bg-white px-3 py-1.5">
                  {toFaDigits(Math.floor(courseData.total_time / 60))} ساعت محتوا
                </span>
              )}
              {courseData.progress > 0 && (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-primary px-3 py-1.5 text-white">
                  <Check className="size-3" />
                  پیشرفت {toFaDigits(courseData.progress)}٪
                </span>
              )}
            </div>
          </div>
        </div>
      </section>

      <CoursePresenting
        id={navigationItems[0].sectionId}
        presenting_text={courseData.presenting_text}
        presenting_url={courseData.presenting_url}
        has_presenting={courseData.has_presenting}
        schedule_text={courseData.schedule_text}
      />

      {/* Course Content */}
      <section className="flex flex-col gap-8">
        {/* Course Introduction/Preview Section */}
        <div className="relative">
          <div className="absolute -top-6 -right-6 size-48 rounded-full bg-primary/10 blur-3xl" />
          <CourseDetailsSection courseData={courseData} />
        </div>

        {/* Navigation */}
        <DetailPageNavigator navigationItems={navigationItems} />

        {/* Prologue Section */}
        <CoursePrologue
          id={navigationItems[1].sectionId}
          prologue_text={courseData.prologue_text}
          prologue_file={courseData.prologue_file}
          prologue_file_name={courseData.prologue_file_name}
        />

        {/* Related Learning Paths */}
        {!!courseData.learning_paths?.length && (
          <section className="relative overflow-hidden rounded-3xl border border-neutral-200/70 bg-white p-6 shadow-[0_20px_60px_-40px_rgba(14,180,141,0.35)] lg:p-8" style={{ scrollMarginTop: '112px' }}>
            <div className="mb-5">
              <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-xs font-bold text-primary">
                <Route className="size-4" />
                مسیر یادگیری
              </span>
              <h3 className="mt-3 text-xl font-extrabold text-neutral-900 sm:text-2xl">
                مسیرهای یادگیری مرتبط
              </h3>
              <p className="mt-2 text-sm leading-7 text-neutral-500">
                این دوره بخشی از مسیرهای زیر است؛ آن‌ها را قدم‌به‌قدم ادامه دهید.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              {courseData.learning_paths.map((path) => (
                <Link
                  key={path.id}
                  href={`/courses/paths/${path.slug}`}
                  className="group inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/5 px-4 py-2.5 text-sm font-bold text-primary transition hover:bg-primary hover:text-white hover:shadow-[0_12px_25px_-12px_rgba(14,180,141,0.8)]"
                >
                  <Sparkles className="size-4" />
                  {path.name}
                  <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-0.5" />
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Course Chapters */}
        <section
          id={navigationItems[2].sectionId}
          className="relative scroll-mt-28 overflow-hidden rounded-3xl border border-neutral-200/70 bg-white shadow-[0_24px_70px_-40px_rgba(15,23,42,0.35)]"
        >
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-l from-transparent via-primary/50 to-transparent" />
          <div className="border-b border-neutral-100 bg-gradient-to-l from-white via-white to-primary/5 px-6 py-6 lg:px-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-xs font-bold text-primary">
                  <BookOpen className="size-4" />
                  سرفصل‌ها
                </span>
                <h3 className="mt-3 text-2xl font-extrabold text-neutral-900 sm:text-3xl">
                  جلسات درباره چه موضوعاتی
                </h3>
                <p className="mt-2 text-sm leading-7 text-neutral-500">
                  هر فصل یک قدم است؛ به ترتیب جلو بروید و جلسات را کامل کنید.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-neutral-500">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1.5 text-primary">
                  {toPersianDigits(courseData.total_chapters_count.toString())} فصل
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-neutral-100 px-3 py-1.5">
                  {toPersianDigits(courseData.total_episodes_count.toString())} جلسه
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-neutral-100 px-3 py-1.5">
                  {courseData.total_time < 60
                    ? `${toPersianDigits(courseData.total_time.toString())} دقیقه محتوا`
                    : `${toPersianDigits(Math.floor(courseData.total_time / 60).toString())} ساعت محتوا`}
                </span>
              </div>
            </div>
          </div>
          <div className="relative p-4 sm:p-6 lg:p-8">
            <div className="absolute bottom-6 right-6 top-6 w-px bg-gradient-to-b from-primary via-primary/40 to-primary/5 sm:right-8" />
            <CourseContent
              chapters={courseData.chapters}
              has_access={courseData.has_access}
              latestWatchedChapter={courseData.latest_watched_chapter}
              scrollToChapter={scrollToChapter === "true"}
            />
          </div>
        </section>

        {/* Course Description and Rich Content */}
        <CourseDescriptionContent id={navigationItems[3].sectionId} course={courseData} />

        {/* FAQ Section */}
        <CourseFAQ id={navigationItems[4].sectionId} faqs={courseData.faqs} />

        {/* Comments Section */}
        <CommentSection id={navigationItems[5].sectionId} objectId={courseId} contentType="course" subject={courseData.title} />
      </section>
    </main>
  )
}
