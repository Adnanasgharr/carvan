import Image from "next/image";
import type { Site } from "@/sites/types";
import { Counter, Reveal, Stagger, StaggerItem } from "./motion";
import { PreTitle } from "./ui";

type Props = { data: NonNullable<Site["home"]["howItWorks"]>; phone?: string; phoneHref?: string };

export default function HowItWorks({ data, phone, phoneHref }: Props) {
  return (
    <section className="pb-20 lg:pb-[120px]">
      <div className="container-site grid items-start gap-10 lg:grid-cols-2 lg:gap-[60px]">
        <div>
          <Stagger className="mb-5 grid grid-cols-2 gap-5">
            {data.stats.map((s) => (
              <StaggerItem key={s.label} className="rounded-card bg-white p-5 sm:p-[30px]">
                <h2 className="text-[clamp(3rem,6vw,5.5rem)] font-semibold leading-none">
                  <Counter value={s.value} decimals={s.decimals} suffix={s.suffix} />
                </h2>
                <div className="mt-2.5">{s.label}</div>
              </StaggerItem>
            ))}
          </Stagger>
          <Reveal className="relative aspect-[4/3] overflow-hidden rounded-card">
            <Image src={data.image} alt={data.imageAlt} fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
          </Reveal>
        </div>

        <div>
          <Reveal>
            <PreTitle>{data.label}</PreTitle>
          </Reveal>
          <Stagger className="mb-8">
            {data.steps.map((s, i) => (
              <StaggerItem key={s.title} className="flex gap-6 border-t border-line py-7 last:border-b">
                <span className="h-fit rounded-md bg-brand px-2 py-1 font-mono text-sm text-ink">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="mb-2 text-[22px]">{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
          {phone && phoneHref && (
          <Reveal className="flex w-fit items-center gap-4 rounded-full bg-white py-2.5 pl-2.5 pr-7">
            <div className="flex">
              {data.avatars.map((a, i) => (
                <Image key={a} src={a} alt="" width={48} height={48} className={`size-12 rounded-full border-[3px] border-white object-cover ${i ? "-ml-3.5" : ""}`} />
              ))}
            </div>
            <div>
              <div className="mono-label">{data.contactLabel}</div>
              <a href={phoneHref} className="text-lg font-semibold text-ink">
                ☎ {phone}
              </a>
            </div>
          </Reveal>
          )}
        </div>
      </div>
    </section>
  );
}
