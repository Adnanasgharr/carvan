import { NextResponse, type NextRequest } from "next/server";
import { ROOT_DOMAIN } from "./sites/settings";
import { isSiteSlug } from "./sites/slugs";

/**
 * Hostname → client rewrite.
 *   carvan.localhost:3124/about   →  /carvan/about
 *   carvan.<ROOT_DOMAIN>/about    →  /carvan/about
 * Bare localhost / root domain is left alone (shows the client index at /).
 * Unknown subdomains rewrite to a slug that doesn't exist, so they 404.
 */
export function proxy(request: NextRequest) {
  const host = (request.headers.get("host") ?? "").split(":")[0].toLowerCase();
  const suffixes = [".localhost", ROOT_DOMAIN ? `.${ROOT_DOMAIN}` : ""].filter(Boolean);
  const suffix = suffixes.find((s) => host.endsWith(s));
  if (!suffix) return NextResponse.next();

  const sub = host.slice(0, -suffix.length);
  if (!sub || sub === "www") return NextResponse.next();

  const url = request.nextUrl.clone();
  const slug = isSiteSlug(sub) ? sub : "__unknown-site__";
  url.pathname = `/${slug}${url.pathname === "/" ? "" : url.pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  // Skip Next internals and files with an extension (images, icon.svg, robots.txt, ...)
  matcher: ["/((?!_next/|.*\\..*).*)"],
};
