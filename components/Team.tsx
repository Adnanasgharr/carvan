import Image from "next/image";
import type { Site, TeamMember } from "@/sites/types";
import { Reveal, Stagger, StaggerItem } from "./motion";
import { Button, PreTitle } from "./ui";

/** Four-up staff cards (greyscale → colour on hover). Reused on the About page. */
export function TeamGrid({ team }: { team: TeamMember[] }) {
  return (
    <Stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {team.map((m) => (
        <StaggerItem key={m.name} className="group rounded-card bg-white px-2.5 pb-5 pt-2.5">
          <div className="relative mb-4 aspect-[5/6] overflow-hidden rounded-xl">
            <Image
              src={m.image}
              alt={m.name}
              fill
              sizes="(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw"
              className="object-cover grayscale transition duration-500 group-hover:scale-105 group-hover:grayscale-0"
            />
          </div>
          <h3 className="px-2.5 text-xl">{m.name}</h3>
          <span className="px-2.5 text-sm">{m.role}</span>
        </StaggerItem>
      ))}
    </Stagger>
  );
}

type Props = { technician?: Site["technician"]; team?: TeamMember[]; bookLabel?: string };

export default function Team({ technician, team, bookLabel = "Book your car in" }: Props) {
  return (
    <section id="team" className="pb-20 lg:pb-[120px]">
      <div className="container-site">
        {technician && (
          <>
        <Reveal>
          <PreTitle>{technician.label}</PreTitle>
        </Reveal>

        <Reveal className="mb-5 grid overflow-hidden rounded-card bg-gray-1 lg:grid-cols-[1fr_1.2fr]">
          <div className="relative min-h-[420px]">
            <Image src={technician.image} alt={technician.imageAlt} fill sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" />
          </div>
          <div className="flex flex-col justify-between gap-10 p-6 sm:p-[50px]">
            <div>
              <h2 className="text-[clamp(2rem,3vw,2.75rem)] text-white">{technician.name}</h2>
              <div className="text-sm text-white/70">{technician.role}</div>
            </div>
            <div>
              <div className="h-10 font-serif text-[80px] leading-[0.6] text-brand">“</div>
              <h3 className="mb-8 text-[clamp(1.25rem,2vw,1.75rem)] leading-[1.35] text-white">{technician.quote}</h3>
              <Button href="/contact" arrow>
                {bookLabel}
              </Button>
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
