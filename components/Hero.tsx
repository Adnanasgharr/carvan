"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import type { Site } from "@/sites/types";
import { LoadReveal } from "./motion";
import { PreTitle } from "./ui";

/** Pill inputs as in the original hero form */
export const pillField =
  "w-full rounded-full border border-line bg-white px-5 py-3 text-[15px] text-ink outline-none transition-colors placeholder:text-gray-4 focus:border-ink";

type Props = { hero: Site["home"]["hero"]; email?: string; serviceOptions: string[] };

export default function Hero({ hero, email, serviceOptions }: Props) {
  const [sent, setSent] = useState(false);

  return (
    <section className="container-full">
      <div className="relative flex min-h-[min(86vh,780px)] flex-col justify-end overflow-hidden rounded-card bg-ink lg:flex-row lg:items-end lg:justify-between">
        <Image src={hero.image} alt={hero.imageAlt} fill priority sizes="100vw" className="object-cover" />
        {/* original: linear-gradient(270deg, transparent 50%, black), opacity .7 */}
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(270deg,transparent_50%,#000)] opacity-70" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 to-transparent lg:hidden" />

        <div className="relative z-10 w-full max-w-[800px] px-5 pb-8 pt-40 sm:px-10 lg:pb-[50px] lg:pl-20 lg:pr-[30px]">
          <LoadReveal i={0}>
            <PreTitle tone="light">{hero.label}</PreTitle>
          </LoadReveal>
          <LoadReveal i={1}>
            <h1 className="text-[clamp(2.6rem,7vw,6.25rem)] font-semibold leading-[1.05] text-white">
              {hero.lines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </h1>
          </LoadReveal>
        </div>

        <LoadReveal i={2} className="relative z-10 w-full p-4 sm:p-6 lg:max-w-[500px] lg:pb-[30px] lg:pl-[70px] lg:pr-[30px]">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
              e.currentTarget.reset();
            }}
            className="grid gap-4 rounded-[16px] bg-white p-[30px]"
          >
            <h2 className="mb-1 text-[22px]">{hero.formTitle}</h2>
            <label className="grid gap-2 text-sm font-medium text-ink">
              Full name*
              <input required name="name" placeholder="Enter your full name" className={pillField} />
            </label>
            <label className="grid gap-2 text-sm font-medium text-ink">
              Email address*
              <input required type="email" name="email" placeholder={email ?? "you@example.com"} className={pillField} />
            </label>
            <label className="grid gap-2 text-sm font-medium text-ink">
              Phone number*
              <input required type="tel" name="phone" placeholder="Your phone number" className={pillField} />
            </label>
            <label className="grid gap-2 text-sm font-medium text-ink">
              Service
              <select name="service" className={pillField} defaultValue="">
                <option value="">Select…</option>
                {serviceOptions.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </label>
            <button type="submit" className="group relative isolate overflow-hidden rounded-full bg-brand px-6 py-3 text-[15px] font-medium text-ink">
              <span aria-hidden="true" className="absolute inset-0 -z-10 -translate-y-[105%] bg-ink transition-transform duration-[350ms] ease-out group-hover:translate-y-0" />
              <span className="transition-colors duration-[350ms] group-hover:text-white">Book appointment</span>
            </button>
            <AnimatePresence>
              {sent && (
                <motion.p
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="overflow-hidden rounded-[10px] bg-[#e8f7e5] px-4 py-2.5 text-sm text-[#24632a]"
                >
                  Your form has been submitted successfully. Thank you!
                </motion.p>
              )}
            </AnimatePresence>
          </form>
        </LoadReveal>
      </div>
    </section>
  );
}
