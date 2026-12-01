import type { Metadata } from "next";
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { sites } from "@/sites/registry";
import { HOST_ALIASES, LOCAL_PORT, ROOT_DOMAIN } from "@/sites/settings";

export const metadata: Metadata = { title: "Client sites" };

/**
 * Client index — LOCAL ONLY. On any public host (project *.vercel.app URL, bare root domain)
 * this is a 404, so prospects' names are never listed publicly.
 */
export default async function ClientIndex() {
  const host = ((await headers()).get("host") ?? "").split(":")[0];
  if (host !== "localhost" && host !== "127.0.0.1") notFound();

  return (
    <main className="container-medium py-20">
      <h1 className="mb-8 text-4xl font-semibold">Client sites</h1>
      <ul className="grid gap-3">
        {Object.values(sites).map((s) => {
          const aliases = Object.entries(HOST_ALIASES).filter(([, slug]) => slug === s.slug).map(([h]) => h);
          return (
            <li key={s.slug} className="flex flex-wrap items-baseline justify-between gap-4 rounded-card bg-white p-6">
              <div>
                <div className="text-xl font-medium text-ink">{s.name}</div>
                <div className="mono-label">{s.slug}</div>
              </div>
              <div className="flex flex-col items-end gap-1 text-sm">
                <a className="underline" href={`http://${s.slug}.localhost:${LOCAL_PORT}/`}>
                  {s.slug}.localhost:{LOCAL_PORT}
                </a>
                {aliases.map((h) => (
                  <a key={h} className="underline" href={`https://${h}/`}>
                    {h}
                  </a>
                ))}
                {ROOT_DOMAIN && (
                  <a className="underline" href={`https://${s.slug}.${ROOT_DOMAIN}/`}>
                    {s.slug}.{ROOT_DOMAIN}
                  </a>
                )}
              </div>
            </li>
          );
        })}
      </ul>
    </main>
  );
}
