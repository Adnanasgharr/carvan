import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Ticker from "@/components/Ticker";
import WorkGrid from "@/components/WorkGrid";
import Testimonials from "@/components/Testimonials";
import { Counter, Stagger, StaggerItem } from "@/components/motion";
import { notFound } from "next/navigation";
import { getSite, siteFromParams } from "@/sites/registry";

type Params = { params: Promise<{ site: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const site = getSite((await params).site);
  return { title: "Our Work", description: site?.pages.work.description };
}

export default async function WorkPage({ params }: Params) {
  const site = await siteFromParams(params);
  if (!site.work?.length) notFound();
  const { hero, stats, heading } = site.pages.work;

  return (
    <>
      <PageHero {...hero} />
      {site.ticker && <Ticker items={site.ticker} />}

      <section className="py-20 lg:py-[120px]">
        <div className="container-site">
          <Stagger className="grid grid-cols-2 gap-5 lg:grid-cols-4">
            {stats.map((s) => (
              <StaggerItem key={s.label} className="rounded-card bg-white p-5 sm:p-[30px]">
                <div className="text-[clamp(3rem,6vw,5.5rem)] font-semibold leading-none tracking-[-0.02em] text-ink">
                  <Counter value={s.value} decimals={s.decimals} suffix={s.suffix} prefix={s.prefix} />
                </div>
                <div className="mt-2.5">{s.label}</div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <WorkGrid items={site.work} heading={heading} />
      {site.reviews && <Testimonials data={site.reviews} />}
    </>
  );
}
