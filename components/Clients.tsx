import type { Site } from "@/sites/types";
import { Reveal, Stagger, StaggerItem } from "./motion";
import { PreTitle } from "./ui";

/** Original: centred eyebrow, rounded bordered box divided into a 5×2 grid. */
export default function Clients({ data }: { data: NonNullable<Site["home"]["clients"]> }) {
  return (
    <section className="pb-20 lg:pb-[120px]">
      <div className="container-site">
        <Reveal className="text-center">
          <PreTitle>{data.label}</PreTitle>
        </Reveal>
        <Stagger className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-card border border-line bg-line md:grid-cols-5">
          {data.names.map((c) => (
            <StaggerItem key={c} className="grid h-[100px] place-items-center bg-cream text-[22px] font-bold tracking-[-0.02em] text-gray-3">
              {c}
            </StaggerItem>
          ))}
          <StaggerItem className="grid h-[100px] place-items-center bg-cream text-[17px] text-gray-3">{data.moreLabel}</StaggerItem>
        </Stagger>
      </div>
    </section>
  );
}
