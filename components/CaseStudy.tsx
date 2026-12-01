"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import type { Site } from "@/sites/types";
import { Reveal } from "./motion";
import { Button, PreTitle } from "./ui";

export default function CaseStudy({ data, showAllWork = false }: { data: NonNullable<Site["home"]["caseStudy"]>; showAllWork?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

  return (
    <section className="pb-20 lg:pb-[120px]">
      <div className="container-site">
        <Reveal className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <div>
            <PreTitle>{data.label}</PreTitle>
            <h2 className="h-display">{data.title}</h2>
          </div>
          {showAllWork && (
            <Button href="/work" variant="outline" arrow>
              View all work
            </Button>
          )}
        </Reveal>

        <Reveal>
          <div ref={ref} className="relative flex min-h-[640px] overflow-hidden rounded-card">
            <motion.div style={{ y }} className="absolute inset-0 -top-[12%] h-[124%]">
              <Image src={data.image} alt="" fill sizes="100vw" className="object-cover" />
            </motion.div>
            <div className="absolute inset-0 bg-gradient-to-r from-black/75 to-black/20" />

            <div className="relative flex w-full flex-col justify-between gap-10 p-6 sm:p-[50px]">
              <div>
                <PreTitle tone="light">{data.jobLabel}</PreTitle>
                <h3 className="text-[clamp(2.5rem,6vw,5rem)] font-semibold text-white">{data.car}</h3>
              </div>
              <div className="grid items-end gap-10 lg:grid-cols-2">
                <div className="grid max-w-[420px] gap-px overflow-hidden rounded-xl bg-white/10">
                  {data.info.map(([k, v]) => (
                    <div key={k} className="flex justify-between bg-black/45 px-4 py-3.5 backdrop-blur-md">
                      <span className="mono-label text-white/70">{k}</span>
                      <strong className="font-medium text-white">{v}</strong>
                    </div>
                  ))}
                </div>
                <blockquote className="text-[22px] leading-snug text-white">
                  “{data.quote}”
                  <cite className="mt-3.5 block text-sm not-italic text-white/70">— {data.author}</cite>
                </blockquote>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
