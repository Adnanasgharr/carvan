"use client";

import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { useState } from "react";
import type { Heading, Job } from "@/sites/types";
import { Reveal, ease } from "./motion";
import { PreTitle } from "./ui";
import WorkCard from "./WorkCard";

export default function WorkGrid({ items: all, heading }: { items: Job[]; heading: Heading & { text: string } }) {
  // Filters come from the jobs themselves, in first-seen order
  const workCategories = ["All", ...Array.from(new Set(all.map((c) => c.category)))];
  const [filter, setFilter] = useState("All");
  const items = filter === "All" ? all : all.filter((c) => c.category === filter);
  const counts = Object.fromEntries(
    workCategories.map((c) => [c, c === "All" ? all.length : all.filter((x) => x.category === c).length]),
  );

  return (
    <section id="work-grid" className="pb-20 lg:pb-[120px]">
      <div className="container-site">
        <Reveal className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <div>
            <PreTitle>{heading.label}</PreTitle>
            <h2 className="h-display">{heading.title}</h2>
          </div>
          <p className="max-w-sm">{heading.text}</p>
        </Reveal>

        {/* Filter pills with a sliding active background */}
        <Reveal className="mb-10">
          <div role="tablist" aria-label="Filter by category" className="flex flex-wrap gap-2">
            {workCategories.map((c) => {
              const active = filter === c;
              return (
                <button
                  key={c}
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(c)}
                  className={`relative rounded-full px-4 py-2.5 text-sm font-medium transition-colors ${
                    active ? "text-white" : "text-ink hover:bg-white"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="work-filter-pill"
                      className="absolute inset-0 rounded-full bg-ink"
                      transition={{ type: "spring", stiffness: 400, damping: 34 }}
                    />
                  )}
                  <span className="relative">
                    {c} <span className={active ? "text-white/60" : "text-gray-4"}>{counts[c]}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </Reveal>

        <LayoutGroup>
          <motion.div layout className="grid grid-flow-dense gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout" initial={false}>
              {items.map((item, i) => {
                const large = filter === "All" && !!item.featured;
                return (
                  <motion.div
                    key={item.slug}
                    layout
                    initial={{ opacity: 0, scale: 0.92, y: 30 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.92 }}
                    transition={{ duration: 0.5, ease, delay: Math.min(i, 6) * 0.04 }}
                    className={large ? "sm:col-span-2" : ""}
                  >
                    <WorkCard item={item} large={large} />
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </motion.div>
        </LayoutGroup>
      </div>
    </section>
  );
}
