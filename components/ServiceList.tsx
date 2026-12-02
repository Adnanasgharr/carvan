import Image from "next/image";
import Icon from "./Icon";
import type { Service } from "@/sites/types";
import { Reveal, Stagger, StaggerItem } from "./motion";
import { Button, CheckList } from "./ui";

export default function ServiceList({ services }: { services: Service[] }) {
  return (
    <section id="service-list" className="py-20 lg:py-[120px]">
      <div className="container-site">
        {/* Quick jump chips */}
        <Stagger className="mb-16 flex flex-wrap gap-2.5 lg:mb-24">
          {services.map((s) => (
            <StaggerItem key={s.slug}>
              <a
                href={`#${s.slug}`}
                className="inline-flex items-center gap-2 rounded-full border border-line bg-white/40 px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:border-ink hover:bg-ink hover:text-white"
              >
                <span aria-hidden="true" className="inline-flex"><Icon name={s.icon} className="size-4" /></span>
                {s.title}
              </a>
            </StaggerItem>
          ))}
        </Stagger>

        <div className="grid gap-20 lg:gap-[120px]">
          {services.map((s, i) => {
            const flip = i % 2 === 1;
            return (
              <article id={s.slug} key={s.slug} className="grid items-center gap-10 lg:grid-cols-2 lg:gap-[60px]">
                <Reveal className={`relative aspect-[4/3] overflow-hidden rounded-card ${flip ? "lg:order-2" : ""}`}>
                  <Image src={s.image} alt={s.title} fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
                  <span className="mono-label absolute left-5 top-5 rounded-full bg-white/90 px-3 py-1.5 text-ink backdrop-blur">
                    {String(i + 1).padStart(2, "0")} / {String(services.length).padStart(2, "0")}
                  </span>
                </Reveal>

                <Reveal delay={0.15}>
                  <span className="mb-6 grid size-14 place-items-center rounded-xl bg-brand text-2xl text-ink"><Icon name={s.icon} className="size-7" /></span>
                  <h2 className="h-display mb-5">{s.title}</h2>
                  <p className="mb-8 max-w-xl text-lg">{s.text}</p>
                  <CheckList items={s.bullets} className="mb-10 text-lg" />
                  <Button href={`/contact?service=${s.slug}`}>
                    Book this service
                  </Button>
                </Reveal>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
