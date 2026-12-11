"use client";

import { useSession } from "next-auth/react";
import { useBasket, useAddToBasket } from "@/hooks/use-basket";
import { BasketItemsList } from "./basket-items-list";
import BasketStatistic from "./basket-statistic";
import { BasketIcon } from "@/icons";
import { useTransition } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export function BasketPageWrapper() {
  const { status } = useSession();
  const { data: basket, isLoading, isError } = useBasket();
  const addToBasketMutation = useAddToBasket();
  const [isPending] = useTransition();

  // Show loading state during initial load or authentication
  if (status === "loading" || isLoading) {
    return (
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-x-6 gap-y-8">
        {/* Sidebar Skeleton */}
        <div className="lg:col-span-3">
          <div className="sticky top-8">
            <div className="h-64 bg-gray-100 rounded-lg animate-pulse" />
          </div>
        </div>

        {/* Main Content Skeleton */}
        <div className="lg:col-span-9">
          <div className="space-y-4">
            {Array.from({ length: 2 }).map((_, index) => (
              <div
                key={index}
                className="h-32 bg-gray-100 rounded-lg animate-pulse"
              />
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Show error state if there's an error
  if (isError) {
    return (
      <div className="flex min-h-[40vh] flex-col items-center justify-center rounded-3xl border border-neutral-200 bg-white p-8 text-center">
        <div className="mb-4">
          <BasketIcon width={120} height={120} />
        </div>
        <h2 className="text-sm md:text-lg font-light">
          خطا در بارگذاری سبد خرید
        </h2>
        <p className="text-sm text-gray-500 mt-2">لطفاً صفحه را رفرش کنید</p>
      </div>
    );
  }

  // Check if basket has items with quantity > 0
  // Only show empty state if we have basket data and it's actually empty
  // AND we're not in the middle of a mutation
  const hasItemsWithQuantity =
    basket &&
    (basket.courses.some((item) => item.quantity > 0) ||
      basket.products.some((item) => item.quantity > 0));

  // Check if basket has any items at all (including those with quantity 0)
  const hasAnyItems =
    basket && (basket.courses.length > 0 || basket.products.length > 0);

  const isMutationPending = addToBasketMutation.isPending || isPending;

  // Show empty state only when:
  // 1. We have basket data
  // 2. No items have quantity > 0
  // 3. No mutation is pending (to prevent flash during optimistic updates)
  // 4. Not in initial loading state
  // 5. No items exist at all (to prevent showing empty state when items exist but have 0 quantity)
  if (
    basket &&
    !hasItemsWithQuantity &&
    !hasAnyItems &&
    !isMutationPending &&
    !isLoading
  ) {
    return (
      <div className="flex min-h-[40vh] flex-col items-center justify-center rounded-3xl border border-primary/15 bg-white p-8 text-center shadow-[0_24px_70px_-40px_rgba(14,180,141,0.3)]">
        <div className="mb-4">
          <BasketIcon width={120} height={120} />
        </div>
        <h2 className="text-lg font-extrabold text-neutral-900">سبد خرید شما خالی است</h2>
        <p className="mt-2 text-sm leading-7 text-neutral-500">برای شروع، دوره‌ها و محصولات را بررسی کنید.</p>
        <div className="mt-5 flex flex-wrap justify-center gap-3">
          <Link href="/courses" className="inline-flex h-11 items-center gap-2 rounded-full bg-primary px-5 text-sm font-bold text-white">مشاهده دوره‌ها <ArrowLeft className="size-4" /></Link>
          <Link href="/marketplace" className="inline-flex h-11 items-center rounded-full border border-primary/25 px-5 text-sm font-bold text-primary">مشاهده فروشگاه</Link>
        </div>
      </div>
    );
  }

  // Show basket layout when:
  // 1. We have basket data with items, OR
  // 2. A mutation is pending (to prevent layout shift during optimistic updates)
  // 3. We have any items in the basket (even with quantity 0)
  if (basket && (hasItemsWithQuantity || isMutationPending || hasAnyItems)) {
    return (
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="min-w-0 lg:col-span-8">
          <BasketItemsList />
        </div>
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-24"><BasketStatistic /></div>
        </div>
      </div>
    );
  }

  // Fallback loading state for edge cases
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-x-6 gap-y-8">
      {/* Sidebar Skeleton */}
      <div className="lg:col-span-3">
        <div className="sticky top-8">
          <div className="h-64 bg-gray-100 rounded-lg animate-pulse" />
        </div>
      </div>

      {/* Main Content Skeleton */}
      <div className="lg:col-span-9">
        <div className="space-y-4">
          {Array.from({ length: 2 }).map((_, index) => (
            <div
              key={index}
              className="h-32 bg-gray-100 rounded-lg animate-pulse"
            />
          ))}
        </div>
      </div>
    </div>
  );
}
