"use server";

import { PaymentFormValues } from "./_components/payment-form-context";
import { fetchProvinces, fetchCities } from "@/lib/api/location";
import { fetchShippingMethods } from "@/lib/api/shipping";
import { fetchPaymentMethods } from "@/lib/api/payment";
import { createOrder } from "@/lib/api/order";
import {
  PaginatedProvinceResponse,
  PaginatedCityResponse,
} from "@/types/location";
import { ShippingMethodsResponse } from "@/types/shipping";
import { PaymentMethodsResponse } from "@/types/payment";
import { OrderCreateRequest, OrderCreateResponse } from "@/types/order";
import { BasketResponse } from "@/types/basket";

export async function submitPayment(
  data: PaymentFormValues,
  basketData?: BasketResponse,
  accessToken?: string
): Promise<{ success: boolean; data?: OrderCreateResponse; error?: string }> {
  try {
    // Determine if the order contains physical items
    const hasPhysicalItems =
      basketData?.products.some((item) => item.item_type === "physical") ||
      basketData?.courses.some((item) => item.item_type === "physical");

    // Prepare the order creation request
    const orderRequest: OrderCreateRequest = {
      discount_code: data.discountCode || undefined,
      notes: data.description || undefined,
      payment_method: data.paymentGateway,
      shipping: hasPhysicalItems ? parseInt(data.shippingMethod || "1") : 1, // Use default shipping for digital orders
    };

    // Add shipping information only for physical items
    if (hasPhysicalItems) {
      orderRequest.shipping_full_name = data.fullName;
      orderRequest.shipping_phone_number = data.mobile;
      orderRequest.shipping_email = data.email || undefined;
      orderRequest.shipping_province = data.province
        ? parseInt(data.province)
        : undefined;
      orderRequest.shipping_city = data.city ? parseInt(data.city) : undefined;
      orderRequest.shipping_address_text = data.address;
      orderRequest.shipping_postal_code = data.postalCode;
    }

    // Call the order creation API
    const response = await createOrder(orderRequest, accessToken);

    return {
      success: true,
      data: response,
    };
  } catch (error) {
    console.error("Payment submission error:", error);

    let errorMessage = "خطا در پرداخت";
    if (error instanceof Error) {
      errorMessage = error.message;
    }

    return {
      success: false,
      error: errorMessage,
    };
  }
}

export async function getInitialProvinceData(): Promise<PaginatedProvinceResponse | null> {
  try {
    const provinceData = await fetchProvinces(1);
    return provinceData;
  } catch (error) {
    console.error("Error fetching initial province data:", error);
    return null;
  }
}

export async function getInitialCityData(
  provinceId: number
): Promise<PaginatedCityResponse | null> {
  try {
    const cityData = await fetchCities(provinceId, 1);
    return cityData;
  } catch (error) {
    console.error("Error fetching initial city data:", error);
    return null;
  }
}

export async function getShippingMethods(): Promise<ShippingMethodsResponse | null> {
  try {
    const shippingMethods = await fetchShippingMethods();
    return shippingMethods;
  } catch (error) {
    console.error("Error fetching shipping methods:", error);
    return null;
  }
}

export async function getPaymentMethods(): Promise<PaymentMethodsResponse | null> {
  try {
    const paymentMethods = await fetchPaymentMethods();
    return paymentMethods;
  } catch (error) {
    console.error("Error fetching payment methods:", error);
    return null;
  }
}
