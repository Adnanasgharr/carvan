import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";
import { getSite, navLinks, siteFromParams } from "@/sites/registry";
import { siteSlugs } from "@/sites/slugs";

type Params = { params: Promise<{ site: string }> };

// Only registered clients exist; any other slug is a 404.
export const dynamicParams = false;
export function generateStaticParams() {
  return siteSlugs.map((site) => ({ site }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const site = getSite((await params).site);
  if (!site) return {};
  return {
    title: { default: site.meta.title, template: `%s — ${site.name}` },
    description: site.meta.description,
  };
}

export default async function SiteLayout({ children, params }: Params & { children: React.ReactNode }) {
  const site = await siteFromParams(params);
  const links = navLinks(site);

  return (
    // Theme overrides (if any) are CSS variables scoped to this client's pages.
    <div className="bg-cream" style={site.theme as React.CSSProperties | undefined}>
      <SmoothScroll />
      <Nav
        slug={site.slug}
        name={site.name}
        links={links}
        phone={site.contact.phone}
        phoneHref={site.contact.phoneHref}
        logoIcon={site.logoIcon}
        trademark={site.trademark}
      />
      <main>{children}</main>
      <Footer
        name={site.name}
        links={links}
        contact={site.contact}
        socials={site.socials}
        footer={site.footer}
        logoIcon={site.logoIcon}
        trademark={site.trademark}
        bookLabel={site.bookLabel ?? "Book your car in"}
      />
    </div>
  );
}
