"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import type { Site } from "@/sites/types";
import { Reveal, Stagger, StaggerItem, ease } from "./motion";
import { Button, PreTitle } from "./ui";

type Props = { data: NonNullable<Site["faq"]>; phone?: string; phoneHref?: string };

/** Original: eyebrow + heading + beige help card; ruled accordion with a 26px brand circle (+ → −, vertical bar rotates 90°). */
export default function Faq({ data, phone, phoneHref }: Props) {
  const [open, setOpen] = useState<Set<number>>(() => new Set([0]));
  const toggle = (i: number) =>
    setOpen((cur) => {
      const next = new Set(cur);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });

  return (
    <section id="faq" className="pb-20 lg:pb-[120px]">
      <div className="container-site grid gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-[60px]">
        <Reveal className="flex flex-col justify-between gap-12">
          <div>
            <PreTitle>{data.label}</PreTitle>
            <h2 className="h-display max-w-[520px]">{data.title}</h2>
          </div>
          <div className="grid max-w-[350px] justify-items-start gap-3 rounded-card bg-gray-6 p-[30px]">
            <h3 className="text-lg">{data.cta.title}</h3>
            <p>{data.cta.text}</p>
            {phone && phoneHref && (
              <Button href={phoneHref} variant="light" className="mt-4">
                Talk to us&nbsp; {phone}
              </Button>
            )}
          </div>
        </Reveal>

        <Stagger>
          {data.items.map((f, i) => {
            const isOpen = open.has(i);
            return (
              <StaggerItem key={f.q} className="border-b border-line">
                <button
                  onClick={() => toggle(i)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-10 pb-[30px] pt-[30px] text-left text-lg font-medium text-ink"
                >
                  {f.q}
                  <span className="relative grid size-[26px] flex-none place-items-center rounded-full bg-brand" aria-hidden="true">
                    <span className="absolute h-0.5 w-2.5 rounded-sm bg-gray-2" />
                    <motion.span
                      animate={{ rotate: isOpen ? 90 : 0 }}
                      transition={{ duration: 0.35 }}
                      className="absolute h-2.5 w-0.5 rounded-sm bg-gray-2"
                    />
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease }}
                      className="overflow-hidden"
                    >
                      <p className="mb-[30px] max-w-[93%]">{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}
