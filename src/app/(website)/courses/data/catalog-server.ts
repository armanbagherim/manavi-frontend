import "server-only"
import { cookies } from "next/headers"
import { collectCatalogPage } from "@/lib/course-catalog"
import type { CourseFilters, CourseListResponse } from "@/types/course"
import { getCoursesList } from "./courses"

export async function getCatalogCourses(filters: CourseFilters = {}, page = 1): Promise<CourseListResponse> {
  const sessionId = (await cookies()).get("x-session-id")?.value
  return collectCatalogPage((upstreamPage) => getCoursesList({ ...filters, page: upstreamPage }, sessionId), page)
}

export async function getInitialCourses(filters: CourseFilters = {}): Promise<CourseListResponse> {
  return getCatalogCourses(filters, 1)
}
