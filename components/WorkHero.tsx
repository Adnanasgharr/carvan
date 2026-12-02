import { ArrowLeft } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { Job } from "@/sites/types";
import { LoadReveal } from "./motion";
import { PreTitle } from "./ui";

/** Header for a single case study: title on the cream background, then a wide parallax image with key stats. */
export default function WorkHero({ item }: { item: Job }) {
  const stats = (
    [
      ["Car", item.car && [item.car, item.year].filter(Boolean).join(" · ")],
      ["When", !item.year && item.when],
      ["Category", item.category],
      ["Repair time", item.time],
      ["Final bill", item.paid],
    ] as [string, string | false | undefined][]
  ).filter((s): s is [string, string] => !!s[1]);

  return (
    <section className="pt-8 lg:pt-12">
      <div className="container-site mb-10">
        <LoadReveal i={0}>
          <Link href="/work" className="group mb-10 inline-flex items-center gap-2 text-sm font-medium text-ink">
            <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" strokeWidth={1.75} aria-hidden="true" /> All work
          </Link>
        </LoadReveal>
        <div className="grid items-end gap-6 lg:grid-cols-[1.5fr_1fr]">
          <div>
            <LoadReveal i={1}>
              <PreTitle>{[item.car, item.when].filter(Boolean).join(" · ")}</PreTitle>
              <h1 className="text-[clamp(2.4rem,6vw,5.5rem)] font-semibold leading-[1.02]">{item.title}</h1>
            </LoadReveal>
          </div>
          <LoadReveal i={2} className="text-lg lg:pb-2">
            {item.quote ? (
              <>
                “{item.quote}” <span className="text-ink">— {item.customer}</span>
              </>
            ) : (
              item.summary
            )}
          </LoadReveal>
        </div>
      </div>

      <div className="container-full">
        <LoadReveal i={3} className="relative h-[min(70vh,720px)] min-h-[380px] overflow-hidden rounded-card">
          <Image src={item.image} alt={item.title} fill priority sizes="100vw" className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
          <div className={`absolute inset-x-0 bottom-0 grid grid-cols-2 gap-px bg-white/10 backdrop-blur-md ${stats.length === 4 ? "md:grid-cols-4" : "md:grid-cols-3"}`}>
            {stats.map(([k, v]) => (
              <div key={k} className="bg-black/40 px-5 py-4 sm:px-8 sm:py-6">
                <div className="mono-label mb-1 text-white/60">{k}</div>
                <div className="text-lg font-medium text-white sm:text-xl">{v}</div>
              </div>
            ))}
          </div>
        </LoadReveal>
      </div>
    </section>
  );
}
