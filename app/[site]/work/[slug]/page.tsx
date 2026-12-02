import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import WorkCard from "@/components/WorkCard";
import WorkHero from "@/components/WorkHero";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";
import { Button, PreTitle } from "@/components/ui";
import { getSite, siteFromParams } from "@/sites/registry";

type Props = { params: Promise<{ site: string; slug: string }> };

// One page per job of the parent [site]; anything else is a 404.
export const dynamicParams = false;
export function generateStaticParams({ params }: { params: { site: string } }) {
  return (getSite(params.site)?.work ?? []).map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { site: slug, slug: job } = await params;
  const item = getSite(slug)?.work?.find((c) => c.slug === job);
  if (!item) return {};
  return { title: `${item.car} — ${item.title}`, description: item.summary };
}

export default async function WorkDetailPage({ params }: Props) {
  const site = await siteFromParams(params);
  const { slug } = await params;
  const caseStudies = site.work ?? [];
  const item = caseStudies.find((c) => c.slug === slug);
  if (!item) notFound();

  // Show other jobs, same category first
  const more = [...caseStudies.filter((c) => c.slug !== item.slug)]
    .sort((a, b) => Number(b.category === item.category) - Number(a.category === item.category))
    .slice(0, 3);

  const facts = (
    [
      ["Issue", item.issue],
      ["Diagnosis", item.diagnosis],
      ["The fix", item.fix],
    ] as [string, string | undefined][]
  ).filter((f): f is [string, string] => !!f[1]);

  return (
    <>
      <WorkHero item={item} />

      {/* Key facts */}
      <section className="py-20 lg:py-[120px]">
        <div className="container-site grid gap-10 lg:grid-cols-[1.3fr_1fr] lg:gap-[60px]">
          <div>
            <Reveal>
              <PreTitle>The job</PreTitle>
              <p className="mb-12 text-[clamp(1.5rem,2.6vw,2.25rem)] font-medium leading-[1.25] tracking-[-0.02em] text-ink">{item.summary}</p>
            </Reveal>
            <Stagger className="grid gap-px overflow-hidden rounded-card bg-line">
              {facts.map(([k, v]) => (
                <StaggerItem key={k} className="grid gap-2 bg-white p-6 sm:grid-cols-[160px_1fr] sm:p-8">
                  <span className="mono-label pt-1 text-gray-3">{k}</span>
                  <span className="text-lg text-ink">{v}</span>
                </StaggerItem>
              ))}
            </Stagger>
          </div>

          {/* Quote vs paid */}
          <Reveal delay={0.15} className="lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-card bg-ink p-8 text-white">
              {item.quoted && item.paid ? (
                <>
              <div className="mono-label mb-6 text-white/60">The bill</div>
              <div className="grid grid-cols-2 gap-5 border-b border-white/10 pb-6">
                <div>
                  <div className="text-sm text-white/60">Quoted</div>
                  <div className="text-4xl font-semibold">{item.quoted}</div>
                </div>
                <div>
                  <div className="text-sm text-white/60">Paid</div>
                  <div className="text-4xl font-semibold text-brand">{item.paid}</div>
                </div>
              </div>
              <div className="flex items-center justify-between py-5 text-sm">
                <span className="text-white/60">Repair time</span>
                <span className="font-medium">{item.time}</span>
              </div>
              <div className="mb-6 flex items-center gap-2.5 rounded-xl bg-white/5 px-4 py-3 text-sm">
                <span className="grid size-5 place-items-center rounded-full bg-brand text-[10px] font-bold text-ink">✓</span>
                Not a penny over the quote.
              </div>
                </>
              ) : (
                <>
                  <div className="mono-label mb-6 text-white/60">The job</div>
                  {[["Category", item.category], ["Posted", item.when]].map(([k, v]) =>
                    v ? (
                      <div key={k} className="flex items-center justify-between border-b border-white/10 py-4 text-sm">
                        <span className="text-white/60">{k}</span>
                        <span className="font-medium">{v}</span>
                      </div>
                    ) : null,
                  )}
                  <div className="h-6" />
                </>
              )}
              <Button href={`/contact?service=${item.service}`} className="w-full" arrow>
                Book a similar job
              </Button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Timeline */}
      {item.timeline?.length ? (
      <section className="pb-20 lg:pb-[120px]">
        <div className="container-site">
          <Reveal className="mb-12">
            <PreTitle>How it went</PreTitle>
            <h2 className="h-display">From drop-off to drive-away.</h2>
          </Reveal>
          <Stagger className="relative grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {item.timeline.map((t, i) => (
              <StaggerItem key={t.title} className="relative rounded-card bg-white p-7">
                <div className="mb-10 flex items-center justify-between">
                  <span className="rounded-md bg-brand px-2 py-1 font-mono text-sm text-ink">{String(i + 1).padStart(2, "0")}</span>
                  <span className="mono-label">{t.time}</span>
                </div>
                <h3 className="mb-2 text-[22px]">{t.title}</h3>
                <p>{t.text}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>
      ) : null}

      {/* Gallery + quote */}
      <section className="pb-20 lg:pb-[120px]">
        <div className="container-site grid gap-5 lg:grid-cols-3">
          {item.gallery.map((g, i) => (
            <Reveal key={g} delay={i * 0.1} className="relative aspect-[4/3] overflow-hidden rounded-card lg:aspect-auto lg:min-h-[380px]">
              <Image src={g} alt="" fill sizes="(min-width:1024px) 33vw, 100vw" className="object-cover" />
            </Reveal>
          ))}
          {item.quote && (
          <Reveal delay={0.2} className="flex flex-col justify-between gap-8 rounded-card bg-brand p-8">
            <div className="h-10 font-serif text-[80px] leading-[0.6] text-ink">“</div>
            <blockquote className="text-[clamp(1.25rem,2vw,1.6rem)] font-medium leading-snug text-ink">{item.quote}</blockquote>
            <div>
              <div className="tracking-[2px] text-ink">★★★★★</div>
              <div className="font-medium text-ink">{item.customer}</div>
              <div className="text-sm text-gray-2">{item.car} owner</div>
            </div>
          </Reveal>
          )}
        </div>
      </section>

      {/* More work */}
      <section className="pb-20 lg:pb-[120px]">
        <div className="container-site">
          <Reveal className="mb-10 flex flex-wrap items-end justify-between gap-6">
            <div>
              <PreTitle>More from the workshop</PreTitle>
              <h2 className="h-display">Other recent jobs.</h2>
            </div>
            <Link href="/work" className="group inline-flex items-center gap-2 font-medium text-ink">
              All case studies <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" strokeWidth={1.75} aria-hidden="true" />
            </Link>
          </Reveal>
          <Stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {more.map((m) => (
              <StaggerItem key={m.slug}>
                <WorkCard item={m} />
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>
    </>
  );
}
