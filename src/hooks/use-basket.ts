"use client";

import { useQuery, useQueryClient, useMutation } from "@tanstack/react-query";
import { useSession } from "next-auth/react";
import { useEffect } from "react";
import {
  fetchBasketData,
  addToBasket,
  AddToBasketRequest,
} from "@/app/(website)/basket/data/basket";
import { BasketResponse } from "@/types/basket";

export function useBasket() {
  const { data: session, status } = useSession();
  const queryClient = useQueryClient();

  // Effect to handle session changes and ensure basket sync
  useEffect(() => {
    if (status === "authenticated" || status === "unauthenticated") {
      // Invalidate and refetch basket when session status changes
      queryClient.invalidateQueries({
        queryKey: ["basket"],
        refetchType: "active",
      });
    }
  }, [status, session?.accessToken, queryClient]);

  return useQuery<BasketResponse>({
    queryKey: ["basket", session?.accessToken ? "authenticated" : "anonymous"],
    queryFn: () => fetchBasketData(session?.accessToken),
    enabled: status !== "loading", // Enable after session status is determined
    staleTime: 0, // Always consider data stale to ensure fresh data
    refetchOnWindowFocus: true, // Refetch when window gains focus
    refetchOnMount: true, // Always refetch on mount
    retry: 1,
  });
}

export function useBasketCount() {
  const { data: basket } = useBasket();

  if (!basket) return 0;

  // Count unique items (courses + products), not total quantities
  const uniqueCoursesCount = basket.courses.filter(
    (item) => item.quantity > 0
  ).length;
  const uniqueProductsCount = basket.products.filter(
    (item) => item.quantity > 0
  ).length;

  return uniqueCoursesCount + uniqueProductsCount;
}

// Check if a product is in basket
export function useIsProductInBasket(productId: number) {
  const { data: basket } = useBasket();
  if (!basket) return { isInBasket: false, quantity: 0 };

  const product = basket.products.find(
    (item) => item.original_object_pk === productId
  );
  const result = {
    isInBasket: !!product,
    quantity: product?.quantity || 0,
  };

  return result;
}

// Check if a course is in basket
export function useIsCourseInBasket(courseId: number) {
  const { data: basket } = useBasket();
  if (!basket) return { isInBasket: false, quantity: 0 };

  const course = basket.courses.find(
    (item) => item.original_object_pk === courseId
  );
  const result = {
    isInBasket: !!course,
    quantity: course?.quantity || 0,
  };

  return result;
}

// Add to basket mutation - always sync with backend
export function useAddToBasket() {
  const { data: session } = useSession();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (request: AddToBasketRequest) =>
      addToBasket(request, session?.accessToken),

    onMutate: async (request) => {
      // Cancel any outgoing refetches to prevent race conditions
      await queryClient.cancelQueries({
        queryKey: ["basket"],
      });
    },

    onError: (err) => {
      // Log error for debugging
      console.error("Basket mutation error:", err);
    },

    onSuccess: () => {
      // Always invalidate and refetch to ensure sync with backend
      // This is especially important when switching between anonymous and authenticated states
      queryClient.invalidateQueries({
        queryKey: ["basket"],
        refetchType: "active",
      });
    },
  });
}

// Utility function to invalidate basket cache
export function useInvalidateBasket() {
  const queryClient = useQueryClient();

  return () => {
    // Invalidate all basket queries (both authenticated and anonymous)
    queryClient.invalidateQueries({
      queryKey: ["basket"],
      refetchType: "active",
    });
  };
}
