import Image from "next/image";
import type { Site } from "@/sites/types";
import { Reveal, Stagger, StaggerItem } from "./motion";
import { PreTitle } from "./ui";

type Props = { data: NonNullable<Site["home"]["howItWorks"]>; phone?: string; phoneHref?: string };

/** Original: one rounded block — photo with glass stat cards | beige panel with numbered timeline and call row. */
export default function HowItWorks({ data, phone, phoneHref }: Props) {
  return (
    <section className="pb-20 lg:pb-[120px]">
      <div className="container-site">
        <Reveal className="grid overflow-hidden rounded-card lg:grid-cols-[1fr_1.08fr]">
          <div className="relative min-h-[520px] bg-ink">
            <Image src={data.image} alt={data.imageAlt} fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
            <div className="absolute inset-x-[30px] bottom-[30px] grid grid-cols-2 gap-[30px]">
              {data.stats.map((s) => (
                <div key={s.label} className="rounded-[10px] border border-white/10 bg-black/45 p-5 backdrop-blur-md">
                  <div className="border-b border-white/15 pb-4 text-[clamp(2.5rem,4vw,3.6rem)] font-medium leading-none text-white">
                    {(s.prefix ?? "") + s.value.toFixed(s.decimals) + s.suffix}
                  </div>
                  <div className="pt-3 text-right text-white/80">{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col justify-between gap-12 bg-gray-6 p-8 sm:p-[50px]">
            <div>
              <PreTitle className="mb-8">{data.label}</PreTitle>
              <Stagger as="div" className="relative grid gap-12">
                <span className="absolute bottom-6 left-[25px] top-6 w-px bg-gray-3/40" aria-hidden="true" />
                {data.steps.map((s, i) => (
                  <StaggerItem key={s.title} className="relative flex gap-4">
                    <span className="grid size-[50px] flex-none place-items-center rounded-full bg-brand font-mono text-ink">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="mb-1 text-xl">{s.title}</h3>
                      <p>{s.text}</p>
                    </div>
                  </StaggerItem>
                ))}
              </Stagger>
            </div>

            {phone && phoneHref && (
              <div className="flex items-center gap-5">
                <div className="flex">
                  {data.avatars.map((a, i) => (
                    <Image key={a} src={a} alt="" width={46} height={46} className={`size-[46px] rounded-full border-2 border-gray-6 object-cover ${i ? "-ml-3" : ""}`} />
                  ))}
                  <span className="-ml-3 grid size-[46px] place-items-center rounded-full border-2 border-gray-6 bg-gray-1 text-white">
                    <svg viewBox="0 0 20 20" className="size-4" aria-hidden="true">
                      <path d="M5.5 2.5 8 6 6.5 7.5a10 10 0 0 0 6 6L14 12l3.5 2.5-1 2.5c-6.5 0-14-7.5-14-14z" fill="currentColor" />
                    </svg>
                  </span>
                </div>
                <div>
                  <div className="mono-label text-sm text-gray-3">{data.contactLabel}</div>
                  <a href={phoneHref} className="text-ink">
                    {phone}
                  </a>
                </div>
              </div>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
