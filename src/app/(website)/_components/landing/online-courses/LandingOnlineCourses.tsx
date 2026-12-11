import CourseCard from "../../../courses/_components/course-card"
import type { Course } from "@/types/course"
import { SectionHeader } from "../intro/SectionHeader"

export default function LandingOnlineCourses({ courses }: { courses: Course[] }) {
  if (!courses.length) return null
  return (
    <section className="container" dir="rtl">
      <SectionHeader title="دوره‌های آنلاین" href="/courses?type=online" ctaLabel="همه دوره‌ها" />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {courses.slice(0, 3).map((course) => <CourseCard key={course.id} course={course} />)}
      </div>
    </section>
  )
}
