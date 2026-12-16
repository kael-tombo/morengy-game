import { NextResponse, type NextRequest } from "next/server";
import { locales } from "@/lib/i18n";

/** English is served at the root. /en/... permanently redirects there to keep one canonical URL. */
export function proxy(request: NextRequest) {
  const url = request.nextUrl.clone();
  const first = url.pathname.split("/")[1];
  if (first === "en") {
    url.pathname = url.pathname.slice(3) || "/";
    return NextResponse.redirect(url, 308);
  }
  if (locales.some((locale) => locale === first)) return NextResponse.next();
  url.pathname = `/en${url.pathname === "/" ? "" : url.pathname}`;
  return NextResponse.rewrite(url);
}

export const config = { matcher: ["/((?!api/|_next/|.*\\.[a-z0-9]+$).*)"] };
