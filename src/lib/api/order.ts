import {
  OrderPreviewRequest,
  OrderPreviewResponse,
  OrderCreateRequest,
  OrderCreateResponse,
  OrderItemsResponse,
} from "@/types/order";
import { getSessionId } from "@/lib/client-cookies";

const BASE_URL = process.env.NEXT_PUBLIC_API_V1 || process.env.API_V1!;

export const fetchOrderPreview = async (
  request: OrderPreviewRequest,
  accessToken?: string
): Promise<OrderPreviewResponse> => {
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };

  if (accessToken) {
    headers.Authorization = `Bearer ${accessToken}`;
  }

  // Add session ID if available
  const sessionId = getSessionId();
  if (sessionId) {
    headers["x-session-id"] = sessionId;
  }

  const response = await fetch(`${BASE_URL}/order/preview/`, {
    method: "POST",
    headers,
    body: JSON.stringify(request),
  });

  if (!response.ok) {
    let errorMessage = "خطا در بروزرسانی اطلاعات سفارش";
    let fieldErrors: Record<string, string[]> = {};

    try {
      const errorData = await response.json();

      // Handle field-specific errors (e.g., {"discount_code": ["کد تخفیف نامعتبر یا منقضی شده است."]})
      if (errorData && typeof errorData === "object") {
        // Check if it's a field-specific error object
        const hasFieldErrors = Object.keys(errorData).some(
          (key) => Array.isArray(errorData[key]) && errorData[key].length > 0
        );

        if (hasFieldErrors) {
          fieldErrors = errorData;
          // Get the first error from the first field
          const firstField = Object.keys(errorData)[0];
          const firstError = errorData[firstField][0];
          errorMessage = firstError;
        } else if (errorData.message) {
          errorMessage = errorData.message;
        } else if (errorData.detail) {
          errorMessage = errorData.detail;
        }
      }
    } catch {
      // If we can't parse the error response, use status text
      if (response.status === 400) {
        errorMessage = "اطلاعات ارسالی نامعتبر است";
      } else if (response.status === 401) {
        errorMessage = "لطفاً دوباره وارد شوید";
      } else if (response.status === 403) {
        errorMessage = "شما مجوز انجام این عملیات را ندارید";
      } else if (response.status === 404) {
        errorMessage = "سفارش یافت نشد";
      } else if (response.status >= 500) {
        errorMessage = "خطا در ارتباط با سرور";
      }
    }

    // Create a custom error object that includes both message and field errors
    const error = new Error(errorMessage) as Error & {
      fieldErrors?: Record<string, string[]>;
    };
    error.fieldErrors = fieldErrors;
    throw error;
  }

  return response.json();
};

export const createOrder = async (
  request: OrderCreateRequest,
  accessToken?: string
): Promise<OrderCreateResponse> => {
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };

  if (accessToken) {
    headers.Authorization = `Bearer ${accessToken}`;
  }

  // Add session ID if available
  const sessionId = getSessionId();
  if (sessionId) {
    headers["x-session-id"] = sessionId;
  }

  const response = await fetch(`${BASE_URL}/order/create/`, {
    method: "POST",
    headers,
    body: JSON.stringify(request),
  });

  if (!response.ok) {
    let errorMessage = "خطا در ایجاد سفارش";
    let fieldErrors: Record<string, string[]> = {};

    try {
      const errorData = await response.json();

      // Handle field-specific errors
      if (errorData && typeof errorData === "object") {
        // Check if it's a field-specific error object
        const hasFieldErrors = Object.keys(errorData).some(
          (key) => Array.isArray(errorData[key]) && errorData[key].length > 0
        );

        if (hasFieldErrors) {
          fieldErrors = errorData;
          // Get the first error from the first field
          const firstField = Object.keys(errorData)[0];
          const firstError = errorData[firstField][0];
          errorMessage = firstError;
        } else if (errorData.message) {
          errorMessage = errorData.message;
        } else if (errorData.detail) {
          errorMessage = errorData.detail;
        }
      }
    } catch {
      // If we can't parse the error response, use status text
      if (response.status === 400) {
        errorMessage = "اطلاعات ارسالی نامعتبر است";
      } else if (response.status === 401) {
        errorMessage = "لطفاً دوباره وارد شوید";
      } else if (response.status === 403) {
        errorMessage = "شما مجوز انجام این عملیات را ندارید";
      } else if (response.status === 404) {
        errorMessage = "سفارش یافت نشد";
      } else if (response.status >= 500) {
        errorMessage = "خطا در ارتباط با سرور";
      }
    }

    // Create a custom error object that includes both message and field errors
    const error = new Error(errorMessage) as Error & {
      fieldErrors?: Record<string, string[]>;
    };
    error.fieldErrors = fieldErrors;
    throw error;
  }

  return response.json();
};

export const fetchOrderItems = async (
  accessToken?: string
): Promise<OrderItemsResponse> => {
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };

  if (accessToken) {
    headers.Authorization = `Bearer ${accessToken}`;
  }

  // Add session ID if available
  const sessionId = getSessionId();
  if (sessionId) {
    headers["x-session-id"] = sessionId;
  }

  const response = await fetch(`${BASE_URL}/account/profile/order-items/`, {
    method: "GET",
    headers,
  });

  if (!response.ok) {
    let errorMessage = "خطا در بارگذاری سفارشات";

    try {
      const errorData = await response.json();
      if (errorData.message) {
        errorMessage = errorData.message;
      } else if (errorData.detail) {
        errorMessage = errorData.detail;
      }
    } catch {
      if (response.status === 401) {
        errorMessage = "لطفاً دوباره وارد شوید";
      } else if (response.status === 403) {
        errorMessage = "شما مجوز انجام این عملیات را ندارید";
      } else if (response.status >= 500) {
        errorMessage = "خطا در ارتباط با سرور";
      }
    }

    throw new Error(errorMessage);
  }

  return response.json();
};

// Server-side version for use in Server Components
export const fetchOrderItemsServer = async (
  accessToken: string
): Promise<OrderItemsResponse> => {
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    Authorization: `Bearer ${accessToken}`,
  };

  const response = await fetch(`${BASE_URL}/account/profile/order-items/`, {
    method: "GET",
    headers,
  });

  if (!response.ok) {
    let errorMessage = "خطا در بارگذاری سفارشات";

    try {
      const errorData = await response.json();
      if (errorData.message) {
        errorMessage = errorData.message;
      } else if (errorData.detail) {
        errorMessage = errorData.detail;
      }
    } catch {
      if (response.status === 401) {
        errorMessage = "لطفاً دوباره وارد شوید";
      } else if (response.status === 403) {
        errorMessage = "شما مجوز انجام این عملیات را ندارید";
      } else if (response.status >= 500) {
        errorMessage = "خطا در ارتباط با سرور";
      }
    }

    throw new Error(errorMessage);
  }

  return response.json();
};
