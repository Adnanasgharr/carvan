import { NextResponse, type NextRequest } from "next/server";
import { HOST_ALIASES, ROOT_DOMAIN } from "./sites/settings";
import { isSiteSlug } from "./sites/slugs";

/**
 * Hostname → client rewrite. Checked in this order:
 *   1. HOST_ALIASES             carvan-repair.vercel.app   →  /carvan/…
 *   2. <slug>.<ROOT_DOMAIN>     carvan.konvoystudio.com    →  /carvan/…
 *   3. <slug>.vercel.app        (only if that exact slug is a client)
 *   4. <slug>.localhost         carvan.localhost:3124      →  /carvan/…
 * Anything else (bare localhost, bare root domain, the project's own *.vercel.app URL) is left alone:
 * "/" then shows the client index on localhost and a 404 everywhere else.
 */
function slugForHost(host: string): string | null {
  const alias = HOST_ALIASES[host];
  if (alias) return alias;

  for (const suffix of [ROOT_DOMAIN && `.${ROOT_DOMAIN}`, ".vercel.app", ".localhost"]) {
    if (!suffix || !host.endsWith(suffix)) continue;
    const sub = host.slice(0, -suffix.length);
    if (isSiteSlug(sub)) return sub;
    // Unknown subdomain of our own domain / localhost → 404 instead of the index
    if (suffix !== ".vercel.app" && sub && sub !== "www") return "__unknown-site__";
  }
  return null;
}

export function proxy(request: NextRequest) {
  const host = (request.headers.get("host") ?? "").split(":")[0].toLowerCase();
  const slug = slugForHost(host);
  if (!slug) return NextResponse.next();

  const url = request.nextUrl.clone();
  url.pathname = `/${slug}${url.pathname === "/" ? "" : url.pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  // Skip Next internals and files with an extension (images, icon.svg, robots.txt, ...)
  matcher: ["/((?!_next/|.*\\..*).*)"],
};
