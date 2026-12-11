import { auth } from "@/auth";

export interface NotificationMessage {
  id: number;
  title: string;
  content: string;
  created_at: string;
  is_seen: boolean;
  event_type: number;
  event_data: string;
}

export interface NotificationResponse {
  unseen_count: number;
  count: number;
  next: string | null;
  previous: string | null;
  results: NotificationMessage[];
}

export async function getNotifications(
  page: number = 1
): Promise<NotificationResponse> {
  try {
    const session = await auth();
    const headers: Record<string, string> = {
      "Content-Type": "application/json",
    };
    if (session?.accessToken) {
      headers["Authorization"] = `Bearer ${session.accessToken}`;
    }

    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_V1}/messaging/is-app-messages/?page=${page}`,
      {
        method: "GET",
        headers,
        cache: "no-store",
      }
    );

    if (!response.ok) {
      throw new Error("Failed to fetch notifications");
    }

    return await response.json();
  } catch (error) {
    console.error("Error fetching notifications:", error);
    return {
      unseen_count: 0,
      count: 0,
      next: null,
      previous: null,
      results: [],
    };
  }
}

export async function markMessageAsSeen(messageId: number): Promise<boolean> {
  try {
    const session = await auth();
    const headers: Record<string, string> = {
      "Content-Type": "application/json",
    };
    if (session?.accessToken) {
      headers["Authorization"] = `Bearer ${session.accessToken}`;
    }

    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_V1}/messaging/is-app-message/${messageId}/seen/`,
      {
        method: "POST",
        headers,
        body: JSON.stringify({}),
      }
    );

    return response.ok;
  } catch (error) {
    console.error("Error marking message as seen:", error);
    return false;
  }
}
