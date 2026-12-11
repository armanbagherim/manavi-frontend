"use client";

import { useInfiniteQuery } from "@tanstack/react-query";
import { useEffect } from "react";
import { useInView } from "react-intersection-observer";
import { City, PaginatedCityResponse } from "@/types/location";
import { fetchCities } from "@/lib/api/location";

export const useCities = (
  provinceId: number | null,
  initialData?: PaginatedCityResponse
) => {
  const BASE_URL = process.env.NEXT_PUBLIC_API_V1 || process.env.API_V1!;

  const query = useInfiniteQuery<PaginatedCityResponse>({
    queryKey: [`cities-${provinceId}`],
    queryFn: async ({ pageParam }) => {
      if (!provinceId) {
        throw new Error("Province ID is required");
      }
      return fetchCities(provinceId, pageParam as number);
    },
    initialPageParam: 1,
    getNextPageParam: (lastPage, _, lastPageParam) => {
      if (!lastPage.next) return undefined;
      return (lastPageParam as number) + 1;
    },
    initialData: initialData
      ? {
          pages: [initialData],
          pageParams: [1],
        }
      : undefined,
    enabled: !!provinceId,
  });

  const items: City[] =
    query.data?.pages.flatMap((page) => [...page.results]) ?? [];
  const currentPage = query.data?.pageParams.length ?? 1;

  const { ref, entry } = useInView({
    threshold: 1,
    rootMargin: "5px",
  });

  const hasIntersected = !!entry?.isIntersecting;

  useEffect(() => {
    if (
      hasIntersected &&
      query.hasNextPage &&
      !query.isFetchingNextPage &&
      !query.isError
    ) {
      query.fetchNextPage();
    }
  }, [
    query,
    hasIntersected,
    query.hasNextPage,
    query.isFetchingNextPage,
    query.isError,
    query.fetchNextPage,
  ]);

  return {
    ...query,
    ref,
    items,
    currentPage,
  };
};
