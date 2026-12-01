import type { Metadata } from "next";
import { sites } from "@/sites/registry";

export const metadata: Metadata = { title: "Client sites" };
import { LOCAL_PORT, ROOT_DOMAIN } from "@/sites/settings";

/** Bare localhost / root domain: a plain index of client sites (noindex, for you only). */
export default function ClientIndex() {
  return (
    <main className="container-medium py-20">
      <h1 className="mb-8 text-4xl font-semibold">Client sites</h1>
      <ul className="grid gap-3">
        {Object.values(sites).map((s) => (
          <li key={s.slug} className="flex flex-wrap items-baseline justify-between gap-4 rounded-card bg-white p-6">
            <div>
              <div className="text-xl font-medium text-ink">{s.name}</div>
              <div className="mono-label">{s.slug}</div>
            </div>
            <div className="flex flex-wrap gap-4 text-sm">
              <a className="underline" href={`http://${s.slug}.localhost:${LOCAL_PORT}/`}>
                {s.slug}.localhost:{LOCAL_PORT}
              </a>
              {ROOT_DOMAIN && (
                <a className="underline" href={`https://${s.slug}.${ROOT_DOMAIN}/`}>
                  {s.slug}.{ROOT_DOMAIN}
                </a>
              )}
            </div>
          </li>
        ))}
      </ul>
    </main>
  );
}
