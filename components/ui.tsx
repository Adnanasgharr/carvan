import Link from "next/link";

type Tone = "default" | "light" | "yellow";

export function PreTitle({ children, tone = "default", className = "" }: { children: React.ReactNode; tone?: Tone; className?: string }) {
  const color = tone === "light" ? "text-white" : tone === "yellow" ? "text-brand" : "text-gray-3";
  return (
    <div className={`mono-label mb-4 inline-flex items-center gap-2.5 ${color} ${className}`}>
      <span className="size-2 rounded-[2px] bg-brand" />
      {children}
    </div>
  );
}

type Variant = "primary" | "outline" | "dark" | "light";
const variants: Record<Variant, string> = {
  primary: "bg-brand text-ink hover:bg-brand-light",
  outline: "border border-line text-ink hover:bg-ink hover:text-white",
  dark: "bg-ink text-white",
  light: "bg-white text-ink",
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
  return (
    <Link
      href={href}
      className={`group inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full px-6 py-3.5 text-[15px] font-medium transition duration-300 hover:-translate-y-0.5 ${variants[variant]} ${className}`}
    >
      {children}
      {arrow && <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>}
    </Link>
  );
}

/** Yellow tick list used across pages. */
export function CheckList({ items, className = "" }: { items: string[]; className?: string }) {
  return (
    <ul className={`grid gap-3.5 ${className}`}>
      {items.map((c) => (
        <li key={c} className="flex gap-3 text-ink">
          <span className="grid size-6 flex-none place-items-center rounded-full bg-brand text-xs font-bold">✓</span>
          {c}
        </li>
      ))}
    </ul>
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
