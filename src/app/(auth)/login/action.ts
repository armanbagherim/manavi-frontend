"use server";

import { signIn } from "@/auth";

interface LoginResponse {
  success: boolean;
  message: string;
  status: "success" | "error" | "invalid_phone" | "server_error";
}

interface ActionResponse<T> {
  success: boolean;
  data: T | null;
  message: string;
}

export async function loginAction(phoneNumber: string): Promise<LoginResponse> {
  try {
    // Get API base URL from environment variable
    const NEXT_PUBLIC_API_V1 = process.env.NEXT_PUBLIC_API_V1;

    const response = await fetch(`${NEXT_PUBLIC_API_V1}/account/auth/login/`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        phone_number: `${phoneNumber}`,
      }),
    });

    if (!response.ok) {
      if (response.status === 400) {
        return {
          success: false,
          message: "شماره تلفن نامعتبر است",
          status: "invalid_phone",
        };
      }

      if (response.status === 404) {
        return {
          success: false,
          message: "کاربری با این شماره تلفن یافت نشد",
          status: "error",
        };
      }

      return {
        success: false,
        message: "خطا در ارتباط با سرور",
        status: "server_error",
      };
    }

    const data = await response.json();

    if (data.success || response.status === 200) {
      return {
        success: true,
        message: "کد تایید ارسال شد",
        status: "success",
      };
    }

    return {
      success: false,
      message: data.message || "خطا در ارسال کد تایید",
      status: "error",
    };
  } catch (error) {
    console.error("Login action error:", error);
    return {
      success: false,
      message: "خطا در ارتباط با سرور",
      status: "server_error",
    };
  }
}

export async function verifyOtpAction(
  phoneNumber: string,
  otp: string
): Promise<ActionResponse<null>> {
  try {
    const response = await signIn("credentials", {
      phone_number: phoneNumber,
      otp,
      redirect: false,
    });

    if (response?.error) {
      return {
        success: false,
        data: null,
        message: "کد تایید وارد شده اشتباه است",
      };
    }

    return {
      success: true,
      data: null,
      message: "ورود موفقیت‌آمیز بود",
    };
  } catch (error) {
    // Handle NextAuth CredentialsSignin error
    if (error instanceof Error && error.name === "CredentialsSignin") {
      return {
        success: false,
        data: null,
        message: "کد تایید وارد شده اشتباه است",
      };
    }

    return {
      success: false,
      data: null,
      message: "مشکلی در تایید کد بوجود آمد",
    };
  }
}
