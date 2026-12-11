"use client"

import { usePaginatedData } from "@/hooks/use-infinite-fetch"
import { Course, CourseFilters } from "@/types/course"
import DiscussionCard from "../../_components/landing/discussion/DiscussionCard"
import CourseCardSkeleton from "./course-card-skeleton"
import { useParams, useSearchParams } from "next/navigation"
import { useMemo } from "react"
import { ErrorState, EmptyState, LoadingState } from "@/components/shared"
import { Separator } from "@/components/ui/separator"
import { useSession } from "next-auth/react"
import { getSessionId } from "@/lib/client-cookies"

interface CoursesListProps {
  initialData?: {
    results: Course[]
    next: string | null
    previous: string | null
    count: number
  }
}

export default function CoursesList({ initialData }: CoursesListProps) {
  const searchParams = useSearchParams()
  const { data: session, status } = useSession()
  const routeParams = useParams()

  // Extract filters from URL parameters
  const filters = useMemo((): CourseFilters => {
    const routeCategory =
      (routeParams?.slug as string | undefined) ?? undefined
    const category = routeCategory
      ? decodeURIComponent(routeCategory)
      : searchParams.get("category")
    const type = searchParams.get("type")
    const status = searchParams.get("status")
    const level = searchParams.get("level")
    const ordering = searchParams.get("ordering")
    const search = searchParams.get("search")

    return {
      ...(category && category !== "all" && { category }),
      ...(type && type !== "all" && { type }),
      ...(status && status !== "all" && { status }),
      ...(level && level !== "all" && { level }),
      ...(ordering && ordering !== "all" && { ordering }),
      ...(search && search.trim() && { search: search.trim() }),
    }
  }, [searchParams, routeParams])

  // Build the API URL with filters
  const buildApiUrl = () => {
    const searchParams = new URLSearchParams()

    if (filters.category)
      searchParams.append("category", filters.category.toString())
    if (filters.type) searchParams.append("type", filters.type)
    if (filters.status) searchParams.append("status", filters.status)
    if (filters.level) searchParams.append("level", filters.level)
    if (filters.ordering) searchParams.append("ordering", filters.ordering)
    if (filters.search) searchParams.append("search", filters.search)

    const queryString = searchParams.toString()
    const baseUrl = `${process.env.NEXT_PUBLIC_API_V1}/courses/list`
    return queryString ? `${baseUrl}?${queryString}` : baseUrl
  }

  // Create fetch options with authentication
  const fetchOptions = useMemo(() => {
    const headers: Record<string, string> = {
      "Content-Type": "application/json",
    }

    // Add Authorization header if user is authenticated
    if (session?.accessToken) {
      headers.Authorization = `Bearer ${session.accessToken}`
    }

    // Add session ID if available
    const sessionId = getSessionId()
    if (sessionId) {
      headers["x-session-id"] = sessionId
    }

    return {
      headers,
    }
  }, [session?.accessToken])

  const { items, ref, isLoading, isError, isFetchingNextPage, refetch } =
    usePaginatedData<Course>(
      buildApiUrl(),
      initialData,
      fetchOptions,
      // Add session status to query key to ensure refetch when auth state changes
      status
    )

  // Check if any filters are applied
  const hasActiveFilters = Object.keys(filters).length > 0

  // Loading state - only show if no initial data and loading
  if (isLoading && items.length === 0) {
    return (
      <LoadingState
        skeletonCount={6}
        skeletonComponent={<CourseCardSkeleton />}
        className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6"
      />
    )
  }

  // Empty state - only show if no items and not loading
  if (items.length === 0 && !isLoading) {
    return (
      <EmptyState
        title={
          hasActiveFilters ? "هیچ دوره‌ای یافت نشد" : "هنوز دوره‌ای وجود ندارد"
        }
        description={
          hasActiveFilters
            ? "لطفاً فیلترهای خود را تغییر دهید یا فیلترها را پاک کنید."
            : "به زودی دوره‌های جدیدی اضافه خواهد شد."
        }
        buttonText="پاک کردن فیلترها"
        onAction={() => (window.location.href = "/courses")}
        showButton={hasActiveFilters}
      />
    )
  }

  return (
    <div className="space-y-6">
      {/* Courses Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {items.map((course) => (
          <DiscussionCard discussion={course} key={course.id} />
        ))}
      </div>

      {/* Intersection observer ref for infinite scrolling */}
      <div ref={ref} className="h-4" />

      {/* Loading more indicator */}
      {isFetchingNextPage && (
        <div className="flex justify-center py-4">
          <LoadingState
            showSpinner={true}
            message="در حال بارگذاری دوره‌های بیشتر..."
          />
        </div>
      )}

      {/* Partial error state for pagination failures */}
      {isError && items.length > 0 && (
        <div className="flex justify-center py-4">
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 max-w-md text-center">
            <p className="text-red-700 text-sm mb-3">
              خطا در بارگذاری دوره‌های بیشتر
            </p>
            <button
              onClick={() => refetch()}
              className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-md text-sm transition-colors"
            >
              تلاش مجدد
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
