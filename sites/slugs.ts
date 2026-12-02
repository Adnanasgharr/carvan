/**
 * Every client slug. Kept separate from the registry so proxy.ts stays tiny
 * (it only needs the names, not the content). Add the new slug here AND in registry.ts.
 */
export const siteSlugs = ["carvan", "mcr", "pmcs"] as const;

export type SiteSlug = (typeof siteSlugs)[number];

export const isSiteSlug = (s: string): s is SiteSlug => (siteSlugs as readonly string[]).includes(s);
