import { getSessionId } from "@/lib/client-cookies";

const BASE_URL = process.env.NEXT_PUBLIC_API_V1 || process.env.API_V1!;

export type ContentType = "course" | "post" | "product";

export interface ToggleFavoriteRequest {
  content_type: ContentType;
  object_id: number;
}

export interface ToggleFavoriteResponse {
  success: boolean;
  message: string;
  is_favorite: boolean;
}

export interface FavoritePost {
  id: number;
  title: string;
  sub_title: string;
  slug: string;
  image: string;
  published_date: string;
}

export interface FavoriteProduct {
  id: number;
  title: string;
  sub_title: string;
  slug: string;
  image: string;
  price: number;
  has_bought: boolean;
  order_status: number;
  type: "digital" | "physical";
  quantity: number;
}

export interface FavoriteCourse {
  id: number;
  title: string;
  sub_title: string;
  slug: string;
  image: string;
  price: number;
  is_watched: boolean;
  has_bought: boolean;
}

export interface FavoritesResponse {
  post: FavoritePost[];
  product: FavoriteProduct[];
  course: FavoriteCourse[];
}

export async function getFavorites(accessToken?: string): Promise<FavoritesResponse> {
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

  const response = await fetch(`${BASE_URL}/account/profile/favorites/`, {
    method: "GET",
    headers,
  });

  if (!response.ok) {
    let errorMessage = "خطا در دریافت علاقه‌مندی‌ها";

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

export async function toggleFavorite(
  contentType: ContentType,
  objectId: number,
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

  const response = await fetch(`${BASE_URL}/base/favorite/`, {
    method: "POST",
    headers,
    body: JSON.stringify({
      content_type: contentType,
      object_id: objectId,
    }),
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
