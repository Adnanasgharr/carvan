import { ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import { Suspense } from "react";
import BookingForm from "@/components/BookingForm";
import Ticker from "@/components/Ticker";
import WhyChoose from "@/components/WhyChoose";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";
import { PreTitle } from "@/components/ui";
import { getSite, siteFromParams } from "@/sites/registry";

type Params = { params: Promise<{ site: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const site = getSite((await params).site);
  return { title: "Contact", description: site?.pages.contact.description };
}

export default async function ContactPage({ params }: Params) {
  const site = await siteFromParams(params);
  const page = site.pages.contact;
  const { contact } = site;
  // ?service=<slug> from "Book this service" buttons → pre-selected chip
  const presets = Object.fromEntries(site.services.flatMap((s) => (s.bookingLabel ? [[s.slug, s.bookingLabel]] : [])));

  return (
    <>
      <section className="pb-20 pt-10 lg:pb-[120px] lg:pt-16">
        <div className="container-site grid items-start gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-[60px]">
          <div>
            <Reveal className="mb-10">
              <PreTitle>{page.label}</PreTitle>
              <h1 className="mb-5 text-[clamp(2.6rem,7vw,6.25rem)] font-semibold leading-[0.95]">{page.title}</h1>
              <p className="max-w-2xl text-lg">{page.text}</p>
            </Reveal>
            <Reveal delay={0.1}>
              {/* useSearchParams needs a Suspense boundary for static rendering */}
              <Suspense fallback={<div className="h-[640px] rounded-card bg-white" />}>
                <BookingForm needs={page.needs} days={page.days} presets={presets} note={page.formNote} successText={page.successText} />
              </Suspense>
            </Reveal>
          </div>

          <Stagger className="grid gap-5 lg:sticky lg:top-24">
            {contact.phone && contact.phoneHref && (
            <StaggerItem className="rounded-card bg-brand p-8">
              <div className="mono-label mb-3 text-ink">Prefer to talk?</div>
              <a href={contact.phoneHref} className="mb-3 block text-[clamp(1.75rem,3vw,2.5rem)] font-semibold tracking-[-0.02em] text-ink hover:underline">
                {contact.phone}
              </a>
              <p className="text-gray-2">{page.talkText}</p>
            </StaggerItem>
            )}

            {contact.address && (
            <StaggerItem className="overflow-hidden rounded-card bg-white">
              <div className="p-8">
                <div className="mono-label mb-3">Where to find us</div>
                <address className="mb-4 text-xl not-italic text-ink">
                  {contact.address.map((line, i) => (
                    <span key={line}>
                      {i > 0 && <br />}
                      {line}
                    </span>
                  ))}
                </address>
                {contact.email && (
                  <>
                    <a href={`mailto:${contact.email}`} className="font-medium text-ink hover:underline">
                      {contact.email}
                    </a>
                    <div className="text-sm">{page.replyNote}</div>
                  </>
                )}
              </div>
              {contact.mapEmbed && (
              <iframe
                title={`Map showing the ${site.name} workshop`}
                src={contact.mapEmbed}
                className="h-56 w-full border-0 grayscale"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              )}
            </StaggerItem>
            )}

            {contact.hours && (
            <StaggerItem className="rounded-card bg-gray-1 p-8 text-white">
              <div className="mono-label mb-4 text-white/70">Opening hours</div>
              <dl className="mb-6">
                {contact.hours.map(([d, h]) => (
                  <div key={d} className="flex justify-between border-b border-white/10 py-3 last:border-b-0">
                    <dt className="text-white/70">{d}</dt>
                    <dd className="font-medium">{h}</dd>
                  </div>
                ))}
              </dl>
              {contact.directions && (
              <a
                href={contact.directions}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-[15px] font-medium text-ink transition hover:-translate-y-0.5"
              >
                Get directions <ArrowUpRight className="size-4" strokeWidth={1.75} aria-hidden="true" />
              </a>
              )}
            </StaggerItem>
            )}
          </Stagger>
        </div>
      </section>

      {site.ticker && <Ticker items={site.ticker} />}
      {site.why && (
        <div className="pt-20 lg:pt-[120px]">
          <WhyChoose data={site.why} />
        </div>
      )}
    </>
  );
}
