import { auth } from "@/auth";
import { LOGIN, PROTECTED_ROUTES, PUBLIC_ROUTES } from "@/lib/routes";
import { NextResponse } from "next/server";

function matchesRoute(pathname: string, route: string): boolean {
  return pathname === route || pathname.startsWith(`${route}/`);
}

export default auth((req) => {
  const { pathname, search } = req.nextUrl;

  // Public routes (home, login, password recovery) are always accessible.
  if (PUBLIC_ROUTES.some((route) => matchesRoute(pathname, route))) {
    return NextResponse.next();
  }

  if (
    PROTECTED_ROUTES.some((route) => matchesRoute(pathname, route)) &&
    !req.auth?.user
  ) {
    const loginUrl = new URL(LOGIN, req.nextUrl.origin);
    loginUrl.searchParams.set("callbackUrl", `${pathname}${search}`);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
});

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico|assets/).*)"],
};
