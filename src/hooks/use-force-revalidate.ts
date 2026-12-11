"use client";

import { useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";

export function useForceRevalidate() {
  const queryClient = useQueryClient();
  const router = useRouter();

  const forceRevalidateAll = (contentType: "post" | "product" | "course") => {
    if (contentType === "post") {
      // Instead of removing queries, just invalidate them to preserve infinite query state
      queryClient.invalidateQueries({
        predicate: (query) => {
          const queryKey = query.queryKey;
          return (
            Array.isArray(queryKey) &&
            queryKey.length > 0 &&
            typeof queryKey[0] === "string" &&
            (queryKey[0].startsWith("/blog/list") ||
              queryKey[0].startsWith("/blog/related"))
          );
        },
      });

      // Force router refresh for blog pages
      if (
        typeof window !== "undefined" &&
        window.location.pathname.startsWith("/blogs")
      ) {
        router.refresh();
      }
    } else if (contentType === "product") {
      // Instead of removing queries, just invalidate them to preserve infinite query state
      queryClient.invalidateQueries({
        predicate: (query) => {
          const queryKey = query.queryKey;
          return (
            Array.isArray(queryKey) &&
            queryKey.length > 0 &&
            typeof queryKey[0] === "string" &&
            queryKey[0].startsWith("/shop/products")
          );
        },
      });

      // Force router refresh for marketplace pages
      if (
        typeof window !== "undefined" &&
        window.location.pathname.startsWith("/marketplace")
      ) {
        router.refresh();
      }
    } else if (contentType === "course") {
      // Instead of removing queries, just invalidate them to preserve infinite query state
      queryClient.invalidateQueries({
        predicate: (query) => {
          const queryKey = query.queryKey;
          return (
            Array.isArray(queryKey) &&
            queryKey.length > 0 &&
            typeof queryKey[0] === "string" &&
            queryKey[0].startsWith("/courses/list")
          );
        },
      });

      // Force router refresh for course pages
      if (
        typeof window !== "undefined" &&
        window.location.pathname.startsWith("/courses")
      ) {
        router.refresh();
      }
    }
  };

  return { forceRevalidateAll };
}
