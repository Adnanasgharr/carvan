import {
  BadgeCheck,
  BatteryCharging,
  Caravan,
  CloudHail,
  Droplets,
  Hammer,
  ShieldCheck,
  Sun,
  Tent,
  Wrench,
  type LucideIcon,
} from "lucide-react";

/** Line icons a client config can use by name (e.g. icon: "shield-check"). Add more from lucide.dev as needed. */
const icons: Record<string, LucideIcon> = {
  "badge-check": BadgeCheck,
  "battery-charging": BatteryCharging,
  caravan: Caravan,
  "cloud-hail": CloudHail,
  droplets: Droplets,
  hammer: Hammer,
  "shield-check": ShieldCheck,
  sun: Sun,
  tent: Tent,
  wrench: Wrench,
};

export const isIconName = (name: string) => name in icons;

/** Renders a named line icon; any other string (emoji / symbol) is rendered as text, so older configs keep working. */
export default function Icon({ name, className = "size-5" }: { name: string; className?: string }) {
  const C = icons[name];
  return C ? <C className={className} strokeWidth={1.75} aria-hidden="true" /> : <>{name}</>;
}
