import type { Site } from "@/sites/types";
import { Reveal, Stagger, StaggerItem } from "./motion";
import { PreTitle } from "./ui";

/** Original: left-aligned eyebrow + heading, then a ruled list (mono header, badge pills, prices on the right). */
export default function Pricing({ data }: { data: NonNullable<Site["pricing"]> }) {
  return (
    <section id="pricing" className="pb-20 lg:pb-[120px]">
      <div className="container-medium">
        <Reveal className="mb-14">
          <PreTitle>{data.label}</PreTitle>
          <h2 className="h-display max-w-[560px]">{data.title}</h2>
        </Reveal>

        <Reveal>
          <div className="flex justify-between border-b border-line pb-6 font-mono text-sm text-gray-3">
            <span>Service</span>
            <span>Price</span>
          </div>
          <Stagger>
            {data.items.map((p) => (
              <StaggerItem key={p.title} className="flex flex-col gap-3 border-b border-line py-6 sm:flex-row sm:items-center sm:gap-8">
                <div className="flex-1">
                  <h3 className="mb-1.5 text-[22px]">{p.title}</h3>
                  <p>{p.text}</p>
                </div>
                {p.badge && (
                  <span
                    className={`w-fit rounded-full px-4 py-1.5 font-mono text-xs text-ink ${p.badge.tone === "yellow" ? "bg-brand/25" : "bg-sky/25"}`}
                  >
                    {p.badge.label}
                  </span>
                )}
                <div className="whitespace-nowrap text-lg font-medium text-ink sm:w-32 sm:text-right">{p.price}</div>
              </StaggerItem>
            ))}
          </Stagger>
        </Reveal>
      </div>
    </section>
  );
}
