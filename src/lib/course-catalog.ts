import type { Course, CourseListResponse } from "@/types/course"

// Presentation-only exclusion, guarded by both published ID and slug.
const MOVED_COURSES = new Map<number, string>([
  [3, "کارگاههای-شکرگزاری"],
  [1, "گفت-و-گوهای-صبحگاهی-577"],
  [2, "گفت-و-گوهای-عصرگاهی"],
  [12, "دوره-مدرسه-معنوی-912411"],
  [15, "دوره-شکرگزاری-و-قدرت-ایمان-84442"],
])

export async function collectCatalogPage(
  fetchPage: (page: number) => Promise<CourseListResponse>,
  page = 1,
): Promise<CourseListResponse> {
  const first = await fetchPage(1)
  const pageSize = Math.max(first.results.length, 1)
  const all: Course[] = [...first.results]
  let response = first
  let upstreamPage = 1
  while (response.next) {
    response = await fetchPage(++upstreamPage)
    all.push(...response.results)
  }
  const visible = [...new Map(all.map(course => [course.id, course])).values()]
    .filter(course => MOVED_COURSES.get(course.id) !== course.slug)
  const start = (page - 1) * pageSize
  return {
    count: visible.length,
    results: visible.slice(start, start + pageSize),
    next: start + pageSize < visible.length ? String(page + 1) : null,
    previous: page > 1 ? String(page - 1) : null,
  }
}
