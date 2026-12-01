"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Button, Logo } from "./ui";

type Props = {
  slug: string;
  name: string;
  links: { label: string; href: string }[];
  phone?: string;
  phoneHref?: string;
  logoIcon?: "car" | "caravan";
  trademark?: boolean;
};

export default function Nav({ slug, name, links, phone, phoneHref, logoIcon, trademark }: Props) {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const { scrollY } = useScroll();
  const rawPath = usePathname();
  // Works on <slug>.localhost/... (rewritten) and on /<slug>/... (direct)
  const pathname = rawPath === `/${slug}` ? "/" : rawPath.startsWith(`/${slug}/`) ? rawPath.slice(slug.length + 1) : rawPath;
  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  // Close the mobile menu and reveal the bar whenever the route changes
  useEffect(() => {
    setOpen(false);
    setHidden(false);
  }, [pathname]);

  // Hide the bar when scrolling down, show it again when scrolling up
  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setHidden(y > prev && y > 200 && !open);
  });

  return (
    <motion.header
      animate={{ y: hidden ? "-100%" : "0%" }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className="sticky top-0 z-50 bg-cream/85 backdrop-blur-md"
    >
      <div className="container-full flex h-20 items-center justify-between">
        <Link href="/" aria-label={`${name} home`}>
          <Logo name={name} icon={logoIcon} trademark={trademark} />
        </Link>

        <nav className="hidden gap-9 lg:flex">
          {links.map((l) => (
            <Link
              key={l.label}
              href={l.href}
              aria-current={isActive(l.href) ? "page" : undefined}
              className="group relative py-1 font-medium text-ink"
            >
              {l.label}
              {isActive(l.href) ? (
                <motion.span layoutId="nav-underline" className="absolute bottom-0 left-0 h-px w-full bg-current" />
              ) : (
                <span className="absolute bottom-0 left-0 h-px w-full origin-left scale-x-0 bg-current transition-transform duration-300 group-hover:scale-x-100" />
              )}
            </Link>
          ))}
        </nav>

        {phone && phoneHref ? (
          <div className="hidden lg:block">
            <Button href={phoneHref}>Call&nbsp; {phone}</Button>
          </div>
        ) : (
          <span className="hidden lg:block" />
        )}

        <button
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          className="relative size-10 lg:hidden"
        >
          <motion.span animate={open ? { rotate: 45, y: 0 } : { rotate: 0, y: -4 }} className="absolute left-2 right-2 top-1/2 h-0.5 bg-ink" />
          <motion.span animate={open ? { rotate: -45, y: 0 } : { rotate: 0, y: 4 }} className="absolute left-2 right-2 top-1/2 h-0.5 bg-ink" />
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.2, 0.7, 0.2, 1] }}
            className="overflow-hidden border-b border-line lg:hidden"
          >
            <div className="container-full flex flex-col pb-5">
              {links.map((l, i) => (
                <motion.div
                  key={l.label}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * i + 0.1 }}
                  className="border-b border-line"
                >
                  <Link
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className={`flex items-center justify-between py-3.5 text-xl font-medium ${isActive(l.href) ? "text-ink" : "text-gray-3"}`}
                  >
                    {l.label}
                    {isActive(l.href) && <span className="size-2 rounded-full bg-brand" />}
                  </Link>
                </motion.div>
              ))}
              {phone && phoneHref && (
                <Button href={phoneHref} className="mt-5">
                  Call&nbsp; {phone}
                </Button>
              )}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
