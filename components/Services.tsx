import Image from "next/image";
import type { Heading } from "@/sites/types";
import Icon from "./Icon";
import { Reveal, Stagger, StaggerItem } from "./motion";
import { Button, PreTitle } from "./ui";

type Card = { title: string; icon: string; image: string; text: string };

export default function Services({ heading, services }: { heading: Heading; services: Card[] }) {
  return (
    <section id="services" className="py-20 lg:py-[120px]">
      <div className="container-site">
        <Reveal className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <div>
            <PreTitle>{heading.label}</PreTitle>
            <h2 className="h-display">{heading.title}</h2>
          </div>
          <Button href="/services" variant="outline" arrow>
            View all services
          </Button>
        </Reveal>

        <Stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s) => (
            <StaggerItem key={s.title} as="article" className="group overflow-hidden rounded-card bg-white transition-transform duration-500 hover:-translate-y-1.5">
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={s.image}
                  alt=""
                  fill
                  sizes="(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.06]"
                />
              </div>
              <div className="grid gap-3 p-6">
                <span className="relative -mt-[46px] grid size-11 place-items-center rounded-[10px] border-4 border-white bg-brand text-xl text-ink box-content">
                  <Icon name={s.icon} className="size-5" />
                </span>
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
