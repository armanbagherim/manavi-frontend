"use client";

import { useBasket, useAddToBasket } from "@/hooks/use-basket";
import { BasketItem } from "./basket-item";
import { ErrorState } from "@/components/shared/error-state";
import { useTransition } from "react";

export function BasketItemsList() {
  const { data: basket, isError, refetch } = useBasket();
  const addToBasketMutation = useAddToBasket();
  const [isPending] = useTransition();

  // Error state
  if (isError) {
    return (
      <ErrorState
        title="خطا در بارگذاری سبد خرید"
        description="متأسفانه مشکلی در بارگذاری سبد خرید پیش آمده است."
        buttonText="تلاش مجدد"
        onRetry={() => refetch()}
      />
    );
  }

  const isMutationPending = addToBasketMutation.isPending || isPending;

  // Check if basket has any items at all (including those with quantity 0)
  const hasAnyItems =
    basket && (basket.courses.length > 0 || basket.products.length > 0);

  // This component only renders when basket has items
  // But during mutations, keep it visible even if items_count is 0
  if (!basket || (!hasAnyItems && !isMutationPending)) {
    return null;
  }

  // During mutations, show ALL items (including those with quantity 0)
  // This prevents white page flash during optimistic updates
  const courses = isMutationPending
    ? basket.courses
    : basket.courses.filter((item) => item.quantity > 0);

  const products = isMutationPending
    ? basket.products
    : basket.products.filter((item) => item.quantity > 0);

  // Only hide the component if there are no items AND no mutation is pending
  if (courses.length === 0 && products.length === 0 && !isMutationPending) {
    return null;
  }

  // Show loading state when mutation is pending but no items are visible
  if (courses.length === 0 && products.length === 0 && isMutationPending) {
    return (
      <div className="space-y-6">
        <div className="space-y-4">
          {Array.from({ length: 2 }).map((_, index) => (
            <div
              key={index}
              className="h-32 bg-gray-100 rounded-lg animate-pulse"
            />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Courses Section */}
      {courses.length > 0 && (
        <div>
          <h2 className="mb-4 text-lg font-extrabold text-neutral-900">دوره‌ها <span className="mr-2 rounded-full bg-primary/10 px-2.5 py-1 text-xs text-primary">{courses.length.toLocaleString("fa-IR")}</span></h2>
          <div className="space-y-4">
            {courses.map((item) => (
              <BasketItem key={`course-${item.id}`} item={item} />
            ))}
          </div>
        </div>
      )}

      {/* Products Section */}
      {products.length > 0 && (
        <div className="mt-4 md:mt-8 lg:mt-12">
          <h2 className="mb-4 text-lg font-extrabold text-neutral-900">محصولات <span className="mr-2 rounded-full bg-primary/10 px-2.5 py-1 text-xs text-primary">{products.length.toLocaleString("fa-IR")}</span></h2>
          <div className="space-y-4">
            {products.map((item) => (
              <BasketItem key={`product-${item.id}`} item={item} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
