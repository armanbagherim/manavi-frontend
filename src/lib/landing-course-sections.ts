import { getCoursesList } from "@/app/(website)/courses/data/courses"
import type { Course } from "@/types/course"

/** Published catalog IDs curated into their requested landing sections. */
export const DAILY_CONVERSATION_COURSE_IDS = [3, 1, 2, 12] as const
export const PRACTICAL_COURSE_IDS = [5, 13] as const
export const FOUNDATIONAL_COURSE_IDS = [4, 16, 8, 10] as const
export const CONFERENCE_COURSE_IDS = [15] as const

/** Only used as a staging fallback when the new sections endpoint is unavailable. */
export async function fetchCuratedCourses(
  ids: readonly number[],
  _searchTerms: readonly string[],
  fallback: readonly Course[] = [],
): Promise<Course[]> {
  const pages = await Promise.all([1, 2].map(async (page) => {
    try {
      return (await getCoursesList({ page })).results
    } catch {
      return []
    }
  }))
  const byId = new Map<number, Course>()
  for (const course of [...fallback, ...pages.flat()]) {
    if (ids.includes(course.id)) byId.set(course.id, course)
  }
  return ids.map((id) => byId.get(id)).filter((course): course is Course => Boolean(course))
}
