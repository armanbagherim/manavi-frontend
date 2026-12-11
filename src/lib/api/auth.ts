import type {
  ResetConfirmPayload,
  ResetRequestPayload,
  ResetSetPasswordPayload,
  ResetTokenResponse,
  StatusResponse,
} from "@/types/auth";

const BASE_URL = process.env.NEXT_PUBLIC_API_V1 || process.env.API_V1!;

/** POST helper that turns DRF field errors into a single Persian message. */
async function postReset<T>(
  path: string,
  payload: unknown,
  fallbackMessage: string
): Promise<T> {
  const response = await fetch(`${BASE_URL}${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
    cache: "no-store",
  });

  if (!response.ok) {
    let message = fallbackMessage;
    try {
      const data = await response.json();
      if (data && typeof data === "object") {
        const firstKey = Object.keys(data)[0];
        const firstValue = firstKey
          ? (data as Record<string, unknown>)[firstKey]
          : null;
        if (typeof firstValue === "string") {
          message = firstValue;
        } else if (
          Array.isArray(firstValue) &&
          typeof firstValue[0] === "string"
        ) {
          message = firstValue[0];
        }
      }
    } catch {
      // Keep the fallback message when the error body is not JSON.
    }
    throw new Error(message);
  }

  return response.json();
}

/** Step 1: send a 4-digit OTP to the given email address. */
export const requestPasswordReset = (email: string): Promise<StatusResponse> =>
  postReset<StatusResponse>(
    "/account/auth/reset-password/request/",
    { email } satisfies ResetRequestPayload,
    "خطا در ارسال کد بازنشانی رمز عبور"
  );

/** Step 2: exchange email + OTP for a one-time reset token. */
export const confirmPasswordReset = (
  email: string,
  code: string
): Promise<ResetTokenResponse> =>
  postReset<ResetTokenResponse>(
    "/account/auth/reset-password/confirm/",
    { email, code } satisfies ResetConfirmPayload,
    "کد تایید نامعتبر است"
  );

/** Step 3: set a new password using the reset token. */
export const setNewPassword = (
  token: string,
  password: string
): Promise<StatusResponse> =>
  postReset<StatusResponse>(
    "/account/auth/reset-password/set-password/",
    { token, password } satisfies ResetSetPasswordPayload,
    "خطا در تغییر رمز عبور"
  );
