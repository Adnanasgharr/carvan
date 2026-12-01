import Image from "next/image";
import { Fragment } from "react";
import type { Site } from "@/sites/types";
import { Reveal, Stagger, StaggerItem } from "./motion";
import { PreTitle } from "./ui";

export default function Testimonials({ data }: { data: NonNullable<Site["reviews"]> }) {
  return (
    <section className="pb-20 lg:pb-[120px]">
      <div className="container-site">
        <Reveal className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <div>
            <PreTitle>{data.label}</PreTitle>
            <h2 className="h-display">
              {data.titleLines.map((line, i) => (
                <Fragment key={i}>
                  {i > 0 && (
                    <>
                      <br className="hidden sm:block" />{" "}
                    </>
                  )}
                  {line}
                </Fragment>
              ))}
            </h2>
          </div>
          <div className="flex items-center gap-4">
            <h2 className="text-[64px] font-semibold">{data.rating}</h2>
            <div>
              <div className="tracking-[2px] text-brand">★★★★★</div>
              <div className="text-sm">{data.countLabel}</div>
            </div>
          </div>
        </Reveal>

        <Stagger className="grid gap-5 md:grid-cols-3">
          {data.items.map((t) => (
            <StaggerItem key={t.name} as="figure" className="flex flex-col gap-5 rounded-card bg-white p-8 transition-transform duration-500 hover:-translate-y-1.5">
              <div className="tracking-[2px] text-brand">★★★★★</div>
              <p className="flex-1 text-lg text-ink">{t.text}</p>
              <figcaption className="flex items-center gap-3.5 border-t border-line pt-5">
                {t.avatar ? (
                  <Image src={t.avatar} alt="" width={48} height={48} className="size-12 rounded-full object-cover" />
                ) : (
                  <span aria-hidden="true" className="grid size-12 flex-none place-items-center rounded-full bg-brand font-semibold text-ink">
                    {t.name.trim().charAt(0).toUpperCase()}
                  </span>
                )}
                <div>
                  <strong className="block font-medium text-ink">{t.name}</strong>
                  <span className="text-sm">{t.car}</span>
                </div>
              </figcaption>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
