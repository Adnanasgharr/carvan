"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import type { Site } from "@/sites/types";
import { Reveal, Stagger, StaggerItem, ease } from "./motion";
import { Button, PreTitle } from "./ui";

type Props = { data: NonNullable<Site["faq"]>; phone?: string; phoneHref?: string };

export default function Faq({ data, phone, phoneHref }: Props) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="pb-20 lg:pb-[120px]">
      <div className="container-site grid gap-10 lg:grid-cols-[1fr_1.3fr] lg:gap-[60px]">
        <Reveal>
          <PreTitle>{data.label}</PreTitle>
          <h2 className="h-display mb-10">{data.title}</h2>
          <div className="grid justify-items-start gap-3.5 rounded-card bg-brand p-8">
            <h3 className="text-2xl">{data.cta.title}</h3>
            <p className="text-gray-2">{data.cta.text}</p>
            {phone && phoneHref && (
              <Button href={phoneHref} variant="dark">
                Talk to us&nbsp; {phone}
              </Button>
            )}
          </div>
        </Reveal>

        <Stagger>
          {data.items.map((f, i) => {
            const isOpen = open === i;
            return (
              <StaggerItem key={f.q} className="mb-3 overflow-hidden rounded-[14px] bg-white">
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-5 px-5 py-6 text-left text-xl font-medium text-ink sm:px-7"
                >
                  {f.q}
                  <motion.span
                    animate={{ rotate: isOpen ? 45 : 0, backgroundColor: isOpen ? "var(--color-brand)" : "var(--color-cream)" }}
                    transition={{ duration: 0.3 }}
                    className="grid size-8 flex-none place-items-center rounded-full text-xl"
                  >
                    +
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease }}
                    >
                      <p className="px-5 pb-6 sm:px-7">{f.a}</p>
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
