import { NextResponse, type NextRequest } from "next/server";

// Portuguese lives at the root ("/", "/cv"); English at "/en". Internally every
// non-English path is rewritten to the "pt" segment of app/[lang].
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (pathname === "/en" || pathname.startsWith("/en/")) return NextResponse.next();
  if (pathname === "/pt" || pathname.startsWith("/pt/")) return NextResponse.next();
  const url = request.nextUrl.clone();
  url.pathname = `/pt${pathname === "/" ? "" : pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  matcher: ["/((?!_next|api|sitemap.xml|robots.txt|.*\\..*).*)"],
};
