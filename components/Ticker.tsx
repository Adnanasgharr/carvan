import { Sparkle } from "./ui";

/**
 * Infinite marquee (CSS): content rendered twice and shifted -50%. Original: 100s per loop, linear, pauses on hover.
 * `fade` paints the original's edge gradient in the given background colour.
 */
export function Marquee({
  children,
  duration = 100,
  className = "",
  fade,
}: {
  children: React.ReactNode;
  duration?: number;
  className?: string;
  fade?: "cream" | "none";
}) {
  return (
    <div className={`marquee relative overflow-hidden ${className}`}>
      <div className="marquee-track flex w-max" style={{ animationDuration: `${duration}s` }}>
        <div className="flex shrink-0 items-center">{children}</div>
        <div className="flex shrink-0 items-center" aria-hidden="true">
          {children}
        </div>
      </div>
      {fade === "cream" && (
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,var(--color-cream),transparent_19%,transparent_78%,var(--color-cream))]" />
      )}
    </div>
  );
}

export default function Ticker({ items }: { items: string[] }) {
  return (
    <section aria-label="Highlights" className="pt-4">
      <Marquee duration={100} fade="cream">
        {items.map((t) => (
          <span key={t} className="flex items-center gap-[30px] pr-[30px]">
            <span className="mono-label whitespace-nowrap text-sm text-gray-3">{t}</span>
            <Sparkle className="size-4 text-gray-4" />
          </span>
        ))}
      </Marquee>
    </section>
  );
}
