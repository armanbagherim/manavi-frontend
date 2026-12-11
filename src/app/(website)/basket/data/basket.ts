import { BasketResponse } from "@/types/basket";
import { getSessionId } from "@/lib/client-cookies";

const NEXT_PUBLIC_API_V1 = process.env.NEXT_PUBLIC_API_V1;

if (!NEXT_PUBLIC_API_V1) {
  throw new Error("NEXT_PUBLIC_API_V1 environment variable is not defined");
}

// Product basket request interface
export interface AddProductToBasketRequest {
  product_id: number;
  quantity: number;
  action: "add" | "subtract";
}

// Course basket request interface
export interface AddCourseToBasketRequest {
  course_id: number;
  action: "add" | "subtract";
}

// Union type for basket requests
export type AddToBasketRequest =
  | { type: "product"; data: AddProductToBasketRequest }
  | { type: "course"; data: AddCourseToBasketRequest };

export interface AddToBasketResponse {
  success: boolean;
  message: string;
  basket?: BasketResponse;
}

export interface AddToBasketError {
  product_id?: string[];
  course_id?: string[];
  quantity?: string[];
  action?: string[];
}

/**
 * Fetch basket data from API
 */
export async function getBasketData(
  accessToken?: string
): Promise<BasketResponse> {
  try {
    const headers: Record<string, string> = {
      "Content-Type": "application/json",
    };

    // Only add Authorization header if accessToken is provided
    if (accessToken) {
      headers.Authorization = `Bearer ${accessToken}`;
    }

    // Add session ID only if user doesn't have accessToken
    if (!accessToken) {
      // For server-side, we need to get the session ID from cookies
      if (typeof window === "undefined") {
        const { cookies } = await import("next/headers");
        const cookieStore = await cookies();
        const sessionId = cookieStore.get("x-session-id")?.value;
        if (sessionId) {
          headers["x-session-id"] = sessionId;
        }
      } else {
        // Client-side fallback
        const sessionId = getSessionId();
        if (sessionId) {
          headers["x-session-id"] = sessionId;
        }
      }
    }

    const response = await fetch(`${NEXT_PUBLIC_API_V1}/order/basket/`, {
      method: "GET",
      headers,
    });

    if (!response.ok) {
      if (response.status === 401) {
        // For anonymous users, this might be expected, so we don't throw an error
        // Instead, we return an empty basket
        return {
          id: 0,
          items_count: 0,
          total_items: 0,
          total_price: 0,
          total_original_price: 0,
          total_discount: 0,
          courses: [],
          products: [],
          created_at: new Date().toISOString(),
        };
      }
      if (response.status === 404) {
        throw new Error("BASKET_NOT_FOUND");
      }
      throw new Error(`API_ERROR_${response.status}`);
    }

    const data: BasketResponse = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching basket data:", error);
    throw error;
  }
}

/**
 * Client-side function to fetch basket data
 */
export async function fetchBasketData(
  accessToken?: string
): Promise<BasketResponse> {
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };

  // Only add Authorization header if accessToken is provided
  if (accessToken) {
    headers.Authorization = `Bearer ${accessToken}`;
  }

  // Add session ID only if user doesn't have accessToken
  const sessionId = getSessionId();
  if (sessionId) {
    headers["x-session-id"] = sessionId;
  }

  const response = await fetch(`${NEXT_PUBLIC_API_V1}/order/basket/`, {
    method: "GET",
    headers,
  });

  if (!response.ok) {
    if (response.status === 401) {
      // For anonymous users, this might be expected, so we don't throw an error
      // Instead, we return an empty basket
      return {
        id: 0,
        items_count: 0,
        total_items: 0,
        total_price: 0,
        total_original_price: 0,
        total_discount: 0,
        courses: [],
        products: [],
        created_at: new Date().toISOString(),
      };
    }
    if (response.status === 404) {
      throw new Error("BASKET_NOT_FOUND");
    }
    throw new Error(`API_ERROR_${response.status}`);
  }

  return response.json();
}

/**
 * Add or subtract item from basket
 */
export async function addToBasket(
  request: AddToBasketRequest,
  accessToken?: string
): Promise<AddToBasketResponse> {
  let url: string;
  let body;

  if (request.type === "product") {
    url = `${NEXT_PUBLIC_API_V1}/shop/basket/add/`;
    body = request.data;
  } else {
    url = `${NEXT_PUBLIC_API_V1}/courses/basket/add/`;
    body = request.data;
  }

  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };

  // Only add Authorization header if accessToken is provided
  if (accessToken) {
    headers.Authorization = `Bearer ${accessToken}`;
  }

  // Add session ID only if user doesn't have accessToken
  const sessionId = getSessionId();
  if (sessionId) {
    headers["x-session-id"] = sessionId;
  }

  const response = await fetch(url, {
    method: "POST",
    headers,
    body: JSON.stringify(body),
  });

  if (!response.ok) {
    if (response.status === 401) {
      // For anonymous users, this might be expected
      // We could either throw an error or handle it gracefully
      throw new Error(
        "برای افزودن به سبد خرید، لطفاً وارد حساب کاربری خود شوید"
      );
    }
    if (response.status === 400) {
      const errorData: AddToBasketError = await response.json();

      // Extract the first error message from the response
      const errorMessages = Object.values(errorData).flat().filter(Boolean);
      const errorMessage = errorMessages[0] || "خطا در افزودن به سبد خرید";

      throw new Error(errorMessage);
    }
    throw new Error(`API_ERROR_${response.status}`);
  }

  return response.json();
}
