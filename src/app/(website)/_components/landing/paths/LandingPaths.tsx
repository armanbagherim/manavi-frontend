import Link from "next/link"
import { cn, formatNumber } from "@/lib/utils"
import routes from "@/constants/routes"
import type { LearningPath } from "@/types/course"
import { BookOpen, ChevronLeft, Route } from "lucide-react"
import { SectionEmptyState, SectionHeader } from "../intro/SectionHeader"

interface LandingPathsProps {
  paths: LearningPath[]
  className?: string
}

function stripHtml(value?: string) {
  return (value ?? "").replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim()
}

export default function LandingPaths({ paths, className }: LandingPathsProps) {
  const items = Array.isArray(paths) ? paths.slice(0, 6) : []

  return (
    <section
      className={cn("container flex flex-col gap-7", className)}
      dir="rtl"
      data-aos="fade-up"
      aria-label="مسیرهای آموزشی"
    >
      <SectionHeader
        icon={Route}
        eyebrow="مسیرهای یادگیری"
        title="مسیرهای آموزشی"
        description="از مبانی تا پیشرفته، مسیر یادگیری خود را انتخاب کنید."
        href={routes.course.paths}
        ctaLabel="مشاهده همه مسیرها"
      />

      {items.length === 0 ? (
        <SectionEmptyState
          icon={Route}
          title="هنوز مسیری برای نمایش نیست"
          description="مسیرهای آموزشی در حال آماده‌سازی هستند. تا آن زمان می‌توانید فهرست دوره‌ها را ببینید."
          href={routes.course.list}
          ctaLabel="مشاهده دوره‌ها"
        />
      ) : (
        <div className="-mx-1 flex snap-x snap-mandatory gap-4 overflow-x-auto px-1 pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-3">
          {items.map((path) => {
            const description = stripHtml(path.description)
            const courses = Array.isArray(path.courses) ? path.courses : []
            const hiddenCourses = Math.max(0, courses.length - 3)

            return (
              <Link
                key={path.id}
                href={routes.course.pathDetail.replace("{slug}", path.slug)}
                className="group relative flex min-w-[85%] shrink-0 snap-start flex-col gap-4 overflow-hidden rounded-3xl border border-neutral-200/70 bg-white p-5 shadow-[0_20px_60px_-45px_rgba(14,180,141,0.5)] transition duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-[0_30px_70px_-35px_rgba(14,180,141,0.45)] motion-reduce:hover:translate-y-0 sm:min-w-0 sm:shrink sm:p-6"
              >
                <span
                  className="pointer-events-none absolute -left-12 -top-12 size-36 rounded-full bg-primary/5 blur-2xl transition-colors duration-300 group-hover:bg-primary/10"
                  aria-hidden="true"
                />

                <div className="relative flex items-start justify-between gap-3">
                  <span className="flex size-11 items-center justify-center rounded-2xl bg-primary/10 text-primary ring-1 ring-primary/10 transition-colors duration-300 group-hover:bg-primary/15">
                    <Route className="size-5" aria-hidden="true" />
                  </span>

                  {typeof path.course_count === "number" ? (
                    <span className="inline-flex items-center gap-1 rounded-full border border-neutral-200/70 bg-neutral-50 px-2.5 py-1 text-[11px] font-bold text-neutral-600">
                      <BookOpen className="size-3" aria-hidden="true" />
                      {formatNumber(path.course_count)} دوره
                    </span>
                  ) : null}
                </div>

                <div className="relative flex flex-1 flex-col gap-2">
                  <h3 className="text-base font-extrabold leading-7 text-neutral-900 transition-colors duration-300 group-hover:text-primary-800">
                    {path.name}
                  </h3>
                  {description ? (
                    <p className="line-clamp-2 text-xs leading-6 text-neutral-500 sm:text-[13px]">
                      {description}
                    </p>
                  ) : null}
                </div>

                {courses.length > 0 ? (
                  <div className="relative flex flex-wrap gap-1.5">
                    {courses.slice(0, 3).map((course) => (
                      <span
                        key={course.id}
                        className="max-w-full truncate rounded-full bg-primary-100/60 px-2.5 py-1 text-[11px] font-medium text-primary-800"
                      >
                        {course.title}
                      </span>
                    ))}
                    {hiddenCourses > 0 ? (
                      <span className="rounded-full bg-neutral-100 px-2.5 py-1 text-[11px] font-bold text-neutral-500">
                        +{formatNumber(hiddenCourses)}
                      </span>
                    ) : null}
                  </div>
                ) : null}

                <span className="relative mt-auto inline-flex items-center gap-1.5 border-t border-neutral-100 pt-3 text-xs font-bold text-primary">
                  مشاهده مسیر
                  <ChevronLeft
                    className="size-3.5 transition-transform duration-300 group-hover:-translate-x-1 motion-reduce:group-hover:translate-x-0"
                    aria-hidden="true"
                  />
                </span>
              </Link>
            )
          })}
        </div>
      )}
    </section>
  )
}
