"use client";

import { AnimatePresence, motion } from "framer-motion";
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
  const rawPath = usePathname();
  // Works on <slug>.localhost/... (rewritten) and on /<slug>/... (direct)
  const pathname = rawPath === `/${slug}` ? "/" : rawPath.startsWith(`/${slug}/`) ? rawPath.slice(slug.length + 1) : rawPath;
  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  // Close the mobile menu whenever the route changes
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    // Original: transparent navbar, 20px vertical padding, not sticky
    <header className="relative z-50 py-5">
      <div className="container-full flex h-11 items-center justify-between">
        <Link href="/" aria-label={`${name} home`}>
          <Logo name={name} icon={logoIcon} trademark={trademark} />
        </Link>

        <nav className="hidden gap-9 lg:flex">
          {links.map((l) => (
            <Link
              key={l.label}
              href={l.href}
              aria-current={isActive(l.href) ? "page" : undefined}
              className={`text-[17px] text-ink underline-offset-4 transition-[text-decoration-color] duration-300 hover:underline hover:decoration-ink ${
                isActive(l.href) ? "underline decoration-ink" : "decoration-transparent"
              }`}
            >
              {l.label}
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
            className="absolute inset-x-0 top-full overflow-hidden border-b border-line bg-cream lg:hidden"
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
    </header>
  );
}
