"use client"
import { useInfiniteQuery } from "@tanstack/react-query"
import { useEffect } from "react"
import { useInView } from "react-intersection-observer"

// Generic paginated response type
export interface PaginatedResponse<T> {
  count: number
  next: string | null
  previous: string | null
  results: T[]
}

export const usePaginatedData = <T>(
  initialPath: string,
  initialPage?: PaginatedResponse<T>,
  options?: RequestInit,
  authStatus?: string
) => {
  const BASE_URL = process.env.NEXT_PUBLIC_API_V1!

  // infinite query config for reactQuery
  // data response in paginated senarios is like the PaginatedResponse type - you can check it :)
  const query = useInfiniteQuery<PaginatedResponse<T>>({
    queryKey: [
      initialPath.replace(BASE_URL, ""),
      // Only add "authenticated" for marketplace queries
      ...(initialPath.includes("/shop/products") ? ["authenticated"] : []),
      // Add auth status to ensure refetch when authentication state changes
      ...(authStatus ? [authStatus] : []),
      // Add session-based key for blog queries to ensure proper cache invalidation
      ...(initialPath.includes("/blog/list") && authStatus
        ? ["session-aware"]
        : []),
    ],
    queryFn: async ({ pageParam }) => {
      const hasQuery = initialPath.includes("?")
      const pageParamSeparator = hasQuery ? "&" : "?"
      const res = await fetch(
        `${initialPath}${pageParamSeparator}page=${pageParam}`,
        options
      )
      if (!res.ok) throw new Error(`Request failed: ${res.status}`)
      return res.json()
    },
    initialPageParam: 1,
    getNextPageParam: (lastPage, _, lastPageParam) => {
      if (!lastPage.next) return undefined
      return (lastPageParam as number) + 1
    },
    initialData: initialPage
      ? {
        pages: [initialPage],
        pageParams: [1],
      }
      : undefined,
    // Only refetch on mount if we don't have initial data to avoid unnecessary refetches
    refetchOnMount: !initialPage,
    // Prevent refetching on window focus to avoid disrupting infinite scroll
    refetchOnWindowFocus: false,
    // Keep stale data for longer to prevent unnecessary refetches
    staleTime: 5 * 60 * 1000, // 5 minutes
    // Keep data in cache for longer
    gcTime: 10 * 60 * 1000, // 10 minutes
  })

  // react query returned the response as an array of pages , destract results as items response here
  const items: T[] =
    query.data?.pages.flatMap((page) => [...page.results]) ?? []

  const currentPage = query.data?.pageParams.length ?? 1

  // use react-intersection-observer library to active infinite-scrolling when
  // user reach the end of lists. we are use this res parameter inside the end
  // of list components to activate infinite data fetching
  // ! if data for next page is available
  const { ref, entry } = useInView({
    threshold: 1,
    rootMargin: "5px",
  })

  const hasIntersected = !!entry?.isIntersecting

  // optimized the data fetching based on hasNextPage
  // Prevent automatic fetching when there's an error to avoid infinite retry loops
  useEffect(() => {
    if (
      hasIntersected &&
      query.hasNextPage &&
      !query.isFetchingNextPage &&
      !query.isError
    ) {
      query.fetchNextPage()
    }
  }, [
    query,
    hasIntersected,
    query.hasNextPage,
    query.isFetchingNextPage,
    query.isError,
    query.fetchNextPage,
  ])

  return {
    ...query,
    ref,
    items,
    currentPage,
  }
}
