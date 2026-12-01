"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import type { Job } from "@/sites/types";
import { ease } from "./motion";
import { PreTitle } from "./ui";

/** Header for a single case study: title on the cream background, then a wide parallax image with key stats. */
export default function WorkHero({ item }: { item: Job }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);

  const stats = (
    [
      ["Car", item.car && `${item.car} · ${item.year}`],
      ["When", !item.car && item.when],
      ["Category", item.category],
      ["Repair time", item.time],
      ["Final bill", item.paid],
    ] as [string, string | false | undefined][]
  ).filter((s): s is [string, string] => !!s[1]);

  return (
    <section className="pt-8 lg:pt-12">
      <div className="container-site mb-10">
        <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, ease }}>
          <Link href="/work" className="group mb-10 inline-flex items-center gap-2 text-sm font-medium text-ink">
            <span className="transition-transform group-hover:-translate-x-1">←</span> All work
          </Link>
        </motion.div>
        <div className="grid items-end gap-6 lg:grid-cols-[1.5fr_1fr]">
          <div>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease, delay: 0.1 }}>
              <PreTitle>{item.car}</PreTitle>
            </motion.div>
            <h1 className="overflow-hidden text-[clamp(2.4rem,6vw,5.5rem)] font-semibold leading-[0.98]">
              <motion.span className="block" initial={{ y: "105%" }} animate={{ y: 0 }} transition={{ duration: 1, ease, delay: 0.15 }}>
                {item.title}
              </motion.span>
            </h1>
          </div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease, delay: 0.35 }}
            className="text-lg lg:pb-2"
          >
            {item.quote ? (
              <>
                “{item.quote}” <span className="text-ink">— {item.customer}</span>
              </>
            ) : (
              item.summary
            )}
          </motion.p>
        </div>
      </div>

      <div className="container-full">
        <motion.div
          ref={ref}
          initial={{ clipPath: "inset(8% 4% 8% 4% round 20px)" }}
          animate={{ clipPath: "inset(0% 0% 0% 0% round 20px)" }}
          transition={{ duration: 1.3, ease, delay: 0.2 }}
          className="relative h-[min(70vh,720px)] min-h-[380px] overflow-hidden rounded-card"
        >
          <motion.div style={{ y }} className="absolute inset-0 -top-[14%] h-[128%]">
            <Image src={item.image} alt={`${item.car} — ${item.title}`} fill priority sizes="100vw" className="object-cover" />
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
          <div className={`absolute inset-x-0 bottom-0 grid grid-cols-2 gap-px bg-white/10 backdrop-blur-md ${stats.length === 4 ? "md:grid-cols-4" : "md:grid-cols-3"}`}>
            {stats.map(([k, v], i) => (
              <motion.div
                key={k}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease, delay: 0.8 + i * 0.08 }}
                className="bg-black/40 px-5 py-4 sm:px-8 sm:py-6"
              >
                <div className="mono-label mb-1 text-white/60">{k}</div>
                <div className="text-lg font-medium text-white sm:text-xl">{v}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
