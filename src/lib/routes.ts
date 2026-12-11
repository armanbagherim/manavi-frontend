export const LOGIN = "/login";
export const ROOT = "/";

/** Routes that must stay reachable without a session. */
export const PUBLIC_ROUTES = [ROOT, LOGIN, "/forgot-password"];

/** Route prefixes that require an authenticated session (see middleware.ts). */
export const PROTECTED_ROUTES = ["/profile", "/checkout"];

/** Kept for backwards compatibility with existing imports. */
export const PROTECTED_SUB_ROUTES = PROTECTED_ROUTES;
