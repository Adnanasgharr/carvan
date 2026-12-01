/**
 * Root domain for client subdomains: <slug>.<ROOT_DOMAIN>.
 * Each client subdomain must also be added in Vercel → Settings → Domains (+ the DNS record Vercel shows).
 */
export const ROOT_DOMAIN = "konvoystudio.com";

/**
 * Extra hostnames → client slug. Used for free Vercel aliases, because <slug>.vercel.app is often
 * already taken by someone else. Add the same hostname in Vercel → Settings → Domains.
 */
export const HOST_ALIASES: Record<string, string> = {
  "carvan-repair.vercel.app": "carvan",
  "melbourne-caravan-repairs.vercel.app": "mcr",
};

/** Port used for local preview links (<slug>.localhost:PORT). */
export const LOCAL_PORT = 3124;
