import CourseCard from "../../../courses/_components/course-card"
import type { Course } from "@/types/course"
import { SectionHeader } from "../intro/SectionHeader"

export default function LandingOnlineCourses({ courses, title }: { courses: Course[]; title?: string }) {
  if (!courses.length) return null
  return (
    <section className="container" dir="rtl">
      <SectionHeader
        title={title ?? "دوره‌های پایه شناختی (آفلاین)"}
        description="آشنایی با مفاهیم پایه؛ برای یادگیری با آرامش و در زمان دلخواه."
        href="/courses"
        ctaLabel="همه دوره‌ها"
      />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {courses.map((course) => <CourseCard key={course.id} course={course} badgeText={(course.is_free || course.final_price === 0) ? "آفلاین · رایگان" : "آفلاین"} />)}
      </div>
    </section>
  )
}
