import Image from "next/image";
import type { Heading } from "@/sites/types";
import Icon from "./Icon";
import { Reveal, Stagger, StaggerItem } from "./motion";
import { Button } from "./ui";

type Card = { title: string; icon: string; image: string; text: string };

/** Original: white card (6px inset), rounded photo with a glass icon tile, title + text. */
export default function Services({ heading, services }: { heading: Heading; services: Card[] }) {
  return (
    <section id="services" className="py-20 lg:py-[120px]">
      <div className="container-site">
        <Reveal className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <h2 className="h-display">{heading.title}</h2>
          <Button href="/services" variant="outline">
            View all services
          </Button>
        </Reveal>

        <Stagger className="grid gap-[30px] sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s) => (
            <StaggerItem key={s.title} as="article" className="flex h-full flex-col gap-5 rounded-card bg-white p-1.5">
              <div className="relative aspect-[31/24] overflow-hidden rounded-[14px]">
                <Image src={s.image} alt="" fill sizes="(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw" className="object-cover" />
                <span className="absolute bottom-5 left-5 grid size-[60px] place-items-center rounded-[10px] border border-white/20 bg-black/35 text-white backdrop-blur-md">
                  <Icon name={s.icon} className="size-7" />
                </span>
              </div>
              <div className="grid gap-2 px-5 pb-3.5">
                <h3 className="text-[22px]">{s.title}</h3>
                <p>{s.text}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
