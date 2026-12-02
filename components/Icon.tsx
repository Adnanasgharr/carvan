import {
  BadgeCheck,
  BatteryCharging,
  Calendar,
  Caravan,
  CircleDot,
  ClipboardCheck,
  CloudHail,
  Cog,
  Disc,
  Droplets,
  Flame,
  Hammer,
  Plug,
  SearchCheck,
  SatelliteDish,
  ShieldCheck,
  Snowflake,
  Sun,
  Tag,
  Tent,
  Wrench,
  type LucideIcon,
} from "lucide-react";

/** Line icons a client config can use by name (e.g. icon: "shield-check"). Add more from lucide.dev as needed. */
const icons: Record<string, LucideIcon> = {
  "badge-check": BadgeCheck,
  "battery-charging": BatteryCharging,
  calendar: Calendar,
  caravan: Caravan,
  "circle-dot": CircleDot,
  "clipboard-check": ClipboardCheck,
  "cloud-hail": CloudHail,
  cog: Cog,
  disc: Disc,
  droplets: Droplets,
  flame: Flame,
  hammer: Hammer,
  plug: Plug,
  "satellite-dish": SatelliteDish,
  "search-check": SearchCheck,
  "shield-check": ShieldCheck,
  snowflake: Snowflake,
  sun: Sun,
  tag: Tag,
  tent: Tent,
  wrench: Wrench,
};

export const isIconName = (name: string) => name in icons;

/** Renders a named line icon; any other string (emoji / symbol) is rendered as text, so older configs keep working. */
export default function Icon({ name, className = "size-5" }: { name: string; className?: string }) {
  const C = icons[name];
  return C ? <C className={className} strokeWidth={1.75} aria-hidden="true" /> : <>{name}</>;
}
