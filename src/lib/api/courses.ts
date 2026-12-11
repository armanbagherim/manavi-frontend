import { getSessionId } from "@/lib/client-cookies";
import { UserCourse } from "@/types/user-courses";
import { LearningPath } from "@/types/course";

const BASE_URL = process.env.NEXT_PUBLIC_API_V1 || process.env.API_V1!;

export interface ToggleFavoriteRequest {
  course_id: number;
}

export interface ToggleFavoriteResponse {
  success: boolean;
  message: string;
  is_favorite: boolean;
}

export async function toggleCourseFavorite(
  courseId: number,
  accessToken?: string
): Promise<ToggleFavoriteResponse> {
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };

  // Only add Authorization header if accessToken is provided
  if (accessToken) {
    headers.Authorization = `Bearer ${accessToken}`;
  }

  // Add session ID if available
  const sessionId = getSessionId();
  if (sessionId) {
    headers["x-session-id"] = sessionId;
  }

  const response = await fetch(`${BASE_URL}/courses/favorites/`, {
    method: "POST",
    headers,
    body: JSON.stringify({ course_id: courseId }),
  });

  if (!response.ok) {
    let errorMessage = "خطا در بروزرسانی علاقه‌مندی";

    try {
      const errorData = await response.json();
      if (errorData.message) {
        errorMessage = errorData.message;
      } else if (errorData.detail) {
        errorMessage = errorData.detail;
      }
    } catch {
      // If we can't parse the error response, use status text
    }

    throw new Error(errorMessage);
  }

  return response.json();
}

export interface MarkEpisodeWatchedResponse {
  success: boolean;
  message: string;
  is_watched: boolean;
}

export async function markEpisodeWatched(
  episodeId: number,
  accessToken?: string
): Promise<MarkEpisodeWatchedResponse> {
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };

  // Only add Authorization header if accessToken is provided
  if (accessToken) {
    headers.Authorization = `Bearer ${accessToken}`;
  }

  // Add session ID if available
  const sessionId = getSessionId();
  if (sessionId) {
    headers["x-session-id"] = sessionId;
  }

  const response = await fetch(
    `${BASE_URL}/courses/episode/${episodeId}/watch/`,
    {
      method: "PATCH",
      headers,
    }
  );

  if (!response.ok) {
    let errorMessage = "خطا در بروزرسانی وضعیت مشاهده";

    try {
      const errorData = await response.json();
      if (errorData.message) {
        errorMessage = errorData.message;
      } else if (errorData.detail) {
        errorMessage = errorData.detail;
      }
    } catch {
      // If we can't parse the error response, use status text
    }

    throw new Error(errorMessage);
  }

  return response.json();
}

export async function fetchUserCoursesServer(
  accessToken?: string
): Promise<UserCourse[]> {
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };

  // Only add Authorization header if accessToken is provided
  if (accessToken) {
    headers.Authorization = `Bearer ${accessToken}`;
  }

  const response = await fetch(`${BASE_URL}/account/profile/courses/`, {
    headers,
    cache: "no-store", // Disable caching for fresh data
  });

  if (!response.ok) {
    throw new Error("Failed to fetch user courses");
  }

  return response.json();
}

// ---------- Learning paths ----------

export async function getLearningPaths(): Promise<LearningPath[]> {
  const response = await fetch(`${BASE_URL}/courses/paths/`, {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("خطا در بارگذاری مسیرهای یادگیری");
  }

  const data = await response.json();
  if (Array.isArray(data)) return data;
  if (data && Array.isArray(data.results)) return data.results;
  return [];
}

export async function getLearningPathBySlug(
  slug: string
): Promise<LearningPath | null> {
  const response = await fetch(
    `${BASE_URL}/courses/paths/${encodeURIComponent(slug)}/`,
    { cache: "no-store" }
  );

  if (response.status === 404) return null;
  if (!response.ok) {
    throw new Error("خطا در بارگذاری مسیر یادگیری");
  }

  return response.json();
}

// ---------- Episode download ----------

/**
 * Downloads an episode through the protected backend endpoint. The endpoint
 * requires a Bearer token, so a plain <a href> cannot be used.
 */
export async function downloadEpisodeFile(
  episodeId: number,
  accessToken?: string,
  fallbackFileName?: string
): Promise<void> {
  const headers: Record<string, string> = {};
  if (accessToken) {
    headers.Authorization = `Bearer ${accessToken}`;
  }
  const sessionId = getSessionId();
  if (sessionId) {
    headers["x-session-id"] = sessionId;
  }

  const response = await fetch(
    `${BASE_URL}/courses/episodes/${episodeId}/download/`,
    { headers }
  );

  if (!response.ok) {
    let message = "خطا در دانلود جلسه";
    try {
      const errorData = await response.json();
      if (errorData?.detail) message = errorData.detail;
      else if (errorData?.message) message = errorData.message;
      else if (errorData?.error) message = errorData.error;
    } catch {
      // Keep the fallback message when the error body is not JSON.
    }
    throw new Error(message);
  }

  const blob = await response.blob();
  const disposition = response.headers.get("content-disposition") || "";
  const utf8Match = disposition.match(/filename\*=UTF-8''([^;]+)/i);
  const plainMatch = disposition.match(/filename="?([^";]+)"?/i);
  let fileName = fallbackFileName || `episode-${episodeId}`;
  try {
    if (utf8Match?.[1]) fileName = decodeURIComponent(utf8Match[1]);
    else if (plainMatch?.[1]) fileName = plainMatch[1].trim();
  } catch {
    // Invalid encoding – keep the fallback file name.
  }

  const objectUrl = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = objectUrl;
  anchor.download = fileName;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  window.setTimeout(() => URL.revokeObjectURL(objectUrl), 1000);
}
