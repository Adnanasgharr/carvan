import { ArrowRight } from "lucide-react";
import Link from "next/link";

type Tone = "default" | "light" | "yellow" | "muted";

/** Mono uppercase eyebrow label, as in the original (no marker). */
export function PreTitle({ children, tone = "default", className = "" }: { children: React.ReactNode; tone?: Tone; className?: string }) {
  const color = tone === "light" ? "text-white" : tone === "yellow" ? "text-brand" : tone === "muted" ? "text-gray-4" : "text-gray-3";
  return <div className={`mono-label mb-4 block ${color} ${className}`}>{children}</div>;
}

type Variant = "primary" | "outline" | "dark" | "light" | "glass";
/** base colours + the fill layer that slides in on hover (original: overlay y 0→46px, 0.35s, text → white) */
const variants: Record<Variant, { base: string; fill: string; text: string }> = {
  primary: { base: "bg-brand text-ink", fill: "bg-ink", text: "group-hover:text-white" },
  outline: { base: "border border-line text-ink", fill: "bg-ink", text: "group-hover:text-white" },
  dark: { base: "bg-ink text-white", fill: "bg-brand", text: "group-hover:text-ink" },
  light: { base: "bg-white text-ink", fill: "bg-ink", text: "group-hover:text-white" },
  glass: { base: "border border-white/10 bg-white/10 text-white backdrop-blur", fill: "bg-white", text: "group-hover:text-ink" },
};

export function Button({
  href,
  children,
  variant = "primary",
  className = "",
  arrow = false,
}: {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  className?: string;
  arrow?: boolean;
}) {
  const v = variants[variant];
  return (
    <Link
      href={href}
      className={`group relative isolate inline-flex items-center justify-center overflow-hidden whitespace-nowrap rounded-full px-[26px] py-3 text-[15px] font-medium ${v.base} ${className}`}
    >
      <span aria-hidden="true" className={`absolute inset-0 -z-10 -translate-y-[105%] transition-transform duration-[350ms] ease-out group-hover:translate-y-0 ${v.fill}`} />
      <span className={`inline-flex items-center gap-2 transition-colors duration-[350ms] ${v.text}`}>
        {children}
        {arrow && <ArrowRight className="size-4" strokeWidth={1.75} aria-hidden="true" />}
      </span>
    </Link>
  );
}

/** Brand-circle tick list. */
export function CheckList({ items, className = "" }: { items: string[]; className?: string }) {
  return (
    <ul className={`grid gap-3.5 ${className}`}>
      {items.map((c) => (
        <li key={c} className="flex items-start gap-3 text-ink">
          <Tick />
          {c}
        </li>
      ))}
    </ul>
  );
}

export function Tick({ className = "" }: { className?: string }) {
  return (
    <span className={`mt-0.5 grid size-5 flex-none place-items-center rounded-full bg-brand text-ink ${className}`}>
      <svg viewBox="0 0 12 12" className="size-3" aria-hidden="true">
        <path d="M2.5 6.2 5 8.5l4.5-5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

/** Four-point star used between ticker items. */
export function Sparkle({ className = "size-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path d="M12 1c.5 6.3 4.7 10.5 11 11-6.3.5-10.5 4.7-11 11-.5-6.3-4.7-10.5-11-11 6.3-.5 10.5-4.7 11-11Z" fill="currentColor" />
    </svg>
  );
}

export function Stars({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex gap-1 text-brand ${className}`} aria-label="5 stars">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} viewBox="0 0 20 20" className="size-4" aria-hidden="true">
          <path d="m10 1.5 2.6 5.4 5.9.8-4.3 4.1 1 5.9L10 14.9l-5.2 2.8 1-5.9L1.5 7.7l5.9-.8L10 1.5Z" fill="currentColor" />
        </svg>
      ))}
    </span>
  );
}

export function Logo({ name, light = false, icon = "car", trademark = false }: { name: string; light?: boolean; icon?: "car" | "caravan"; trademark?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-2 text-xl font-bold tracking-[-0.02em] ${light ? "text-white" : "text-ink"}`}>
      {icon === "caravan" ? (
        <svg viewBox="0 0 34 20" width="32" height="20" aria-hidden="true">
          <path d="M3 3h20c3 0 5 2 5 5v7H3a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z" fill="currentColor" />
          <rect x="5" y="6" width="7" height="4" rx="1" className="fill-brand" />
          <path d="M28 13h5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <circle cx="13" cy="16" r="3" className="fill-brand" stroke={light ? "#111" : "currentColor"} strokeWidth="1.5" />
        </svg>
      ) : (
        <svg viewBox="0 0 32 20" width="30" height="20" aria-hidden="true">
          <path d="M2 12c0-3 2-5 5-5h3l3-4h6l3 4h3c3 0 5 2 5 5v3H2z" fill="currentColor" />
          <circle cx="9" cy="16" r="3" className="fill-brand" stroke={light ? "#111" : "currentColor"} strokeWidth="1.5" />
          <circle cx="23" cy="16" r="3" className="fill-brand" stroke={light ? "#111" : "currentColor"} strokeWidth="1.5" />
        </svg>
      )}
      <span>
        {name}
        {trademark && <sup className="text-[0.55em] font-medium">®</sup>}
      </span>
    </span>
  );
}
