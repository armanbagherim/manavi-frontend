import {
  PaymentHistoryResponse,
  PaymentMethodsResponse,
} from "@/types/payment";

const BASE_URL = process.env.NEXT_PUBLIC_API_V1 || process.env.API_V1!;

export const fetchPaymentMethods =
  async (): Promise<PaymentMethodsResponse> => {
    const response = await fetch(`${BASE_URL}/order/payment-methods/`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    });

    if (!response.ok) {
      throw new Error("Failed to fetch payment methods");
    }

    return response.json();
  };

/** Server-side payment history for the profile page. */
export const fetchPaymentHistoryServer = async (
  accessToken: string
): Promise<PaymentHistoryResponse> => {
  const response = await fetch(`${BASE_URL}/account/profile/payment-history/`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${accessToken}`,
    },
    cache: "no-store",
  });

  if (!response.ok) {
    let errorMessage = "خطا در بارگذاری سوابق پرداخت";
    try {
      const errorData = await response.json();
      if (errorData?.message) errorMessage = errorData.message;
      else if (errorData?.detail) errorMessage = errorData.detail;
    } catch {
      if (response.status === 401) errorMessage = "لطفاً دوباره وارد شوید";
      else if (response.status >= 500) errorMessage = "خطا در ارتباط با سرور";
    }
    throw new Error(errorMessage);
  }

  const data = await response.json();
  if (Array.isArray(data)) return data;
  if (data && Array.isArray(data.results)) return data.results;
  return [];
};
