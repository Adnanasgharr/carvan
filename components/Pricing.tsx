import type { Site } from "@/sites/types";
import { Reveal, Stagger, StaggerItem } from "./motion";
import { PreTitle } from "./ui";

export default function Pricing({ data }: { data: NonNullable<Site["pricing"]> }) {
  return (
    <section id="pricing" className="pb-20 lg:pb-[120px]">
      <div className="container-medium">
        <Reveal className="mb-12 flex flex-col items-center text-center">
          <PreTitle>{data.label}</PreTitle>
          <h2 className="h-display">{data.title}</h2>
        </Reveal>

        <Reveal className="rounded-card bg-white px-5 py-1.5 sm:px-10 sm:py-2.5">
          <div className="flex justify-between border-b border-ink py-5 text-sm">
            <span>Service</span>
            <span>Price</span>
          </div>
          <Stagger>
            {data.items.map((p) => (
              <StaggerItem
                key={p.title}
                className="flex flex-col items-start justify-between gap-2.5 border-b border-line py-7 transition-[padding] duration-300 last:border-b-0 hover:pl-2.5 sm:flex-row sm:items-center sm:gap-8"
              >
                <div>
                  <h3 className="mb-1.5 flex flex-wrap items-center gap-3 text-[22px]">
                    {p.title}
                    {p.badge && (
                      <em
                        className={`mono-label rounded-full px-2.5 py-1 not-italic text-[11px] text-ink ${p.badge.tone === "yellow" ? "bg-brand" : "bg-sky"}`}
                      >
                        {p.badge.label}
                      </em>
                    )}
                  </h3>
                  <p>{p.text}</p>
                </div>
                <div className="whitespace-nowrap text-2xl font-medium text-ink">{p.price}</div>
              </StaggerItem>
            ))}
          </Stagger>
        </Reveal>
      </div>
    </section>
  );
}
