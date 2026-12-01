"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import type { Site } from "@/sites/types";
import { Reveal, Stagger, StaggerItem, ease } from "./motion";
import { PreTitle } from "./ui";

type Props = { name: string; guarantee?: Site["guarantee"]; quote?: Site["quoteExample"] };

export default function Guarantee({ name, guarantee, quote }: Props) {
  return (
    <section className="pb-20 lg:pb-[120px]">
      <div className="container-site">
        {guarantee && (
        <Reveal className="mb-20 grid overflow-hidden rounded-card bg-ink lg:mb-[120px] lg:grid-cols-2">
          <div className="flex flex-col justify-between gap-10 p-6 sm:p-[60px]">
            <div>
              <PreTitle tone="yellow">{guarantee.label}</PreTitle>
              <h2 className="text-[clamp(2.5rem,5vw,4.5rem)] font-semibold leading-none text-white">{guarantee.title}</h2>
            </div>
            <div className="flex flex-wrap gap-2.5">
              {guarantee.badges.map((b) => (
                <span key={b} className="rounded-full border border-white/20 px-4 py-2 text-sm text-white">
                  {b}
                </span>
              ))}
            </div>
          </div>
          <div className="relative grid min-h-[360px] place-items-center sm:min-h-[520px]">
            <Image src={guarantee.image} alt="" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover opacity-70" />
            {/* Rotating seal */}
            <motion.div
              initial={{ scale: 0.4, rotate: -90, opacity: 0 }}
              whileInView={{ scale: 1, rotate: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 1.1, ease }}
              className="relative flex size-[190px] flex-col items-center justify-center rounded-full bg-brand text-center text-ink shadow-[0_0_0_10px_color-mix(in_srgb,var(--color-brand)_25%,transparent)] sm:size-60"
            >
              <motion.svg
                viewBox="0 0 200 200"
                className="absolute inset-2"
                animate={{ rotate: 360 }}
                transition={{ duration: 30, ease: "linear", repeat: Infinity }}
                aria-hidden="true"
              >
                <defs>
                  <path id="seal-circle" d="M100,100 m-88,0 a88,88 0 1,1 176,0 a88,88 0 1,1 -176,0" />
                </defs>
                <text className="font-mono text-[11px] uppercase tracking-[0.25em]" fill="currentColor">
                  <textPath href="#seal-circle">{guarantee.seal.ring}</textPath>
                </text>
              </motion.svg>
              <div className="text-[60px] font-extrabold leading-none sm:text-[80px]">{guarantee.seal.number}</div>
              <div className="text-sm">{guarantee.seal.text}</div>
            </motion.div>
          </div>
        </Reveal>
        )}

        {quote && (
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-[60px]">
          <Reveal>
            <PreTitle>{quote.label}</PreTitle>
            <h2 className="h-display">{quote.title}</h2>
            <Stagger as="div" className="mt-8 grid gap-3.5">
              {quote.checklist.map((c) => (
                <StaggerItem key={c} className="flex gap-3 text-lg text-ink">
                  <span className="grid size-6 flex-none place-items-center rounded-full bg-brand text-xs font-bold">✓</span>
                  {c}
                </StaggerItem>
              ))}
            </Stagger>
          </Reveal>

          <motion.div
            initial={{ opacity: 0, y: 60, rotate: -4 }}
            whileInView={{ opacity: 1, y: 0, rotate: 1.5 }}
            whileHover={{ rotate: 0, scale: 1.02 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.9, ease }}
            className="rounded-card bg-white p-6 text-[15px] shadow-[0_30px_60px_rgba(44,37,34,0.08)] sm:p-9"
          >
            <div className="flex items-center justify-between border-b border-dashed border-line pb-4">
              <strong className="text-xl text-ink">{name}</strong>
              <span className="mono-label">{quote.receipt.code}</span>
            </div>
            <div className="mono-label -mx-3.5 my-4 flex justify-between rounded-lg bg-cream px-3.5 py-3 text-ink">
              <span>{quote.receipt.car}</span>
              <span>{quote.receipt.plate}</span>
            </div>
            {quote.receipt.lines.map(([l, v]) => (
              <div key={l} className="flex justify-between border-b border-line py-3 text-ink">
                <span>{l}</span>
                <span>{v}</span>
              </div>
            ))}
            <div className="flex justify-between border-b border-line py-3">
              <span>{quote.receipt.vat[0]}</span>
              <span>{quote.receipt.vat[1]}</span>
            </div>
            <div className="flex items-center justify-between pb-4 pt-5">
              <span className="mono-label">Fixed total</span>
              <strong className="text-[40px] font-semibold text-ink">{quote.receipt.total}</strong>
            </div>
            <div className="flex items-center gap-2.5 rounded-[10px] bg-gray-6 px-4 py-3 text-ink">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-brand opacity-75" />
                <span className="relative inline-flex size-2 rounded-full bg-brand" />
              </span>
              Awaiting your approval
            </div>
          </motion.div>
        </div>
        )}
      </div>
    </section>
  );
}
