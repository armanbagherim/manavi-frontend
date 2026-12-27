import type { GratitudePost } from "@/types/community";
import { safeGratitudePost } from "@/lib/public-name";

const BASE_URL = process.env.NEXT_PUBLIC_API_V1 || process.env.API_V1!;

/** GET account/profile/session-attendance/ */
export interface SessionAttendance {
  session_id: number;
  title: string;
  schedule_day: number | null;
  schedule_time: string | null;
  status: string;
  attended_at: string | null;
}

/** Community serializer output plus the optional fields added for the wall. */
export type MyGratitudePost = GratitudePost & {
  category?: string;
  is_anonymous?: boolean;
  display_name?: string | null;
  likes_count?: number;
  dislikes_count?: number;
  reposts_count?: number;
  replies_count?: number;
  my_reaction?: string | null;
};

async function fetchProfileList<T>(
  path: string,
  accessToken: string,
  fallbackMessage: string
): Promise<T[]> {
  const response = await fetch(`${BASE_URL}${path}`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${accessToken}`,
    },
    cache: "no-store",
  });

  if (!response.ok) {
    let message = fallbackMessage;
    try {
      const data = await response.json();
      if (data?.message) message = data.message;
      else if (data?.detail) message = data.detail;
    } catch {
      if (response.status === 401) message = "لطفاً دوباره وارد شوید";
      else if (response.status >= 500) message = "خطا در ارتباط با سرور";
    }
    throw new Error(message);
  }

  const data = await response.json();
  if (Array.isArray(data)) return data;
  if (data && Array.isArray(data.results)) return data.results;
  return [];
}

export const fetchMyGratitudePosts = (accessToken: string) =>
  fetchProfileList<MyGratitudePost>(
    "/account/profile/gratitude-posts/",
    accessToken,
    "خطا در بارگذاری یادداشت‌های سپاسگزاری"
  ).then(posts => posts.map(safeGratitudePost));

export const fetchMySessionAttendance = (accessToken: string) =>
  fetchProfileList<SessionAttendance>(
    "/account/profile/session-attendance/",
    accessToken,
    "خطا در بارگذاری سوابق حضور"
  );
