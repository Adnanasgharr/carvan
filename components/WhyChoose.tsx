import type { Site } from "@/sites/types";
import Icon, { isIconName } from "./Icon";
import { Reveal, Stagger, StaggerItem } from "./motion";
import { PreTitle } from "./ui";

/** Original: centred eyebrow + statement, then three centred columns with outline icons. */
export default function WhyChoose({ data }: { data: NonNullable<Site["why"]> }) {
  return (
    <section className="pb-20 lg:pb-[120px]">
      <div className="container-site">
        <Reveal className="mx-auto mb-16 max-w-[760px] text-center">
          <PreTitle>{data.label}</PreTitle>
          <h2 className="text-[clamp(1.4rem,2.2vw,1.9rem)] leading-[1.3]">{data.title}</h2>
        </Reveal>
        <Stagger className="mx-auto grid max-w-[1100px] gap-12 md:grid-cols-3 md:gap-10">
          {data.items.map((w) => (
            <StaggerItem key={w.title} className="flex flex-col items-center gap-3 text-center">
              <span className="mb-4 text-ink">
                {isIconName(w.icon) ? <Icon name={w.icon} className="size-10" /> : <span className="text-[34px]">{w.icon}</span>}
              </span>
              <div className="text-lg font-medium text-ink">{w.title}</div>
              <p className="max-w-[300px]">{w.text}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
