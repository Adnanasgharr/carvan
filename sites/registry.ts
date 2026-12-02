import { notFound } from "next/navigation";
import type { Site } from "./types";
import { isSiteSlug, type SiteSlug } from "./slugs";
import carvan from "./carvan";
import mcr from "./mcr";
import pmcs from "./pmcs";

/** slug → config. TypeScript fails the build if a slug in slugs.ts has no config here. */
export const sites: Record<SiteSlug, Site> = {
  carvan,
  mcr,
  pmcs,
};

export function getSite(slug: string): Site | undefined {
  return isSiteSlug(slug) ? sites[slug] : undefined;
}

/** For pages under app/[site]: resolve the client from route params, or 404. */
export async function siteFromParams(params: Promise<{ site: string }>): Promise<Site> {
  const site = getSite((await params).site);
  if (!site) notFound();
  return site;
}

/** Nav links for a site. "Our Work" only appears when the site has case studies. */
export function navLinks(site: Site) {
  return [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    ...(site.work?.length ? [{ label: "Our Work", href: "/work" }] : []),
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ];
}
