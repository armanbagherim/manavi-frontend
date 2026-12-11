"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import {
  NotificationMessage,
  NotificationResponse,
} from "../_data/notifications";
import { NotificationItem } from "./notification-item";
import { useSession } from "next-auth/react";
import { usePaginatedData } from "@/hooks/use-infinite-fetch";
import { LoadingState } from "@/components/shared/loading-state";
import { NotificationListSkeleton } from "./notification-skeleton";
import { revalidatePathClient } from "@/app/(website)/actions";
import { useQueryClient } from "@tanstack/react-query";

interface NotificationListProps {
  initialData: NotificationResponse;
}

export function NotificationList({ initialData }: NotificationListProps) {
  const router = useRouter();
  const session = useSession();
  const queryClient = useQueryClient();
  const [markingAsSeen, setMarkingAsSeen] = useState<number | null>(null);

  const {
    items: messages,
    ref,
    isFetchingNextPage,
    hasNextPage,
    isLoading,
    isError,
    refetch,
  } = usePaginatedData<NotificationMessage>(
    `${process.env.NEXT_PUBLIC_API_V1}/messaging/is-app-messages/`,
    initialData,
    {
      headers: {
        "Content-Type": "application/json",
        ...(session.data?.accessToken && {
          Authorization: `Bearer ${session.data.accessToken}`,
        }),
      },
    },
    session.status
  );

  const handleMarkAsSeen = async (messageId: number) => {
    if (markingAsSeen === messageId) return; // Prevent double clicks

    setMarkingAsSeen(messageId);
    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_V1}/messaging/is-app-messages/${messageId}/seen/`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${session.data?.accessToken}`,
          },
          body: JSON.stringify({}),
        }
      );

      if (response.ok) {
        // Invalidate React Query cache to trigger refetch
        // The query key is constructed as initialPath.replace(BASE_URL, "")
        await queryClient.invalidateQueries({
          predicate: (query) => {
            const queryKey = query.queryKey[0];
            return (
              typeof queryKey === "string" &&
              queryKey.startsWith("/messaging/is-app-messages")
            );
          },
        });

        // Also trigger a manual refetch to ensure immediate update
        await refetch();

        // Also revalidate the server-side cache
        await revalidatePathClient("/profile");
        await revalidatePathClient("/profile/notifications");
      }
    } catch (error) {
      console.error("Error marking message as seen:", error);
    } finally {
      setMarkingAsSeen(null);
    }
  };

  if (isLoading) {
    return <NotificationListSkeleton />;
  }

  if (isError) {
    return (
      <div className="text-center py-12">
        <div className="text-red-500 text-lg mb-4">
          خطا در بارگذاری اعلان‌ها
        </div>
        <button
          onClick={() => refetch()}
          className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
        >
          تلاش مجدد
        </button>
      </div>
    );
  }

  if (messages.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-gray-500 text-lg">هیچ اعلانی یافت نشد</div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {messages.map((message) => (
        <NotificationItem
          key={message.id}
          message={message}
          onMarkAsSeen={handleMarkAsSeen}
          isMarkingAsSeen={markingAsSeen === message.id}
        />
      ))}

      {/* Infinite scroll trigger */}
      {hasNextPage && (
        <div ref={ref} className="py-4">
          {isFetchingNextPage && (
            <div className="text-center">
              <div className="flex items-center justify-center gap-2">
                <div className="w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
                <span className="text-gray-600 text-sm">
                  در حال بارگذاری...
                </span>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
