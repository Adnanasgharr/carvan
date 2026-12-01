import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Ticker from "@/components/Ticker";
import ServiceList from "@/components/ServiceList";
import Pricing from "@/components/Pricing";
import Guarantee from "@/components/Guarantee";
import Faq from "@/components/Faq";
import { getSite, siteFromParams } from "@/sites/registry";

type Params = { params: Promise<{ site: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const site = getSite((await params).site);
  return { title: "Services", description: site?.pages.services.description };
}

export default async function ServicesPage({ params }: Params) {
  const site = await siteFromParams(params);
  const { contact } = site;

  return (
    <>
      <PageHero {...site.pages.services.hero} />
      {site.ticker && <Ticker items={site.ticker} />}
      <ServiceList services={site.services} />
      {site.pricing && <Pricing data={site.pricing} />}
      {(site.guarantee || site.quoteExample) && <Guarantee name={site.name} guarantee={site.guarantee} quote={site.quoteExample} />}
      {site.faq && <Faq data={site.faq} phone={contact.phone} phoneHref={contact.phoneHref} />}
    </>
  );
}
