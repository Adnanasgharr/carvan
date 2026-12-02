/**
 * Root domain for client subdomains: <slug>.<ROOT_DOMAIN>.
 * Each client subdomain must also be added in Vercel → Settings → Domains (+ the DNS record Vercel shows).
 */
export const ROOT_DOMAIN = "konvoystudio.com";

/**
 * Optional extra hostnames → client slug. Normally empty: each client lives only at
 * <slug>.konvoystudio.com (added in Vercel → Settings → Domains after the push).
 */
export const HOST_ALIASES: Record<string, string> = {};

/** Port used for local preview links (<slug>.localhost:PORT). */
export const LOCAL_PORT = 3000;
