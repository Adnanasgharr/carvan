"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { ease } from "./motion";


const field =
  "w-full rounded-[22px] border border-line bg-white px-5 py-3 text-[15px] text-ink outline-none transition-colors placeholder:text-gray-4 focus:border-ink";
const labelCls = "grid gap-1.5 text-sm font-medium text-ink";

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      whileTap={{ scale: 0.95 }}
      className={`relative rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
        active ? "border-ink text-white" : "border-line text-ink hover:border-ink"
      }`}
    >
      {active && <motion.span className="absolute inset-0 rounded-full bg-ink" initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} />}
      <span className="relative">{children}</span>
    </motion.button>
  );
}

/** presets: service slug (from ?service=) → which "What does it need?" chip to pre-select */
type Props = { needs: string[]; days: string[]; presets: Record<string, string>; note?: string; successText?: string };

const DEFAULT_NOTE = "No deposit · free inspection & quote first · we confirm by phone";
const DEFAULT_SUCCESS = "Thanks — a mechanic will call you shortly to confirm a time and talk through the free inspection.";

export default function BookingForm({ needs: needOptions, days, presets, note = DEFAULT_NOTE, successText = DEFAULT_SUCCESS }: Props) {
  const params = useSearchParams();
  const preset = presets[params.get("service") ?? ""];
  const [needs, setNeeds] = useState<string[]>(preset ? [preset] : []);
  const [day, setDay] = useState<string>("");
  const [sent, setSent] = useState(false);

  const toggleNeed = (n: string) => setNeeds((cur) => (cur.includes(n) ? cur.filter((x) => x !== n) : [...cur, n]));

  return (
    <div className="relative overflow-hidden rounded-card bg-white p-6 shadow-[0_30px_60px_rgba(44,37,34,0.06)] sm:p-10">
      <AnimatePresence mode="wait" initial={false}>
        {sent ? (
          <motion.div
            key="done"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5, ease }}
            className="grid min-h-[480px] place-items-center text-center"
          >
            <div className="grid justify-items-center gap-4">
              <motion.svg viewBox="0 0 52 52" className="size-20" initial="hidden" animate="show">
                <motion.circle
                  cx="26" cy="26" r="24" className="fill-brand"
                  variants={{ hidden: { scale: 0 }, show: { scale: 1, transition: { duration: 0.5, ease } } }}
                  style={{ originX: "50%", originY: "50%" }}
                />
                <motion.path
                  d="M15 27l7 7 15-16" fill="none" stroke="#000" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"
                  variants={{ hidden: { pathLength: 0 }, show: { pathLength: 1, transition: { duration: 0.5, delay: 0.35 } } }}
                />
              </motion.svg>
              <h2 className="text-3xl">Booking request sent.</h2>
              <p className="max-w-sm">{successText}</p>
              <button
                onClick={() => {
                  setSent(false);
                  setNeeds([]);
                  setDay("");
                }}
                className="mt-2 rounded-full border border-line px-6 py-3 text-[15px] font-medium text-ink transition hover:bg-ink hover:text-white"
              >
                Send another request
              </button>
            </div>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5, ease }}
            onSubmit={(e) => {
              e.preventDefault();
              // TODO: send `new FormData(e.currentTarget)` + needs + day to your backend / email service
              setSent(true);
            }}
            className="grid gap-5"
          >
            <h2 className="text-2xl">A few quick details</h2>

            <div className="grid gap-5 sm:grid-cols-2">
              <label className={labelCls}>
                Full name*
                <input required name="name" placeholder="Enter your full name" className={field} />
              </label>
              <label className={labelCls}>
                Email address
                <input type="email" name="email" placeholder="you@example.com" className={field} />
              </label>
              <label className={labelCls}>
                Phone number*
                <input required type="tel" name="phone" placeholder="Your phone number" className={field} />
              </label>
              <label className={labelCls}>
                Reg plate*
                <input required name="reg" placeholder="e.g. BD18 KXV" className={`${field} uppercase placeholder:normal-case`} />
              </label>
            </div>

            <fieldset className="grid gap-2.5">
              <legend className="mb-2.5 text-sm font-medium text-ink">What does it need?</legend>
              <div className="flex flex-wrap gap-2">
                {needOptions.map((n) => (
                  <Chip key={n} active={needs.includes(n)} onClick={() => toggleNeed(n)}>
                    {n}
                  </Chip>
                ))}
              </div>
            </fieldset>

            <fieldset className="grid gap-2.5">
              <legend className="mb-2.5 text-sm font-medium text-ink">Preferred day</legend>
              <div className="flex flex-wrap gap-2">
                {days.map((d) => (
                  <Chip key={d} active={day === d} onClick={() => setDay(day === d ? "" : d)}>
                    {d}
                  </Chip>
                ))}
              </div>
            </fieldset>

            <label className={labelCls}>
              Message
              <textarea name="message" rows={4} placeholder="Tell us what's going on — noises, warning lights, anything useful." className={`${field} resize-y`} />
            </label>

            <div className="flex flex-col items-start gap-4 border-t border-line pt-5 sm:flex-row sm:items-center sm:justify-between">
              {note ? <p className="mono-label text-gray-3">{note}</p> : <span />}
              <button
                type="submit"
                className="group relative isolate overflow-hidden whitespace-nowrap rounded-full bg-brand px-[26px] py-3 text-[15px] font-medium text-ink"
              >
                <span aria-hidden="true" className="absolute inset-0 -z-10 -translate-y-[105%] bg-ink transition-transform duration-[350ms] ease-out group-hover:translate-y-0" />
                <span className="transition-colors duration-[350ms] group-hover:text-white">Request booking</span>
              </button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
