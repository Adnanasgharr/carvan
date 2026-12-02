"use client";

import { motion, type Variants } from "framer-motion";

/**
 * Motion matches the MotoCare original (Webflow ix3 + GSAP):
 *  - scroll reveal: items fade up 20px, 0.8s, 0.2s stagger, triggered when the section's top reaches 80% of the viewport
 *  - load reveal:   items fade up 20px with a 0.2s stagger
 */
export const ease = [0.25, 1, 0.5, 1] as const; // ≈ GSAP power3.out
const VIEWPORT = { once: true, margin: "0px 0px -20% 0px" } as const; // "top 80%"
const DURATION = 0.8;
const STAGGER = 0.2;
const RISE = 20;

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  as?: "div" | "li" | "article" | "figure" | "section";
};

/** Fades + rises 20px once it scrolls into view. */
export function Reveal({ children, className, delay = 0, y = RISE, as = "div" }: RevealProps) {
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT}
      transition={{ duration: DURATION, ease, delay }}
    >
      {children}
    </Tag>
  );
}

const staggerParent: Variants = { hidden: {}, show: { transition: { staggerChildren: STAGGER } } };
export const staggerChild: Variants = {
  hidden: { opacity: 0, y: RISE },
  show: { opacity: 1, y: 0, transition: { duration: DURATION, ease } },
};

/** Section whose <StaggerItem> children reveal one after another (0.2s apart). */
export function Stagger({ children, className, as = "div" }: Omit<RevealProps, "delay" | "y">) {
  const Tag = motion[as];
  return (
    <Tag className={className} variants={staggerParent} initial="hidden" whileInView="show" viewport={VIEWPORT}>
      {children}
    </Tag>
  );
}

export function StaggerItem({ children, className, as = "div" }: Omit<RevealProps, "delay" | "y">) {
  const Tag = motion[as];
  return (
    <Tag className={className} variants={staggerChild}>
      {children}
    </Tag>
  );
}

/** Page-load reveal (hero items): pass index i for the 0.2s stagger. */
export function LoadReveal({ children, className, i = 0 }: { children: React.ReactNode; className?: string; i?: number }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: RISE }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: DURATION, ease, delay: 0.15 + i * STAGGER }}
    >
      {children}
    </motion.div>
  );
}

/** Static number (the original shows stats without counting animations). */
export function Counter({ value, decimals = 0, suffix = "", prefix = "" }: { value: number; decimals?: number; suffix?: string; prefix?: string }) {
  return <span>{prefix + value.toFixed(decimals) + suffix}</span>;
}
