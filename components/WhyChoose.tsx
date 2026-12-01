import type { Site } from "@/sites/types";
import Icon, { isIconName } from "./Icon";
import { Reveal, Stagger, StaggerItem } from "./motion";
import { PreTitle } from "./ui";

export default function WhyChoose({ data }: { data: NonNullable<Site["why"]> }) {
  return (
    <section className="pb-20 lg:pb-[120px]">
      <div className="container-site">
        <Reveal className="mb-12 max-w-[1000px]">
          <PreTitle>{data.label}</PreTitle>
          <h2 className="text-[clamp(1.5rem,2.6vw,2.25rem)]">
            {data.title}
          </h2>
        </Reveal>
        <Stagger className="grid gap-5 md:grid-cols-3">
          {data.items.map((w) => (
            <StaggerItem key={w.title} className="grid gap-3 border-t border-ink pt-7">
              {isIconName(w.icon) ? (
                <span className="grid size-12 place-items-center rounded-xl bg-brand text-ink">
                  <Icon name={w.icon} className="size-6" />
                </span>
              ) : (
                <span className="text-[28px]">{w.icon}</span>
              )}
              <div className="text-[22px] font-medium text-ink">{w.title}</div>
              <p>{w.text}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
