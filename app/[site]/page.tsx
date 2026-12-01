import Hero from "@/components/Hero";
import Ticker from "@/components/Ticker";
import Services from "@/components/Services";
import HowItWorks from "@/components/HowItWorks";
import WhyChoose from "@/components/WhyChoose";
import Clients from "@/components/Clients";
import CaseStudy from "@/components/CaseStudy";
import Testimonials from "@/components/Testimonials";
import Team from "@/components/Team";
import Pricing from "@/components/Pricing";
import Guarantee from "@/components/Guarantee";
import Faq from "@/components/Faq";
import { siteFromParams } from "@/sites/registry";

export default async function Home({ params }: { params: Promise<{ site: string }> }) {
  const site = await siteFromParams(params);
  const { contact, home } = site;
  // Home grid shows only services that have a short card
  const cards = site.services.flatMap((s) => (s.card ? [{ title: s.title, icon: s.icon, ...s.card }] : []));

  return (
    <>
      <Hero hero={home.hero} email={contact.email} serviceOptions={cards.map((c) => c.title)} />
      {site.ticker && <Ticker items={site.ticker} />}
      {cards.length > 0 && <Services heading={home.servicesHeading} services={cards} />}
      {home.howItWorks && <HowItWorks data={home.howItWorks} phone={contact.phone} phoneHref={contact.phoneHref} />}
      {site.why && <WhyChoose data={site.why} />}
      {home.clients && <Clients data={home.clients} />}
      {home.caseStudy && <CaseStudy data={home.caseStudy} showAllWork={!!site.work?.length} />}
      {site.reviews && <Testimonials data={site.reviews} />}
      {(site.technician || site.team?.length) && <Team technician={site.technician} team={site.team} bookLabel={site.bookLabel} />}
      {site.pricing && <Pricing data={site.pricing} />}
      {(site.guarantee || site.quoteExample) && <Guarantee name={site.name} guarantee={site.guarantee} quote={site.quoteExample} />}
      {site.faq && <Faq data={site.faq} phone={contact.phone} phoneHref={contact.phoneHref} />}
    </>
  );
}
