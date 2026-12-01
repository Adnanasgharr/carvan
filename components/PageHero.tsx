"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ease } from "./motion";
import { Button, PreTitle } from "./ui";

type Props = {
  image: string;
  label: string;
  title: string;
  text: string;
  cta?: { label: string; href: string };
};

/** Full-bleed rounded image header used on inner pages. */
export default function PageHero({ image, label, title, text, cta }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "-30%"]);
  const words = title.split(" ");

  return (
    <section className="container-full">
      <div ref={ref} className="relative flex min-h-[min(72vh,720px)] items-end overflow-hidden rounded-card p-5 sm:p-10 lg:p-[60px]">
        <motion.div
          style={{ y: imgY }}
          initial={{ scale: 1.15 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2.2, ease }}
          className="absolute inset-0 -top-[10%] h-[120%]"
        >
          <Image src={image} alt="" fill priority sizes="100vw" className="object-cover" />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-black/30 to-black/75" />

        <motion.div style={{ y: contentY }} className="relative z-10 grid w-full items-end gap-8 pt-28 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease, delay: 0.2 }}>
              <PreTitle tone="light">{label}</PreTitle>
            </motion.div>
            <h1 className="text-[clamp(2.6rem,7vw,6.25rem)] font-semibold leading-[0.95] text-white">
              {words.map((w, i) => (
                <span key={i} className="mr-[0.22em] inline-block overflow-hidden pb-1 align-bottom last:mr-0">
                  <motion.span
                    className="inline-block"
                    initial={{ y: "110%" }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.9, ease, delay: 0.3 + i * 0.07 }}
                  >
                    {w}
                  </motion.span>
                </span>
              ))}
            </h1>
          </div>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease, delay: 0.6 }}
            className="grid justify-items-start gap-6 lg:pb-2"
          >
            <p className="max-w-md text-lg text-white/80">{text}</p>
            {cta && (
              <Button href={cta.href} arrow>
                {cta.label}
              </Button>
            )}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
