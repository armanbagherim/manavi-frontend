"use client";

import React from "react";
import { usePaginatedData } from "@/hooks/use-infinite-fetch";
import { MarketplaceProduct, MarketplaceFilters } from "@/types/marketplace";
import MarketplaceItem from "./marketplace-item";
import { useSearchParams } from "next/navigation";
import { useMemo } from "react";
import { EmptyState, LoadingState } from "@/components/shared";
import { useSession } from "next-auth/react";
import { getSessionId } from "@/lib/client-cookies";

interface MarketplaceGridProps {
  initialData?: {
    results: MarketplaceProduct[];
    next: string | null;
    previous: string | null;
    count: number;
  };
}

export const MarketplaceGrid: React.FC<MarketplaceGridProps> = ({
  initialData,
}) => {
  const searchParams = useSearchParams();
  const { data: session, status } = useSession();

  // Extract filters from URL parameters
  const filters = useMemo((): MarketplaceFilters => {
    const category = searchParams.get("category");
    const type = searchParams.get("type");
    const ordering = searchParams.get("ordering");
    const search = searchParams.get("search");

    return {
      ...(category && category !== "all" && { category }),
      ...(type && type !== "all" && { type }),
      ...(ordering && ordering !== "all" && { ordering }),
      ...(search && search.trim() && { search: search.trim() }),
    };
  }, [searchParams]);

  // Build the API URL with filters
  const buildApiUrl = () => {
    const searchParams = new URLSearchParams();

    if (filters.category) searchParams.append("category", filters.category);
    if (filters.type) searchParams.append("type", filters.type);
    if (filters.ordering) searchParams.append("ordering", filters.ordering);
    if (filters.search) searchParams.append("search", filters.search);

    const queryString = searchParams.toString();
    const baseUrl = `${process.env.NEXT_PUBLIC_API_V1}/shop/products`;
    return queryString ? `${baseUrl}?${queryString}` : baseUrl;
  };

  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };

  if (session?.accessToken) {
    headers.Authorization = `Bearer ${session.accessToken}`;
  }

  const sessionId = getSessionId();
  if (sessionId) {
    headers["x-session-id"] = sessionId;
  }

  const { items, ref, isLoading, isError, isFetchingNextPage, refetch } =
    usePaginatedData<MarketplaceProduct>(
      buildApiUrl(),
      initialData,
      {
        headers,
      },
      // Add session status to query key to ensure refetch when auth state changes
      status
    );

  // Don't render anything while checking authentication
  if (status === "loading") {
    return (
      <LoadingState
        skeletonCount={6}
        skeletonComponent={<MarketplaceItemSkeleton />}
        className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6"
      />
    );
  }

  // Check if any filters are applied
  const hasActiveFilters = Object.keys(filters).length > 0;

  // Loading state - only show if no initial data and loading
  if (isLoading && items.length === 0) {
    return (
      <LoadingState
        skeletonCount={6}
        skeletonComponent={<MarketplaceItemSkeleton />}
        className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6"
      />
    );
  }

  // Empty state - only show if no items and not loading
  if (items.length === 0 && !isLoading) {
    return (
      <EmptyState
        title={
          hasActiveFilters ? "هیچ محصولی یافت نشد" : "هنوز محصولی وجود ندارد"
        }
        description={
          hasActiveFilters
            ? "لطفاً فیلترهای خود را تغییر دهید یا فیلترها را پاک کنید."
            : "به زودی محصولات جدیدی اضافه خواهد شد."
        }
        buttonText="پاک کردن فیلترها"
        onAction={() => (window.location.href = "/marketplace")}
        showButton={hasActiveFilters}
      />
    );
  }

  return (
    <div className="space-y-6">
      {/* Products Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 w-full">
        {items.map((product) => (
          <MarketplaceItem
            key={product.id}
            id={product.id.toString()}
            title={product.title}
            price={product.final_price}
            imageUrl={product.image_url}
            hasDiscount={product.has_discount}
            originalPrice={product.price}
            type={product.type}
            slug={product.slug}
            isFavorite={product.is_favorite}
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
            message="در حال بارگذاری محصولات بیشتر..."
          />
        </div>
      )}

      {/* Partial error state for pagination failures */}
      {isError && items.length > 0 && (
        <div className="flex justify-center py-4">
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 max-w-md text-center">
            <p className="text-red-700 text-sm mb-3">
              خطا در بارگذاری محصولات بیشتر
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
  );
};

// Marketplace item skeleton component
const MarketplaceItemSkeleton = () => (
  <div className="flex flex-col w-full rounded-lg sm:rounded-xl overflow-hidden bg-white pt-0 pb-4 shadow-sm animate-pulse">
    <div className="p-2 sm:p-3">
      {/* Image skeleton */}
      <div className="h-28 sm:h-32 md:h-36 lg:h-40 xl:h-[188.5px] w-full bg-gray-200 rounded-lg mb-2 sm:mb-3" />

      {/* Content skeleton */}
      <div className="flex flex-col w-full space-y-2 sm:space-y-3">
        <div className="p-2">
          <div className="h-4 bg-gray-200 rounded mb-2" />
          <div className="h-4 bg-gray-200 rounded w-3/4" />
        </div>
        <div className="px-2">
          <div className="h-3 bg-gray-200 rounded w-1/2" />
        </div>
      </div>
    </div>
  </div>
);
