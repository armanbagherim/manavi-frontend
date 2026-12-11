import { z } from "zod";

const NEXT_PUBLIC_API_V1 = process.env.NEXT_PUBLIC_API_V1;

if (!NEXT_PUBLIC_API_V1) {
  throw new Error("NEXT_PUBLIC_API_V1 environment variable is not defined");
}

// Contact form schema
export const ContactFormSchema = z.object({
  full_name: z
    .string()
    .min(1, "نام و نام خانوادگی خود را وارد کنید")
    .max(255, "نام و نام خانوادگی نمی‌تواند بیشتر از ۲۵۵ کاراکتر باشد"),
  email: z
    .string()
    .email("آدرس ایمیل معتبری وارد کنید")
    .min(1, "ایمیل معتبری از خود وارد کنید")
    .max(254, "ایمیل نمی‌تواند بیشتر از ۲۵۴ کاراکتر باشد"),
  message: z.string().min(1, "یک متن را برای ما بنویسید"),
});

export type ContactFormData = z.infer<typeof ContactFormSchema>;

// API response schema
export const ContactResponseSchema = z.object({
  full_name: z.string(),
  email: z.string(),
  message: z.string(),
  created_at: z.string().nullable().optional(),
});

export type ContactResponse = z.infer<typeof ContactResponseSchema>;

// API error response schema
export const ContactErrorResponseSchema = z.object({
  detail: z.string().optional(),
  full_name: z.array(z.string()).optional(),
  email: z.array(z.string()).optional(),
  message: z.array(z.string()).optional(),
});

export type ContactErrorResponse = z.infer<typeof ContactErrorResponseSchema>;

// Contact submission result
export interface ContactSubmissionResult {
  success: boolean;
  message: string;
  data?: ContactResponse;
  errors?: ContactErrorResponse;
}

/**
 * Submit contact form to API
 */
export async function submitContactForm(
  data: ContactFormData
): Promise<ContactSubmissionResult> {
  try {
    const response = await fetch(`${NEXT_PUBLIC_API_V1}/base/contact-us/`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    // Handle different response statuses
    if (response.ok) {
      const responseData = await response.json();
      return {
        success: true,
        message: "پیام شما با موفقیت ارسال شد",
        data: responseData,
      };
    }

    // Handle validation errors (400)
    if (response.status === 400) {
      const errorData = await response.json();
      return {
        success: false,
        message: "لطفاً اطلاعات وارد شده را بررسی کنید",
        errors: errorData,
      };
    }

    // Handle server errors (500+)
    if (response.status >= 500) {
      return {
        success: false,
        message: "خطا در ارتباط با سرور. لطفاً دوباره تلاش کنید",
      };
    }

    // Handle other errors
    return {
      success: false,
      message: "خطا در ارسال پیام. لطفاً دوباره تلاش کنید",
    };
  } catch (error) {
    console.error("Contact form submission error:", error);
    return {
      success: false,
      message: "خطا در ارتباط با سرور. لطفاً دوباره تلاش کنید",
    };
  }
}
