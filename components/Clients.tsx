import type { Site } from "@/sites/types";
import { Reveal, Stagger, StaggerItem } from "./motion";
import { PreTitle } from "./ui";

export default function Clients({ data }: { data: NonNullable<Site["home"]["clients"]> }) {
  return (
    <section className="pb-20 lg:pb-[120px]">
      <div className="container-site">
        <Reveal className="flex justify-center">
          <PreTitle>{data.label}</PreTitle>
        </Reveal>
        <Stagger className="mt-6 grid grid-cols-2 border-l border-t border-line md:grid-cols-5">
          {data.names.map((c) => (
            <StaggerItem
              key={c}
              className="grid h-[120px] place-items-center border-b border-r border-line text-[22px] font-extrabold tracking-[-0.02em] text-gray-4 transition-colors duration-300 hover:bg-white hover:text-ink"
            >
              {c}
            </StaggerItem>
          ))}
          <StaggerItem className="mono-label grid h-[120px] place-items-center border-b border-r border-line bg-brand text-ink">
            {data.moreLabel}
          </StaggerItem>
        </Stagger>
      </div>
    </section>
  );
}
