"use client";

import { motion } from "framer-motion";

/** Infinite horizontal marquee. Content is rendered twice and shifted by -50% for a seamless loop. */
export function Marquee({ children, duration = 40, className = "" }: { children: React.ReactNode; duration?: number; className?: string }) {
  return (
    <div className={`overflow-hidden ${className}`}>
      <motion.div
        className="flex w-max"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration, ease: "linear", repeat: Infinity }}
      >
        <div className="flex shrink-0 items-center">{children}</div>
        <div className="flex shrink-0 items-center" aria-hidden="true">
          {children}
        </div>
      </motion.div>
    </div>
  );
}

export default function Ticker({ items }: { items: string[] }) {
  return (
    <section aria-label="Highlights" className="border-b border-line py-5">
      <Marquee>
        {items.map((t) => (
          <span key={t} className="flex items-center gap-7 pr-7">
            <span className="mono-label whitespace-nowrap text-gray-3">{t}</span>
            <span className="text-xs text-ink">✦</span>
          </span>
        ))}
      </Marquee>
    </section>
  );
}
