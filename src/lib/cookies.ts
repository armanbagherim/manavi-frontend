import { cookies } from "next/headers";

/**
 * Set a cookie with the given name, value, and options
 */
export async function setCookie(
  name: string,
  value: string,
  options: {
    expires?: Date;
    maxAge?: number;
    path?: string;
    domain?: string;
    secure?: boolean;
    httpOnly?: boolean;
    sameSite?: "strict" | "lax" | "none";
  } = {}
) {
  const cookieStore = await cookies();

  cookieStore.set(name, value, {
    expires: options.expires,
    maxAge: options.maxAge,
    path: options.path || "/",
    domain: options.domain,
    secure: options.secure,
    httpOnly: options.httpOnly,
    sameSite: options.sameSite,
  });
}

/**
 * Get a cookie value by name
 */
export async function getCookie(name: string): Promise<string | undefined> {
  const cookieStore = await cookies();
  return cookieStore.get(name)?.value;
}

/**
 * Check if a cookie exists
 */
export async function hasCookie(name: string): Promise<boolean> {
  const cookieStore = await cookies();
  return cookieStore.has(name);
}

/**
 * Delete a cookie by name
 */
export async function deleteCookie(name: string) {
  const cookieStore = await cookies();
  cookieStore.delete(name);
}
