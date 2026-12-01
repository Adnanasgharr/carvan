"use client";

import Image from "next/image";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import type { Site } from "@/sites/types";
import { ease } from "./motion";
import { PreTitle } from "./ui";

const field =
  "w-full rounded-lg border border-line bg-cream px-3.5 py-3 text-sm text-ink outline-none transition focus:border-ink";

type Props = { hero: Site["home"]["hero"]; email?: string; serviceOptions: string[] };

export default function Hero({ hero, email, serviceOptions }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const [sent, setSent] = useState(false);

  return (
    <section className="container-full">
      <div
        ref={ref}
        className="relative flex min-h-[min(86vh,860px)] flex-col items-start justify-end gap-8 overflow-hidden rounded-card p-5 sm:p-10 lg:flex-row lg:items-end lg:justify-between lg:p-[60px]"
      >
        <motion.div
          style={{ y: imgY }}
          initial={{ scale: 1.15 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2.2, ease }}
          className="absolute inset-0 -top-[10%] h-[120%]"
        >
          <Image src={hero.image} alt={hero.imageAlt} fill priority sizes="100vw" className="object-cover" />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/15 to-black/65" />

        <div className="relative z-10 pt-24 lg:pt-0">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease, delay: 0.3 }}>
            <PreTitle tone="light">{hero.label}</PreTitle>
          </motion.div>
          <h1 className="text-[clamp(2.6rem,7vw,6.25rem)] font-semibold leading-[0.95] text-white">
            {hero.lines.map((line, i) => (
              <span key={line} className="block overflow-hidden pb-1">
                <motion.span
                  className="block"
                  initial={{ y: "110%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 1, ease, delay: 0.4 + i * 0.12 }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>
        </div>

        <motion.form
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease, delay: 0.6 }}
          onSubmit={(e) => {
            e.preventDefault();
            setSent(true);
            e.currentTarget.reset();
          }}
          className="relative z-10 grid w-full gap-3.5 self-stretch rounded-2xl bg-white p-7 shadow-[0_20px_60px_rgba(0,0,0,0.25)] lg:max-w-[420px] lg:self-center"
        >
          <h2 className="mb-1.5 text-[22px]">{hero.formTitle}</h2>
          <label className="grid gap-1.5 text-sm font-medium text-ink">
            Full name*
            <input required name="name" placeholder="Enter your full name" className={field} />
          </label>
          <label className="grid gap-1.5 text-sm font-medium text-ink">
            Email address*
            <input required type="email" name="email" placeholder={email ?? "you@example.com"} className={field} />
          </label>
          <label className="grid gap-1.5 text-sm font-medium text-ink">
            Phone number*
            <input required type="tel" name="phone" placeholder="Your phone number" className={field} />
          </label>
          <label className="grid gap-1.5 text-sm font-medium text-ink">
            Service
            <select name="service" className={field} defaultValue="">
              <option value="">Select…</option>
              {serviceOptions.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </label>
          <button
            type="submit"
            className="rounded-full bg-brand px-6 py-3.5 text-[15px] font-medium text-ink transition hover:-translate-y-0.5 hover:bg-brand-light"
          >
            Book appointment
          </button>
          <AnimatePresence>
            {sent && (
              <motion.p
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden rounded-lg bg-[#e8f7e5] px-3.5 py-2.5 text-sm text-[#24632a]"
              >
                Your form has been submitted successfully. Thank you!
              </motion.p>
            )}
          </AnimatePresence>
        </motion.form>
      </div>
    </section>
  );
}
