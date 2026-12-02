import Image from "next/image";
import type { Site } from "@/sites/types";
import { Reveal } from "./motion";
import { PreTitle, Tick } from "./ui";

type Props = { name: string; guarantee?: Site["guarantee"]; quote?: Site["quoteExample"] };

/** Original: two cards side by side — dark guarantee card with seal | beige card with a tilted receipt. */
export default function Guarantee({ name, guarantee, quote }: Props) {
  const both = !!(guarantee && quote);
  return (
    <section className="pb-20 lg:pb-[120px]">
      <div className={`container-full grid gap-[30px] ${both ? "lg:grid-cols-[1fr_1.26fr]" : ""}`}>
        {guarantee && (
          <Reveal className="relative flex min-h-[700px] flex-col items-center justify-center overflow-hidden rounded-card bg-ink px-6 py-16 text-center">
            <Image src={guarantee.image} alt="" fill sizes="(min-width:1024px) 45vw, 100vw" className="object-cover opacity-30" />
            <div className="relative flex flex-col items-center">
              <PreTitle tone="muted">{guarantee.label}</PreTitle>
              <h2 className="max-w-[14ch] text-[clamp(2.5rem,4.5vw,4rem)] font-medium leading-[1.05] tracking-[-0.03em] text-white">{guarantee.title}</h2>
              <div className="mt-8 flex max-w-[400px] flex-wrap justify-center gap-3">
                {guarantee.badges.map((b) => (
                  <span key={b} className="rounded-full border border-white/10 bg-white/5 px-5 py-3 text-[15px] text-white backdrop-blur">
                    {b}
                  </span>
                ))}
              </div>
              <div className="mt-12 rounded-full border border-dashed border-white/20 p-3">
                <div className="flex size-[280px] flex-col items-center justify-center rounded-full bg-brand text-center text-ink">
                  <div className="mono-label text-sm">{name}</div>
                  <div className="text-[110px] font-medium leading-none tracking-[-0.04em]">{guarantee.seal.number}</div>
                  <div className="mt-1">{guarantee.seal.text}</div>
                  <div className="mono-label mt-2 text-sm">Guarantee repair</div>
                </div>
              </div>
            </div>
          </Reveal>
        )}

        {quote && (
          <Reveal className="relative flex min-h-[700px] flex-col items-center justify-end gap-10 overflow-hidden rounded-card bg-gray-6 px-6 pb-16 pt-14 text-center">
            {/* checkerboard decoration */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-20 top-10 h-[420px] w-[420px] rotate-[-35deg] opacity-[0.07] [background:repeating-conic-gradient(var(--color-ink)_0_25%,transparent_0_50%)_0_0/40px_40px]"
            />
            <PreTitle className="absolute top-14">{quote.label}</PreTitle>

            <div className="relative mt-16 w-full max-w-[380px] -rotate-3 text-left text-[15px]">
              <div className="flex items-center justify-between rounded-t-[14px] bg-gray-1 px-5 py-3 text-white">
                <span className="flex items-center gap-2 font-medium">
                  <span className="size-2 rounded-full bg-brand" />
                  {name}
                </span>
                <span className="text-xs text-white/60">{quote.receipt.code}</span>
              </div>
              <div className="bg-white px-5 pb-4">
                <div className="flex justify-between py-3 font-mono text-xs uppercase text-gray-3">
                  <span>{quote.receipt.car}</span>
                  <span>{quote.receipt.plate}</span>
                </div>
                {[...quote.receipt.lines, quote.receipt.vat].map(([l, v]) => (
                  <div key={l} className="flex justify-between border-b border-line py-2.5 text-ink last:border-b-0">
                    <span>{l}</span>
                    <span className="text-gray-3">{v}</span>
                  </div>
                ))}
              </div>
              <div className="mt-2 rounded-b-[14px] bg-white p-4">
                <div className="flex items-center justify-between rounded-[8px] bg-gray-1 px-5 py-3 text-white">
                  <span className="mono-label text-sm text-white/70">Fixed total</span>
                  <strong className="text-xl font-medium">{quote.receipt.total}</strong>
                </div>
                <div className="mt-3 rounded-full border border-dashed border-line py-2 text-center font-mono text-sm text-gray-3">Awaiting your approval</div>
              </div>
            </div>

            <div className="relative">
              <h2 className="mx-auto max-w-[14ch] text-[clamp(2.25rem,4vw,3.4rem)] leading-[1.1]">{quote.title}</h2>
              <div className="mt-5 flex items-center justify-center gap-2 text-ink">
                <Tick />
                {quote.checklist[0]}
              </div>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
