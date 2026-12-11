"use client";

import React from "react";
import { usePaginatedData } from "@/hooks/use-infinite-fetch";
import { BlogPost, BlogFilters } from "@/types/blog";
import BlogItem from "./blog-item";
import { useSearchParams } from "next/navigation";
import { useMemo } from "react";
import { EmptyState, LoadingState } from "@/components/shared";
import { useSession } from "next-auth/react";
import { getSessionId } from "@/lib/client-cookies";

interface BlogGridProps {
  initialData?: {
    results: BlogPost[];
    next: string | null;
    previous: string | null;
    count: number;
  };
}

export const BlogGrid: React.FC<BlogGridProps> = ({ initialData }) => {
  const searchParams = useSearchParams();
  const { data: session, status } = useSession();

  // Extract filters from URL parameters
  const filters = useMemo((): BlogFilters => {
    const category = searchParams.get("category");
    const author = searchParams.get("author");
    const ordering = searchParams.get("ordering");
    const search = searchParams.get("search");

    return {
      ...(category && category !== "all" && { category }),
      ...(author && author !== "all" && { author }),
      ...(ordering && ordering !== "all" && { ordering }),
      ...(search && search.trim() && { search: search.trim() }),
    };
  }, [searchParams]);

  // Build the API URL with filters
  const buildApiUrl = () => {
    const searchParams = new URLSearchParams();

    if (filters.category) searchParams.append("category", filters.category);
    if (filters.author) searchParams.append("author", filters.author);
    if (filters.ordering) searchParams.append("ordering", filters.ordering);
    if (filters.search) searchParams.append("search", filters.search);

    const queryString = searchParams.toString();
    const baseUrl = `${process.env.NEXT_PUBLIC_API_V1}/blog/list`;
    return queryString ? `${baseUrl}?${queryString}` : baseUrl;
  };

  // Create fetch options with authentication
  const fetchOptions = useMemo(() => {
    const headers: Record<string, string> = {
      "Content-Type": "application/json",
    };

    // Add Authorization header if user is authenticated
    if (session?.accessToken) {
      headers.Authorization = `Bearer ${session.accessToken}`;
    }

    // Add session ID if available
    const sessionId = getSessionId();
    if (sessionId) {
      headers["x-session-id"] = sessionId;
    }

    return {
      headers,
    };
  }, [session?.accessToken]);

  const { items, ref, isLoading, isFetchingNextPage, refetch } =
    usePaginatedData<BlogPost>(
      buildApiUrl(),
      initialData,
      fetchOptions,
      // Add session status to query key to ensure refetch when auth state changes
      status
    );

  // Check if any filters are applied
  const hasActiveFilters = Object.keys(filters).length > 0;

  // Loading state - only show if no initial data and loading
  if (isLoading && items.length === 0) {
    return (
      <LoadingState
        skeletonCount={6}
        skeletonComponent={<BlogItemSkeleton />}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-5 lg:gap-6"
      />
    );
  }

  // Empty state - only show if no items and not loading
  if (items.length === 0 && !isLoading) {
    return (
      <EmptyState
        title={
          hasActiveFilters
            ? "هیچ مقاله‌ای یافت نشد"
            : "هنوز مقاله‌ای وجود ندارد"
        }
        description={
          hasActiveFilters
            ? "لطفاً فیلترهای خود را تغییر دهید یا فیلترها را پاک کنید."
            : "به زودی مقالات جدیدی اضافه خواهد شد."
        }
        buttonText="پاک کردن فیلترها"
        onAction={() => (window.location.href = "/blogs")}
        showButton={hasActiveFilters}
      />
    );
  }

  return (
    <div className="space-y-4">
      {/* Main grid with blog items */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-5 lg:gap-6 w-full items-stretch">
        {items.map((post) => (
          <BlogItem
            key={post.id}
            id={post.id.toString()}
            title={post.title}
            description={post.sub_title}
            imageUrl={post.image_url}
            author={post.author}
            createdAt={post.created_at}
            slug={post.slug}
            isFavorite={post.is_favorite}
          />
        ))}
      </div>

      {/* Intersection observer ref for infinite scrolling */}
      <div ref={ref} className="h-4" />

      {/* Loading more indicator */}
      {isFetchingNextPage && (
        <div className="flex justify-center py-4">
          <LoadingState
            showSpinner={true}
            message="در حال بارگذاری مقالات بیشتر..."
          />
        </div>
      )}
    </div>
  );
};

// Blog item skeleton component
const BlogItemSkeleton = () => (
  <div className="flex flex-col w-full rounded-lg sm:rounded-xl overflow-hidden bg-white pt-0 pb-4 shadow-sm animate-pulse">
    <div className="p-2 sm:p-3">
      {/* Image skeleton */}
      <div className="h-32 sm:h-36 md:h-40 lg:h-[188.5px] w-full bg-gray-200 rounded-lg mb-2 sm:mb-3" />

      {/* Content skeleton */}
      <div className="flex flex-col w-full space-y-2 sm:space-y-3">
        <div className="p-2">
          <div className="h-4 bg-gray-200 rounded mb-2" />
          <div className="h-4 bg-gray-200 rounded w-3/4" />
        </div>
        <div className="px-2">
          <div className="h-3 bg-gray-200 rounded mb-1" />
          <div className="h-3 bg-gray-200 rounded mb-1" />
          <div className="h-3 bg-gray-200 rounded w-2/3" />
        </div>
      </div>
    </div>
  </div>
);
