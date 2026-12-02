import Image from "next/image";
import { Fragment } from "react";
import type { Site } from "@/sites/types";
import { Reveal, Stagger, StaggerItem } from "./motion";
import { PreTitle, Stars } from "./ui";

/** Original: eyebrow + 2-line heading, rating block on the right; white review cards with stars, text, avatar + mono source. */
export default function Testimonials({ data }: { data: NonNullable<Site["reviews"]> }) {
  return (
    <section className="pb-20 lg:pb-[120px]">
      <div className="container-site">
        <Reveal className="mb-14 flex flex-wrap items-end justify-between gap-8">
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
          <div>
            <div className="text-[64px] font-medium leading-none tracking-[-0.02em] text-ink">{data.rating}</div>
            <Stars className="mt-3" />
            <div className="mt-1 font-mono text-sm text-gray-3">{data.countLabel}</div>
          </div>
        </Reveal>

        <Stagger className="grid gap-[30px] md:grid-cols-3">
          {data.items.map((t) => (
            <StaggerItem key={t.name} as="figure" className="flex flex-col gap-14 rounded-card bg-white p-[30px]">
              <div className="grid gap-5">
                <Stars />
                <p className="whitespace-pre-line text-[17px] leading-relaxed">{t.text}</p>
              </div>
              <figcaption className="mt-auto flex items-center gap-4">
                {t.avatar ? (
                  <Image src={t.avatar} alt="" width={50} height={50} className="size-[50px] rounded-full object-cover" />
                ) : (
                  <span aria-hidden="true" className="grid size-[50px] flex-none place-items-center rounded-full bg-brand font-semibold text-ink">
                    {t.name.trim().charAt(0).toUpperCase()}
                  </span>
                )}
                <div>
                  <strong className="block font-medium text-ink">{t.name}</strong>
                  <span className="font-mono text-sm">{t.car}</span>
                </div>
              </figcaption>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
