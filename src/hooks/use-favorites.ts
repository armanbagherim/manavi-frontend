"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useSession } from "next-auth/react";
import { toggleFavorite, ContentType } from "@/lib/api/favorites";
import { toast } from "sonner";
import { UserCourse } from "@/types/user-courses";
import { OrderItemsResponse } from "@/types/order";
import {
  revalidatePathClient,
  revalidateTagClient,
} from "@/app/(website)/actions";

interface ToggleFavoriteParams {
  contentType: ContentType;
  objectId: number;
  currentIsFavorite?: boolean;
}

export function useToggleFavorite() {
  const { data: session } = useSession();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ contentType, objectId }: ToggleFavoriteParams) =>
      toggleFavorite(contentType, objectId, session?.accessToken as string),

    onMutate: async ({ contentType, objectId, currentIsFavorite }) => {
      // Cancel any outgoing refetches for all relevant queries
      await queryClient.cancelQueries({ queryKey: ["user-courses"] });
      await queryClient.cancelQueries({ queryKey: ["order-items"] });
      await queryClient.cancelQueries({ queryKey: ["courses"] });
      await queryClient.cancelQueries({ queryKey: ["products"] });
      await queryClient.cancelQueries({ queryKey: ["posts"] });

      // Snapshot the previous values
      const previousCourses = queryClient.getQueryData<UserCourse[]>([
        "user-courses",
      ]);
      const previousOrderItems = queryClient.getQueryData<OrderItemsResponse>([
        "order-items",
      ]);

      // Determine the new favorite state
      let willBeFavorited = false;

      if (currentIsFavorite !== undefined) {
        willBeFavorited = !currentIsFavorite;
      } else {
        // Fallback logic if currentIsFavorite is not provided
        if (contentType === "course") {
          const currentCourse = previousCourses?.find(
            (course) => course.id === objectId
          );
          const currentOrderCourse = previousOrderItems?.courses?.find(
            (course) => course.id === objectId
          );
          const currentItem = currentCourse || currentOrderCourse;
          willBeFavorited = !currentItem?.is_favorite;
        } else if (contentType === "product") {
          const marketplaceQueries = queryClient.getQueriesData({
            queryKey: ["/shop/products"],
            exact: false,
          });

          let currentProduct = null;
          for (const [queryKey, queryData] of marketplaceQueries) {
            if (
              queryData &&
              typeof queryData === "object" &&
              "pages" in queryData
            ) {
              const pages = queryData.pages as Array<{
                results: Array<{ id: number; is_favorite: boolean }>;
              }>;

              for (const page of pages) {
                const foundProduct = page.results.find(
                  (product) => product.id === objectId
                );
                if (foundProduct) {
                  currentProduct = foundProduct;
                  break;
                }
              }
              if (currentProduct) break;
            }
          }

          if (!currentProduct) {
            const currentOrderProduct = previousOrderItems?.products?.find(
              (product) => product.id === objectId
            );
            currentProduct = currentOrderProduct;
          }

          willBeFavorited = !currentProduct?.is_favorite;
        }
      }

      // Apply optimistic updates
      // Update user-courses for courses
      if (contentType === "course" && previousCourses) {
        const optimisticCourses = previousCourses.map((course) =>
          course.id === objectId
            ? { ...course, is_favorite: willBeFavorited }
            : course
        );
        queryClient.setQueryData<UserCourse[]>(
          ["user-courses"],
          optimisticCourses
        );
      }

      // Update order-items
      if (previousOrderItems) {
        const optimisticOrderItems = { ...previousOrderItems };

        if (contentType === "course") {
          optimisticOrderItems.courses = previousOrderItems.courses?.map(
            (course) =>
              course.id === objectId
                ? { ...course, is_favorite: willBeFavorited }
                : course
          );
        } else if (contentType === "product") {
          optimisticOrderItems.products = previousOrderItems.products?.map(
            (product) =>
              product.id === objectId
                ? { ...product, is_favorite: willBeFavorited }
                : product
          );
        }

        queryClient.setQueryData<OrderItemsResponse>(
          ["order-items"],
          optimisticOrderItems
        );
      }

      // Update infinite queries for products
      if (contentType === "product") {
        const allQueries = queryClient.getQueriesData({});
        const marketplaceQueries = allQueries.filter(([queryKey]) => {
          if (!Array.isArray(queryKey) || queryKey.length === 0) return false;
          const firstKey = queryKey[0];
          return (
            typeof firstKey === "string" &&
            firstKey.startsWith("/shop/products")
          );
        });

        marketplaceQueries.forEach(([queryKey, queryData]) => {
          if (
            queryData &&
            typeof queryData === "object" &&
            "pages" in queryData
          ) {
            const pages = queryData.pages as Array<{
              results: Array<{ id: number; is_favorite: boolean }>;
            }>;
            const updatedPages = pages.map((page) => ({
              ...page,
              results: page.results.map((product) =>
                product.id === objectId
                  ? { ...product, is_favorite: willBeFavorited }
                  : product
              ),
            }));

            queryClient.setQueryData(queryKey, {
              ...queryData,
              pages: updatedPages,
            });
          }
        });
      }

      // Update infinite queries for courses
      if (contentType === "course") {
        const allQueries = queryClient.getQueriesData({});
        const courseQueries = allQueries.filter(([queryKey]) => {
          if (!Array.isArray(queryKey) || queryKey.length === 0) return false;
          const firstKey = queryKey[0];
          return (
            typeof firstKey === "string" && firstKey.startsWith("/courses/list")
          );
        });

        courseQueries.forEach(([queryKey, queryData]) => {
          if (
            queryData &&
            typeof queryData === "object" &&
            "pages" in queryData
          ) {
            const pages = queryData.pages as Array<{
              results: Array<{ id: number; is_favorite: boolean }>;
            }>;
            const updatedPages = pages.map((page) => ({
              ...page,
              results: page.results.map((course) =>
                course.id === objectId
                  ? { ...course, is_favorite: willBeFavorited }
                  : course
              ),
            }));

            queryClient.setQueryData(queryKey, {
              ...queryData,
              pages: updatedPages,
            });
          }
        });
      }

      // Update infinite queries for blog posts
      if (contentType === "post") {
        const allQueries = queryClient.getQueriesData({});
        const blogQueries = allQueries.filter(([queryKey]) => {
          if (!Array.isArray(queryKey) || queryKey.length === 0) return false;
          const firstKey = queryKey[0];
          return (
            typeof firstKey === "string" && firstKey.startsWith("/blog/list")
          );
        });

        const sessionAwareBlogQueries = allQueries.filter(([queryKey]) => {
          if (!Array.isArray(queryKey) || queryKey.length === 0) return false;
          const firstKey = queryKey[0];
          return (
            typeof firstKey === "string" &&
            firstKey.startsWith("/blog/list") &&
            queryKey.includes("session-aware")
          );
        });

        const allBlogQueries = [...blogQueries, ...sessionAwareBlogQueries];

        allBlogQueries.forEach(([queryKey, queryData]) => {
          if (
            queryData &&
            typeof queryData === "object" &&
            "pages" in queryData
          ) {
            const pages = queryData.pages as Array<{
              results: Array<{ id: number; is_favorite: boolean }>;
            }>;

            const updatedPages = pages.map((page) => ({
              ...page,
              results: page.results.map((post) => {
                if (post.id === objectId) {
                  return { ...post, is_favorite: willBeFavorited };
                }
                return post;
              }),
            }));

            queryClient.setQueryData(queryKey, {
              ...queryData,
              pages: updatedPages,
            });
          }
        });

        // Update related blogs queries
        const relatedBlogQueries = allQueries.filter(([queryKey]) => {
          if (!Array.isArray(queryKey) || queryKey.length === 0) return false;
          const firstKey = queryKey[0];
          return (
            typeof firstKey === "string" && firstKey.startsWith("/blog/related")
          );
        });

        relatedBlogQueries.forEach(([queryKey, queryData]) => {
          if (
            queryData &&
            typeof queryData === "object" &&
            "pages" in queryData
          ) {
            const pages = queryData.pages as Array<{
              results: Array<{ id: number; is_favorite: boolean }>;
            }>;

            const updatedPages = pages.map((page) => ({
              ...page,
              results: page.results.map((post) => {
                if (post.id === objectId) {
                  return { ...post, is_favorite: willBeFavorited };
                }
                return post;
              }),
            }));

            queryClient.setQueryData(queryKey, {
              ...queryData,
              pages: updatedPages,
            });
          }
        });
      }

      // Return context for rollback
      return { previousCourses, previousOrderItems, willBeFavorited };
    },

    onError: (err, { contentType, objectId }, context) => {
      // Rollback optimistic updates on error
      if (context?.previousCourses) {
        queryClient.setQueryData<UserCourse[]>(
          ["user-courses"],
          context.previousCourses
        );
      }
      if (context?.previousOrderItems) {
        queryClient.setQueryData<OrderItemsResponse>(
          ["order-items"],
          context.previousOrderItems
        );
      }

      // Rollback infinite query updates
      const willBeFavorited = context?.willBeFavorited ?? false;

      if (contentType === "product") {
        const allQueries = queryClient.getQueriesData({});
        const marketplaceQueries = allQueries.filter(([queryKey]) => {
          if (!Array.isArray(queryKey) || queryKey.length === 0) return false;
          const firstKey = queryKey[0];
          return (
            typeof firstKey === "string" &&
            firstKey.startsWith("/shop/products")
          );
        });

        marketplaceQueries.forEach(([queryKey, queryData]) => {
          if (
            queryData &&
            typeof queryData === "object" &&
            "pages" in queryData
          ) {
            const pages = queryData.pages as Array<{
              results: Array<{ id: number; is_favorite: boolean }>;
            }>;
            const revertedPages = pages.map((page) => ({
              ...page,
              results: page.results.map((product) =>
                product.id === objectId
                  ? { ...product, is_favorite: !willBeFavorited }
                  : product
              ),
            }));

            queryClient.setQueryData(queryKey, {
              ...queryData,
              pages: revertedPages,
            });
          }
        });
      }

      if (contentType === "course") {
        const allQueries = queryClient.getQueriesData({});
        const courseQueries = allQueries.filter(([queryKey]) => {
          if (!Array.isArray(queryKey) || queryKey.length === 0) return false;
          const firstKey = queryKey[0];
          return (
            typeof firstKey === "string" && firstKey.startsWith("/courses/list")
          );
        });

        courseQueries.forEach(([queryKey, queryData]) => {
          if (
            queryData &&
            typeof queryData === "object" &&
            "pages" in queryData
          ) {
            const pages = queryData.pages as Array<{
              results: Array<{ id: number; is_favorite: boolean }>;
            }>;
            const revertedPages = pages.map((page) => ({
              ...page,
              results: page.results.map((course) =>
                course.id === objectId
                  ? { ...course, is_favorite: !willBeFavorited }
                  : course
              ),
            }));

            queryClient.setQueryData(queryKey, {
              ...queryData,
              pages: revertedPages,
            });
          }
        });
      }

      if (contentType === "post") {
        const allQueries = queryClient.getQueriesData({});
        const blogQueries = allQueries.filter(([queryKey]) => {
          if (!Array.isArray(queryKey) || queryKey.length === 0) return false;
          const firstKey = queryKey[0];
          return (
            typeof firstKey === "string" && firstKey.startsWith("/blog/list")
          );
        });

        const sessionAwareBlogQueries = allQueries.filter(([queryKey]) => {
          if (!Array.isArray(queryKey) || queryKey.length === 0) return false;
          const firstKey = queryKey[0];
          return (
            typeof firstKey === "string" &&
            firstKey.startsWith("/blog/list") &&
            queryKey.includes("session-aware")
          );
        });

        const allBlogQueries = [...blogQueries, ...sessionAwareBlogQueries];

        allBlogQueries.forEach(([queryKey, queryData]) => {
          if (
            queryData &&
            typeof queryData === "object" &&
            "pages" in queryData
          ) {
            const pages = queryData.pages as Array<{
              results: Array<{ id: number; is_favorite: boolean }>;
            }>;

            const revertedPages = pages.map((page) => ({
              ...page,
              results: page.results.map((post) => {
                if (post.id === objectId) {
                  return { ...post, is_favorite: !willBeFavorited };
                }
                return post;
              }),
            }));

            queryClient.setQueryData(queryKey, {
              ...queryData,
              pages: revertedPages,
            });
          }
        });

        // Rollback related blogs queries
        const relatedBlogQueries = allQueries.filter(([queryKey]) => {
          if (!Array.isArray(queryKey) || queryKey.length === 0) return false;
          const firstKey = queryKey[0];
          return (
            typeof firstKey === "string" && firstKey.startsWith("/blog/related")
          );
        });

        relatedBlogQueries.forEach(([queryKey, queryData]) => {
          if (
            queryData &&
            typeof queryData === "object" &&
            "pages" in queryData
          ) {
            const pages = queryData.pages as Array<{
              results: Array<{ id: number; is_favorite: boolean }>;
            }>;

            const revertedPages = pages.map((page) => ({
              ...page,
              results: page.results.map((post) => {
                if (post.id === objectId) {
                  return { ...post, is_favorite: !willBeFavorited };
                }
                return post;
              }),
            }));

            queryClient.setQueryData(queryKey, {
              ...queryData,
              pages: revertedPages,
            });
          }
        });
      }

      // Show error toast
      toast.error(err.message || "خطا در بروزرسانی علاقه‌مندی");
    },

    onSuccess: (data, { contentType, objectId }, context) => {
      // Show success toast
      const action = context?.willBeFavorited
        ? "به علاقه‌مندی‌ها اضافه شد"
        : "از علاقه‌مندی‌ها حذف شد";
      toast.success(action);

      // Update cache with confirmed server state
      const willBeFavorited = context?.willBeFavorited ?? false;

      if (contentType === "post") {
        // Update blog queries with confirmed server state
        const allQueries = queryClient.getQueriesData({});
        const blogQueries = allQueries.filter(([queryKey]) => {
          if (!Array.isArray(queryKey) || queryKey.length === 0) return false;
          const firstKey = queryKey[0];
          return (
            typeof firstKey === "string" && firstKey.startsWith("/blog/list")
          );
        });

        blogQueries.forEach(([queryKey, queryData]) => {
          if (
            queryData &&
            typeof queryData === "object" &&
            "pages" in queryData
          ) {
            const pages = queryData.pages as Array<{
              results: Array<{ id: number; is_favorite: boolean }>;
            }>;
            const updatedPages = pages.map((page) => ({
              ...page,
              results: page.results.map((post) =>
                post.id === objectId
                  ? { ...post, is_favorite: willBeFavorited }
                  : post
              ),
            }));

            queryClient.setQueryData(queryKey, {
              ...queryData,
              pages: updatedPages,
            });
          }
        });

        // Update related blogs queries
        const relatedBlogQueries = allQueries.filter(([queryKey]) => {
          if (!Array.isArray(queryKey) || queryKey.length === 0) return false;
          const firstKey = queryKey[0];
          return (
            typeof firstKey === "string" && firstKey.startsWith("/blog/related")
          );
        });

        relatedBlogQueries.forEach(([queryKey, queryData]) => {
          if (
            queryData &&
            typeof queryData === "object" &&
            "pages" in queryData
          ) {
            const pages = queryData.pages as Array<{
              results: Array<{ id: number; is_favorite: boolean }>;
            }>;
            const updatedPages = pages.map((page) => ({
              ...page,
              results: page.results.map((post) =>
                post.id === objectId
                  ? { ...post, is_favorite: willBeFavorited }
                  : post
              ),
            }));

            queryClient.setQueryData(queryKey, {
              ...queryData,
              pages: updatedPages,
            });
          }
        });

        // Revalidate blog pages and tags
        revalidatePathClient("/blogs");
        revalidatePathClient("/blogs/[...params]");
        revalidateTagClient("blogs-list");
      } else if (contentType === "course") {
        // Update course queries with confirmed server state
        const allQueries = queryClient.getQueriesData({});
        const courseQueries = allQueries.filter(([queryKey]) => {
          if (!Array.isArray(queryKey) || queryKey.length === 0) return false;
          const firstKey = queryKey[0];
          return (
            typeof firstKey === "string" && firstKey.startsWith("/courses/list")
          );
        });

        courseQueries.forEach(([queryKey, queryData]) => {
          if (
            queryData &&
            typeof queryData === "object" &&
            "pages" in queryData
          ) {
            const pages = queryData.pages as Array<{
              results: Array<{ id: number; is_favorite: boolean }>;
            }>;
            const updatedPages = pages.map((page) => ({
              ...page,
              results: page.results.map((course) =>
                course.id === objectId
                  ? { ...course, is_favorite: willBeFavorited }
                  : course
              ),
            }));

            queryClient.setQueryData(queryKey, {
              ...queryData,
              pages: updatedPages,
            });
          }
        });

        // Revalidate course pages
        revalidatePathClient("/courses");
        revalidatePathClient("/courses/[...params]");
        queryClient.invalidateQueries({ queryKey: ["courses"] });
        queryClient.invalidateQueries({
          queryKey: ["/courses/detail"],
          exact: false,
        });
      } else if (contentType === "product") {
        // Update marketplace queries with confirmed server state
        const allQueries = queryClient.getQueriesData({});
        const marketplaceQueries = allQueries.filter(([queryKey]) => {
          if (!Array.isArray(queryKey) || queryKey.length === 0) return false;
          const firstKey = queryKey[0];
          return (
            typeof firstKey === "string" &&
            firstKey.startsWith("/shop/products")
          );
        });

        marketplaceQueries.forEach(([queryKey, queryData]) => {
          if (
            queryData &&
            typeof queryData === "object" &&
            "pages" in queryData
          ) {
            const pages = queryData.pages as Array<{
              results: Array<{ id: number; is_favorite: boolean }>;
            }>;
            const updatedPages = pages.map((page) => ({
              ...page,
              results: page.results.map((product) =>
                product.id === objectId
                  ? { ...product, is_favorite: willBeFavorited }
                  : product
              ),
            }));

            queryClient.setQueryData(queryKey, {
              ...queryData,
              pages: updatedPages,
            });
          }
        });

        // Revalidate marketplace pages
        revalidatePathClient("/marketplace");
        revalidatePathClient("/marketplace/[...params]");
        queryClient.invalidateQueries({ queryKey: ["products"] });
      }
    },

    onSettled: (data, error, { contentType }) => {
      // No additional actions needed on settled since we handle success and error cases separately
      // The optimistic updates are reverted in onError, and cache is updated in onSuccess
    },
  });
}
