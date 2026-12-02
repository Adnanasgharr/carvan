import Image from "next/image";
import type { Site } from "@/sites/types";
import { Reveal } from "./motion";
import { Button } from "./ui";

/** Original: heading, then a full photo card with a dark panel (max 610px) on the right: title, info grid, quote. */
export default function CaseStudy({ data, showAllWork = false }: { data: NonNullable<Site["home"]["caseStudy"]>; showAllWork?: boolean }) {
  return (
    <section className="pb-20 lg:pb-[120px]">
      <div className="container-full">
        <Reveal className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <h2 className="h-display">{data.title}</h2>
          {showAllWork && (
            <Button href="/work" variant="outline">
              View all work
            </Button>
          )}
        </Reveal>

        <Reveal className="relative flex flex-col overflow-hidden rounded-card bg-white lg:h-[792px] lg:flex-row lg:justify-end lg:p-[30px]">
          <div className="relative aspect-[4/3] w-full lg:absolute lg:inset-0 lg:aspect-auto">
            <Image src={data.image} alt="" fill sizes="100vw" className="object-cover" />
          </div>
          <div className="relative z-10 m-1.5 flex flex-col justify-between gap-14 rounded-[14px] bg-gray-2 p-8 sm:p-[60px] lg:m-0 lg:h-full lg:w-full lg:max-w-[610px]">
            <div className="grid gap-14">
              <div>
                <h3 className="text-[clamp(2rem,3vw,2.75rem)] font-medium text-white">{data.car}</h3>
                <div className="text-lg font-medium text-white">{data.jobLabel}</div>
              </div>
              <div className="grid gap-6 sm:grid-cols-[1.2fr_1fr_1fr]">
                {data.info.map(([k, v]) => (
                  <div key={k}>
                    <div className="mb-1 font-mono text-sm text-gray-4">{k}</div>
                    <div className="font-medium text-white">{v}</div>
                  </div>
                ))}
              </div>
            </div>
            <blockquote className="grid gap-6 text-[17px] leading-relaxed text-white/70">
              “{data.quote}”
              <cite className="font-medium not-italic text-white">— {data.author}</cite>
            </blockquote>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
