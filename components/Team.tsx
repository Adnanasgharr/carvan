import Image from "next/image";
import type { Site, TeamMember } from "@/sites/types";
import { Reveal, Stagger, StaggerItem } from "./motion";
import { Button, PreTitle } from "./ui";

/** Original: small white cards — round avatar, name, role. Reused on the About page. */
export function TeamGrid({ team }: { team: TeamMember[] }) {
  return (
    <Stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {team.map((m) => (
        <StaggerItem key={m.name} className="flex items-center gap-4 rounded-[14px] bg-white p-5">
          <Image src={m.image} alt={m.name} width={56} height={56} className="size-14 flex-none rounded-full object-cover" />
          <div>
            <h3 className="text-lg">{m.name}</h3>
            <span className="text-[15px]">{m.role}</span>
          </div>
        </StaggerItem>
      ))}
    </Stagger>
  );
}

/** Two-bar quote mark from the original. */
function QuoteMark() {
  return (
    <svg viewBox="0 0 36 22" className="h-[22px] w-9 text-brand" aria-hidden="true">
      <rect x="0" y="0" width="14" height="22" rx="1" fill="currentColor" />
      <rect x="22" y="0" width="14" height="22" rx="1" fill="currentColor" />
    </svg>
  );
}

type Props = { technician?: Site["technician"]; team?: TeamMember[]; bookLabel?: string };

/** Original: centred eyebrow; white frame (6px) holding a photo panel with a glass name tag and a dark quote panel. */
export default function Team({ technician, team, bookLabel = "Book your car in" }: Props) {
  return (
    <section id="team" className="pb-20 lg:pb-[120px]">
      <div className="container-site">
        {technician && (
          <>
            <Reveal className="text-center">
              <PreTitle className="mb-8">{technician.label}</PreTitle>
            </Reveal>
            <Reveal className="mb-5 grid gap-1.5 rounded-card bg-white p-1.5 lg:grid-cols-2">
              <div className="relative min-h-[420px] overflow-hidden rounded-[14px] bg-ink lg:min-h-[560px]">
                <Image src={technician.image} alt={technician.imageAlt} fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
                <div className="absolute bottom-10 left-10 right-10 max-w-[350px] rounded-[10px] bg-black/60 px-4 py-3 backdrop-blur-md">
                  <div className="font-medium text-white">{technician.name}</div>
                  <div className="font-mono text-sm text-white/70">{technician.role}</div>
                </div>
              </div>
              <div className="flex flex-col justify-end gap-12 rounded-[14px] bg-gray-2 p-8 sm:p-10">
                <QuoteMark />
                <p className="text-[clamp(1.4rem,2.2vw,1.9rem)] font-medium leading-[1.3] tracking-[-0.02em] text-white">{technician.quote}</p>
                <div>
                  <Button href="/contact">{bookLabel}</Button>
                </div>
              </div>
            </Reveal>
          </>
        )}

        {team?.length ? <TeamGrid team={team} /> : null}
      </div>
    </section>
  );
}
