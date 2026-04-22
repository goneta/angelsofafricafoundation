import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";
import { NextRequest, NextResponse } from "next/server";
import { getToken } from "next-auth/jwt";

const intlMiddleware = createMiddleware(routing);

const protectedPaths = ["/dashboard", "/admin", "/messages"];

export default async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Check if this is a protected route (after locale prefix)
  const pathnameWithoutLocale = pathname.replace(/^\/(fr|en)/, "");
  const isProtected = protectedPaths.some((p) =>
    pathnameWithoutLocale.startsWith(p)
  );
  const isAdminRoute = pathnameWithoutLocale.startsWith("/admin");

  if (isProtected) {
    const token = await getToken({
      req: request,
      secret: process.env.AUTH_SECRET,
    });

    if (!token) {
      const locale = pathname.split("/")[1] || "fr";
      return NextResponse.redirect(
        new URL(`/${locale}/auth/login`, request.url)
      );
    }

    if (isAdminRoute && token.role !== "ADMIN") {
      const locale = pathname.split("/")[1] || "fr";
      return NextResponse.redirect(new URL(`/${locale}`, request.url));
    }
  }

  return intlMiddleware(request);
}

export const config = {
  matcher: ["/", "/(fr|en)/:path*", "/((?!api|_next|.*\\..*).*)"],
};
