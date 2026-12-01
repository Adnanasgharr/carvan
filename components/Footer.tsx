"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import type { Site } from "@/sites/types";
import { ease } from "./motion";
import { Marquee } from "./Ticker";
import { Button, Logo, PreTitle } from "./ui";

type Props = {
  name: string;
  links: { label: string; href: string }[];
  contact: Site["contact"];
  socials?: Site["socials"];
  footer: Site["footer"];
  logoIcon?: "car" | "caravan";
  trademark?: boolean;
  bookLabel: string;
};

export default function Footer({ name, links, contact, socials = [], footer, logoIcon, trademark, bookLabel }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1.25, 1]);
  const [subscribed, setSubscribed] = useState(false);

  return (
    <footer className="container-full pb-4 lg:pb-[30px]">
      {/* CTA */}
      <div ref={ref} className="relative grid min-h-[560px] place-items-center overflow-hidden rounded-card bg-ink text-center">
        <motion.div style={{ scale }} className="absolute inset-0">
          <Image src={footer.ctaImage} alt="" fill sizes="100vw" className="object-cover opacity-45" />
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.9, ease }}
          className="relative grid justify-items-center px-6 py-16"
        >
          <PreTitle tone="light">{footer.ctaLabel}</PreTitle>
          <h2 className="mb-9 max-w-[12ch] text-[clamp(3rem,9vw,8rem)] font-semibold leading-[0.95] text-white">{footer.ctaTitle}</h2>
          <div className="flex flex-wrap justify-center gap-3">
            <Button href="/contact" variant="light">
              {bookLabel}
            </Button>
            {contact.phone && contact.phoneHref && <Button href={contact.phoneHref}>Call&nbsp; {contact.phone}</Button>}
          </div>
        </motion.div>
      </div>

      {/* Main */}
      <div className="mt-2.5 overflow-hidden rounded-card bg-gray-1 text-white/70">
        <div className="grid gap-10 p-6 sm:p-[60px] md:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1.3fr]">
          <div>
            <Link href="/">
              <Logo name={name} light icon={logoIcon} trademark={trademark} />
            </Link>
            <p className="my-5 max-w-[380px]">{footer.blurb}</p>
            {footer.newsletter !== false && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSubscribed(true);
                e.currentTarget.reset();
              }}
              className="flex max-w-[420px] flex-col gap-2 sm:flex-row"
            >
              <input
                required
                type="email"
                aria-label="Email"
                placeholder="Enter your email"
                className="min-w-0 flex-1 rounded-full border border-white/10 bg-white/5 px-4.5 py-3 text-sm text-white outline-none placeholder:text-white/40 focus:border-white/40"
              />
              <button className="rounded-full bg-brand px-6 py-3 text-[15px] font-medium text-ink transition hover:bg-brand-light">
                {subscribed ? "Subscribed ✓" : "Subscribe"}
              </button>
            </form>
            )}
          </div>

          <FooterCol title="Pages links">
            {links.map((l) => (
              <Link key={l.label} href={l.href} className="transition-colors hover:text-brand">
                {l.label}
              </Link>
            ))}
          </FooterCol>

          <FooterCol title="Utility links">
            <a href="#" className="transition-colors hover:text-brand">Privacy Policy</a>
            <a href="#" className="transition-colors hover:text-brand">Terms</a>
          </FooterCol>

          <FooterCol title="Visit">
            {contact.address && (
              <a href={contact.directions} className="transition-colors hover:text-brand">
                {contact.address.map((line, i) => (
                  <span key={line}>
                    {i > 0 && <br />}
                    {line}
                  </span>
                ))}
              </a>
            )}
            {contact.phone && contact.phoneHref && (
              <a href={contact.phoneHref} className="transition-colors hover:text-brand">{contact.phone}</a>
            )}
            {contact.hoursSummary && <span>{contact.hoursSummary}</span>}
            {socials.length > 0 && <div className="mono-label mt-4 text-white">Social</div>}
            <div className="flex gap-2">
              {socials.map((s) => (
                <motion.a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  whileHover={{ y: -3 }}
                  className="grid size-10 place-items-center rounded-full border border-white/15 text-white transition-colors hover:bg-brand hover:text-ink"
                >
                  {s.icon}
                </motion.a>
              ))}
            </div>
          </FooterCol>
        </div>

        <div className="border-t border-white/10 px-6 py-6 text-sm text-white/60 sm:px-[60px]">
          © {new Date().getFullYear()}{` ${name}. All rights reserved.`}
        </div>

        <Marquee duration={30} className="pb-8 pt-2.5">
          {Array.from({ length: 6 }).map((_, i) => (
            <span key={i} className="whitespace-nowrap pr-8 text-[clamp(4rem,12vw,11rem)] font-extrabold leading-none tracking-[-0.03em] text-white/[0.06]" aria-hidden="true">
              {`${name} —`}
            </span>
          ))}
        </Marquee>
      </div>
    </footer>
  );
}

function FooterCol({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-3">
      <div className="mono-label mb-1.5 text-white">{title}</div>
      {children}
    </div>
  );
}
