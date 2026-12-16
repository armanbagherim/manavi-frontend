import { auth } from "@/auth"
import { getSessionId } from "@/lib/client-cookies"
import {
  CourseListResponse,
  CourseFilters,
  CourseDetail,
  Course,
} from "@/types/course"

const NEXT_PUBLIC_API_V1 = process.env.NEXT_PUBLIC_API_V1

export async function getCoursesList(
  filters: CourseFilters = {}
): Promise<CourseListResponse> {
  const searchParams = new URLSearchParams()

  if (filters.category)
    searchParams.append("category", filters.category.toString())
  if (filters.type) searchParams.append("type", filters.type)
  if (filters.status) searchParams.append("status", filters.status)
  if (filters.ordering) searchParams.append("ordering", filters.ordering)
  if (filters.search) searchParams.append("search", filters.search)
  if (filters.page) searchParams.append("page", filters.page.toString())
  if (filters.level) searchParams.append("level", filters.level.toString())

  const queryString = searchParams.toString()

  const url = `${NEXT_PUBLIC_API_V1}/courses/list/${queryString ? `?${queryString}` : ""
    }`

  const session = await auth()

  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  }

  if (session?.accessToken) {
    headers.Authorization = `Bearer ${session.accessToken}`
  }

  const sessionId = getSessionId()
  if (sessionId) {
    headers["x-session-id"] = sessionId
  }

  const response = await fetch(url, {
    method: "GET",
    headers,
    cache: "no-store",
  })

  if (!response.ok) {
    throw new Error(`Failed to fetch courses: ${response.statusText}`)
  }

  return response.json()
}

export async function getInitialCourses(
  filters: CourseFilters = {}
): Promise<CourseListResponse> {
  return getCoursesList({ ...filters, page: 1 })
}

export async function getCourseDetail(slug: string): Promise<CourseDetail> {
  const url = `${NEXT_PUBLIC_API_V1}/courses/detail/${slug}/`

  const session = await auth()

  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  }

  if (session?.accessToken) {
    headers.Authorization = `Bearer ${session.accessToken}`
  }

  const sessionId = getSessionId()
  if (sessionId) {
    headers["x-session-id"] = sessionId
  }

  const response = await fetch(url, {
    method: "GET",
    headers,
    // Add timeout and cache settings
    cache: "no-store",
  })

  if (!response.ok) {
    if (response.status === 404) {
      throw new Error("COURSE_NOT_FOUND")
    }
    if (response.status >= 500) {
      throw new Error("SERVER_ERROR")
    }
    throw new Error(`API_ERROR_${response.status}`)
  }

  try {
    const data = await response.json()
    return data
  } catch (error) {
    throw new Error("INVALID_RESPONSE")
  }
}

export async function getCourseDetailById(
  id: string,
  options?: { cache?: RequestCache }
): Promise<CourseDetail> {
  const url = `${NEXT_PUBLIC_API_V1}/courses/detail/${id}/`
  const session = await auth()

  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  }

  if (session?.accessToken) {
    headers.Authorization = `Bearer ${session.accessToken}`
  }

  // Import cookies locally to avoid client-side import issues
  const { cookies } = await import("next/headers")
  const cookieStore = await cookies()
  // Get session ID from cookie and add to headers
  const sessionId = cookieStore.get("x-session-id")?.value
  if (sessionId) {
    headers["x-session-id"] = sessionId
  }

  const response = await fetch(url, {
    method: "GET",
    headers,
    cache: options?.cache ?? "no-store",
  })

  if (!response.ok) {
    if (response.status === 404) {
      throw new Error("COURSE_NOT_FOUND")
    }
    if (response.status >= 500) {
      throw new Error("SERVER_ERROR")
    }
    throw new Error(`API_ERROR_${response.status}`)
  }

  try {
    const data = await response.json()
    return data
  } catch (error) {
    throw new Error("INVALID_RESPONSE")
  }
}

// Function for dynamic course fetching (no cache)
export async function getCourseDetailByIdDynamic(
  id: string
): Promise<CourseDetail> {
  return getCourseDetailById(id, { cache: "no-store" })
}

export async function getCourseIdBySlug(slug: string): Promise<number | null> {
  try {
    const response = await fetch(
      `${NEXT_PUBLIC_API_V1}/courses/list/?search=${slug}`,
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      }
    )

    if (!response.ok) {
      return null
    }

    const data = await response.json()
    const courses = data.results || []

    // Find the course with matching slug
    const course = courses.find((course: Course) => course.slug === slug)

    return course ? course.id : null
  } catch (error) {
    console.error("Error fetching course ID by slug:", error)
    return null
  }
}

/**
 * Fetch course categories with pagination and search support
 */
export async function getCourseCategories(
  search?: string,
  page: number = 1
): Promise<{
  count: number
  next: string | null
  previous: string | null
  results: Array<{
    id: number
    title: string
    slug: string
    is_active: boolean
    courses_count: number
    created_at: string
  }>
}> {
  try {
    const searchParams = new URLSearchParams()

    if (search) {
      searchParams.append("search", search)
    }
    if (page > 1) {
      searchParams.append("page", page.toString())
    }

    const queryString = searchParams.toString()
    const url = `${NEXT_PUBLIC_API_V1}/courses/categories/${queryString ? `?${queryString}` : ""
      }`

    const response = await fetch(url, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
      // Cache for 5 minutes
      next: {
        revalidate: 300,
        tags: ["course-categories"],
      },
    })

    if (!response.ok) {
      throw new Error(`Failed to fetch course categories: ${response.status}`)
    }

    const data = await response.json()
    return data
  } catch (error) {
    console.error("Error fetching course categories:", error)
    throw error
  }
}

/**
 * Client-side function to fetch course details by ID
 * This is used for client-side caching and updates
 */
export async function fetchCourseDetailById(
  courseId: string,
  accessToken?: string
): Promise<CourseDetail> {
  const url = `${NEXT_PUBLIC_API_V1}/courses/detail/${courseId}/`

  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  }

  if (accessToken) {
    headers.Authorization = `Bearer ${accessToken}`
  }

  const response = await fetch(url, {
    method: "GET",
    headers,
    cache: "no-store",
  })

  if (!response.ok) {
    if (response.status === 404) {
      throw new Error("COURSE_NOT_FOUND")
    }
    if (response.status >= 500) {
      throw new Error("SERVER_ERROR")
    }
    throw new Error(`API_ERROR_${response.status}`)
  }

  try {
    const data = await response.json()
    return data
  } catch (error) {
    throw new Error("INVALID_RESPONSE")
  }
}
