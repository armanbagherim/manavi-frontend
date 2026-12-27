import Link from "next/link"
import { ArrowLeft, BookOpen } from "lucide-react"
import { Course } from "@/types/course"
import { FavoriteToggle } from "@/components/shared"

interface CourseCardProps {
  course: Course
  badgeText?: string
}

export default function CourseCard({ course, badgeText }: CourseCardProps) {
  const href = `/courses/${course.id}/${course.slug}`
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-neutral-200/70 bg-white p-3 shadow-[0_24px_70px_-52px_rgba(14,180,141,0.55)] transition duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-[0_24px_60px_-35px_rgba(14,180,141,0.45)]">
      <Link href={href} aria-label={`مشاهده ${course.title}`} className="relative block aspect-[4/3] overflow-hidden rounded-2xl bg-neutral-100">
        {course.image ? (
          <div className="absolute inset-0 bg-cover bg-center transition duration-500 group-hover:scale-105" style={{ backgroundImage: `url('${course.image}')` }} />
        ) : (
          <span className="flex h-full items-center justify-center text-primary/40"><BookOpen className="size-10" /></span>
        )}
      </Link>
      <span className="pointer-events-none absolute left-6 top-6 inline-flex items-center gap-1 rounded-full bg-white/95 px-3 py-1.5 text-[10px] font-bold text-primary shadow-sm"><BookOpen className="size-3" /> {badgeText ?? ((course.is_free || course.final_price === 0) ? "رایگان" : "دوره آموزشی")}</span>
      <div className="absolute right-6 top-6"><FavoriteToggle contentType="course" objectId={course.id} isFavorite={course.is_favorite} size="sm" variant="icon" /></div>
      <div className="flex flex-1 flex-col gap-3 px-1 pb-1 pt-4">
        <Link href={href} className="line-clamp-2 text-sm font-extrabold leading-6 text-neutral-900 group-hover:text-primary sm:text-base">{course.title}</Link>
        {course.sub_title && <p className="line-clamp-2 text-xs leading-6 text-neutral-500">{course.sub_title}</p>}
        <Link href={href} className="mt-auto inline-flex h-11 items-center justify-center gap-2 rounded-full bg-gradient-to-l from-primary to-primary/85 text-xs font-extrabold text-white shadow-[0_18px_38px_-16px_rgba(14,180,141,0.85)] transition hover:shadow-[0_22px_45px_-16px_rgba(14,180,141,0.9)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2">مشاهده دوره <ArrowLeft className="size-4" /></Link>
      </div>
    </article>
  )
}
