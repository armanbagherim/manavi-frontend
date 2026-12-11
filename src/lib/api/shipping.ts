import { ShippingMethodsResponse } from "@/types/shipping";

const BASE_URL = process.env.NEXT_PUBLIC_API_V1 || process.env.API_V1!;

export const fetchShippingMethods =
  async (): Promise<ShippingMethodsResponse> => {
    const response = await fetch(`${BASE_URL}/order/shipping-methods/`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    });

    if (!response.ok) {
      throw new Error("Failed to fetch shipping methods");
    }

    return response.json();
  };
