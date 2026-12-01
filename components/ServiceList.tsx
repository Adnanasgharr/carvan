"use client";

import Image from "next/image";
import Icon from "./Icon";
import { motion } from "framer-motion";
import type { Service } from "@/sites/types";
import { Reveal, Stagger, StaggerItem, ease } from "./motion";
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
                {/* Image with a clip-path wipe reveal */}
                {/* The outer wrapper is never clipped, so it can reliably detect entering the viewport */}
                <motion.div
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true, amount: 0.3 }}
                  className={flip ? "lg:order-2" : ""}
                >
                <motion.div
                  variants={{
                    hidden: { clipPath: flip ? "inset(0% 0% 0% 100%)" : "inset(0% 100% 0% 0%)" },
                    show: { clipPath: "inset(0% 0% 0% 0%)", transition: { duration: 1.1, ease } },
                  }}
                  className="group relative aspect-[4/3] overflow-hidden rounded-card"
                >
                  <motion.div
                    variants={{ hidden: { scale: 1.2 }, show: { scale: 1, transition: { duration: 1.6, ease } } }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={s.image}
                      alt={s.title}
                      fill
                      sizes="(min-width:1024px) 50vw, 100vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </motion.div>
                  <span className="mono-label absolute left-5 top-5 rounded-full bg-white/90 px-3 py-1.5 text-ink backdrop-blur">
                    {String(i + 1).padStart(2, "0")} / {String(services.length).padStart(2, "0")}
                  </span>
                </motion.div>
                </motion.div>

                <Reveal delay={0.15}>
                  <span className="mb-6 grid size-14 place-items-center rounded-xl bg-brand text-2xl text-ink"><Icon name={s.icon} className="size-7" /></span>
                  <h2 className="h-display mb-5">{s.title}</h2>
                  <p className="mb-8 max-w-xl text-lg">{s.text}</p>
                  <CheckList items={s.bullets} className="mb-10 text-lg" />
                  <Button href={`/contact?service=${s.slug}`} arrow>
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
