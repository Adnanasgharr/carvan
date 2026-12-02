"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import type { Site } from "@/sites/types";
import { Reveal } from "./motion";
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

/** Original: CTA photo block (rounded top) joined to a dark footer (rounded bottom) with a giant brand marquee. */
export default function Footer({ name, links, contact, socials = [], footer, logoIcon, trademark, bookLabel }: Props) {
  const [subscribed, setSubscribed] = useState(false);
  const ctaRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ctaRef, offset: ["start end", "end end"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1.25, 1]);

  return (
    <footer className="container-full pb-4 lg:pb-[30px]">
      {/* CTA */}
      <div ref={ctaRef} className="relative grid min-h-[620px] place-items-center overflow-hidden rounded-t-card bg-ink text-center">
        <motion.div style={{ scale }} className="absolute inset-0">
          <Image src={footer.ctaImage} alt="" fill sizes="100vw" className="object-cover" />
        </motion.div>
        <div className="absolute inset-0 bg-black/60" />
        <Reveal className="relative grid justify-items-center px-6 py-20">
          <PreTitle tone="muted">{footer.ctaLabel}</PreTitle>
          <h2 className="mb-12 max-w-[11ch] text-[clamp(3rem,8vw,7rem)] font-medium leading-none tracking-[-0.03em] text-white">{footer.ctaTitle}</h2>
          <div className="flex flex-wrap justify-center gap-5">
            <Button href="/contact" variant="glass">
              {bookLabel}
            </Button>
            {contact.phone && contact.phoneHref && <Button href={contact.phoneHref}>Call&nbsp; {contact.phone}</Button>}
          </div>
        </Reveal>
      </div>

      {/* Footer */}
      <div className="overflow-hidden rounded-b-card bg-gray-1 px-6 text-white sm:px-[30px]">
        <div className="grid gap-12 py-16 sm:px-[50px] lg:grid-cols-[1fr_1.5fr] lg:py-24">
          <div className="max-w-[360px]">
            <Link href="/">
              <Logo name={name} light icon={logoIcon} trademark={trademark} />
            </Link>
            <p className="mt-6 text-white/60">{footer.blurb}</p>
            {footer.newsletter !== false && (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSubscribed(true);
                  e.currentTarget.reset();
                }}
                className="mt-10 flex items-center gap-2.5"
              >
                <input
                  required
                  type="email"
                  aria-label="Email"
                  placeholder={subscribed ? "Thanks — you're subscribed" : contact.email ?? "Your email"}
                  className="min-w-0 flex-1 rounded-full border border-white/10 bg-transparent px-5 py-2.5 text-[15px] text-white outline-none placeholder:text-white/40 focus:border-white/40"
                />
                <button
                  aria-label="Subscribe"
                  className="grid size-[42px] flex-none place-items-center rounded-full bg-brand text-ink transition-colors duration-300 hover:bg-white"
                >
                  <svg viewBox="0 0 20 20" className="size-5" aria-hidden="true">
                    <path d="M3 10h13m-5-5 5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
              </form>
            )}
          </div>

          <div className="grid gap-10 sm:grid-cols-[1fr_1fr_1.4fr]">
            <FooterCol title="Pages links">
              {links.map((l) => (
                <Link key={l.label} href={l.href} className="underline-offset-4 hover:underline">
                  {l.label}
                </Link>
              ))}
            </FooterCol>
            <FooterCol title="Utility links">
              <a href="#" className="underline-offset-4 hover:underline">Privacy Policy</a>
              <a href="#" className="underline-offset-4 hover:underline">Terms</a>
            </FooterCol>
            <FooterCol title="Visit">
              {contact.address && (
                <a href={contact.directions} className="underline-offset-4 hover:underline">
                  {contact.address.map((line, i) => (
                    <span key={line}>
                      {i > 0 && <br />}
                      {line}
                    </span>
                  ))}
                </a>
              )}
              {contact.hoursSummary && <span>{contact.hoursSummary}</span>}
              {contact.phone && contact.phoneHref && (
                <a href={contact.phoneHref} className="underline-offset-4 hover:underline">
                  {contact.phone}
                </a>
              )}
              {socials.length > 0 && (
                <>
                  <div className="mono-label mt-4 text-sm text-gray-4">Social</div>
                  <div className="flex gap-5">
                    {socials.map((s) => (
                      <a key={s.label} href={s.href} aria-label={s.label} className="text-white transition-opacity duration-[350ms] hover:opacity-60">
                        <SocialIcon label={s.label} fallback={s.icon} />
                      </a>
                    ))}
                  </div>
                </>
              )}
            </FooterCol>
          </div>
        </div>

        <div className="border-y border-white/10 py-6">
          <Marquee duration={100}>
            {Array.from({ length: 4 }).map((_, i) => (
              <span key={i} className="whitespace-nowrap pr-[0.4em] text-[clamp(4rem,11vw,10rem)] font-bold uppercase leading-none tracking-[-0.02em] text-gray-2" aria-hidden="true">
                {`${name} -`}
              </span>
            ))}
          </Marquee>
        </div>

        <div className="py-8 font-mono text-sm text-gray-4 sm:px-[50px]">
          © {new Date().getFullYear()}{` ${name}. All rights reserved.`}
        </div>
      </div>
    </footer>
  );
}

/** Line social icons (matches the original's outline style). */
function SocialIcon({ label, fallback }: { label: string; fallback: string }) {
  const p = { fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  const l = label.toLowerCase();
  if (l.includes("facebook"))
    return (
      <svg viewBox="0 0 24 24" className="size-6" aria-hidden="true">
        <path {...p} d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8a0 0 0 0 1 0 0Z" />
      </svg>
    );
  if (l.includes("instagram"))
    return (
      <svg viewBox="0 0 24 24" className="size-6" aria-hidden="true">
        <rect {...p} x="3" y="3" width="18" height="18" rx="5" />
        <circle {...p} cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
      </svg>
    );
  if (l === "x" || l.includes("twitter"))
    return (
      <svg viewBox="0 0 24 24" className="size-6" aria-hidden="true">
        <path {...p} d="M4 4l16 16M20 4 4 20" />
      </svg>
    );
  return <span className="text-lg font-semibold">{fallback}</span>;
}

function FooterCol({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-4">
      <div className="mono-label mb-2 text-sm text-gray-4">{title}</div>
      {children}
    </div>
  );
}
