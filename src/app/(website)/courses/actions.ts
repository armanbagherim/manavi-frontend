'use server'

import { CourseListResponse } from "@/types/course"
import { getCoursesList } from './data/courses'
import { Category } from "@/types/base"
import { revalidatePath } from 'next/cache'



export async function getCourseListBySlug(slug: string): Promise<CourseListResponse> {
  revalidatePath("/courses/categories/[slug]")
  return getCoursesList({ category: slug })
}

export async function getCourseCategoryBySlug(slug: string): Promise<Category | null> {

  // Try direct detail endpoint first (percent-encoded path segment)
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_V1}/courses/categories/${slug}/`,
      { cache: "no-store" }
    )

    if (response.ok) {
      return response.json()
    }

    if (response.status === 404) {
      // Fall through to search-based lookup
    } else {
      // For other non-OK statuses, also fall back to search-based lookup
    }
  } catch (_err) {
    // Network or parsing error - fall back to search-based lookup
  }

  // Fallback: search categories list and find exact slug match
  try {
    const searchResponse = await fetch(
      `${process.env.NEXT_PUBLIC_API_V1}/courses/categories/?search=${slug}`,
      { cache: "no-store" }
    )
    if (!searchResponse.ok) {
      return null
    }
    const listData: { results?: Category[] } = await searchResponse.json()
    const match = (listData.results || []).find((c) => c.slug === slug)
    return match ?? null
  } catch (_err) {
    return null
  }
}