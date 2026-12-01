import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/PageHero";
import Ticker from "@/components/Ticker";
import Testimonials from "@/components/Testimonials";
import { TeamGrid } from "@/components/Team";
import { Counter, Reveal, Stagger, StaggerItem } from "@/components/motion";
import { Button, CheckList, PreTitle } from "@/components/ui";
import { getSite, siteFromParams } from "@/sites/registry";

type Params = { params: Promise<{ site: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const site = getSite((await params).site);
  return { title: "About", description: site?.pages.about.description };
}

export default async function AboutPage({ params }: Params) {
  const site = await siteFromParams(params);
  const { hero, stats, story, people, values, teamHeading } = site.pages.about;

  return (
    <>
      <PageHero {...hero} />
      {site.ticker && <Ticker items={site.ticker} />}

      {/* Stats */}
      <section className="py-20 lg:py-[120px]">
        <div className="container-site">
          <Stagger className="grid grid-cols-2 gap-5 lg:grid-cols-4">
            {stats.map((s) => (
              <StaggerItem key={s.label} className="rounded-card bg-white p-5 sm:p-[30px]">
                <div className="text-[clamp(3rem,6vw,5.5rem)] font-semibold leading-none tracking-[-0.02em] text-ink">
                  <Counter value={s.value} decimals={s.decimals} suffix={s.suffix} />
                </div>
                <div className="mt-2.5">{s.label}</div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Story */}
      <section className="pb-20 lg:pb-[120px]">
        <div className="container-site grid items-center gap-10 lg:grid-cols-2 lg:gap-[60px]">
          <Reveal className="relative aspect-[4/3] overflow-hidden rounded-card">
            <Image src={story.image} alt={story.imageAlt} fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
            {story.badge && (
              <div className="absolute bottom-5 left-5 rounded-2xl bg-brand px-5 py-4 text-ink">
                <div className="text-4xl font-bold leading-none">{story.badge.big}</div>
                <div className="mono-label mt-1">{story.badge.small}</div>
              </div>
            )}
          </Reveal>
          <Reveal delay={0.1}>
            <PreTitle>{story.label}</PreTitle>
            <h2 className="h-display mb-5">{story.title}</h2>
            <p className="mb-8 max-w-xl text-lg">{story.text}</p>
            <CheckList items={story.bullets} className="mb-10 text-lg" />
            <Button href="/services" variant="outline" arrow>
              View services
            </Button>
          </Reveal>
        </div>
      </section>

      {/* Real people */}
      <section className="pb-20 lg:pb-[120px]">
        <div className="container-site">
          <div className="grid overflow-hidden rounded-card bg-gray-1 lg:grid-cols-2">
            <Reveal className="flex flex-col justify-center p-6 sm:p-[60px]">
              <PreTitle tone="yellow">{people.label}</PreTitle>
              <h2 className="h-display mb-5 text-white">{people.title}</h2>
              <p className="mb-8 text-lg text-white/70">{people.text}</p>
              <ul className="grid gap-3.5">
                {people.bullets.map((b) => (
                  <li key={b} className="flex gap-3 text-lg text-white">
                    <span className="grid size-6 flex-none place-items-center rounded-full bg-brand text-xs font-bold text-ink">✓</span>
                    {b}
                  </li>
                ))}
              </ul>
            </Reveal>
            <div className="relative min-h-[420px]">
              <Image src={people.image} alt={people.imageAlt} fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="pb-20 lg:pb-[120px]">
        <div className="container-site">
          <Reveal className="mb-12">
            <PreTitle>{values.label}</PreTitle>
            <h2 className="h-display">{values.title}</h2>
          </Reveal>
          <Stagger className="grid gap-5 md:grid-cols-3">
            {values.items.map((v, i) => (
              <StaggerItem
                key={v.title}
                className="group relative overflow-hidden rounded-card bg-white p-8 transition-colors duration-500 hover:bg-brand"
              >
                <span className="font-mono text-sm text-gray-3 transition-colors group-hover:text-ink">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mb-3 mt-16 text-[28px]">{v.title}</h3>
                <p className="transition-colors group-hover:text-gray-2">{v.text}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Team */}
      {site.team?.length ? (
      <section className="pb-20 lg:pb-[120px]">
        <div className="container-site">
          <Reveal className="mb-12 flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-2xl">
              <PreTitle>{teamHeading.label}</PreTitle>
              <h2 className="h-display mb-4">{teamHeading.title}</h2>
              <p className="text-lg">{teamHeading.text}</p>
            </div>
            <Button href="/contact" arrow>
              Book your car in
            </Button>
          </Reveal>
          <TeamGrid team={site.team} />
        </div>
      </section>
      ) : null}

      {site.reviews && <Testimonials data={site.reviews} />}
    </>
  );
}
