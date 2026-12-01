/**
 * One `Site` = one client. Every client's config (sites/<slug>/index.ts) must satisfy this type.
 * Optional fields hide their UI when missing (no phone → no call buttons, no reviews → no reviews section, ...).
 */

export type Stat = { value: number; decimals: number; suffix: string; prefix?: string; label: string };
export type Heading = { label: string; title: string };
export type Cta = { label: string; href: string };

export type PageHeroContent = {
  image: string;
  label: string;
  title: string;
  text: string;
  cta?: Cta;
};

export type Service = {
  slug: string;
  icon: string;
  title: string;
  /** Long text for the Services page */
  text: string;
  bullets: string[];
  image: string;
  /** Short card shown in the home page "What we do" grid. Omit to keep it off the home page. */
  card?: { text: string; image: string };
  /** Which "What does it need?" chip on the contact form this service pre-selects */
  bookingLabel?: string;
};

/** `car` = the line under the name (vehicle, or the review source). No `avatar` → initials bubble. */
export type Review = { text: string; name: string; car: string; avatar?: string };
export type TeamMember = { name: string; role: string; image: string };

/** Optional fields hide their UI (no quoted/paid → no bill box, no timeline → no timeline, no quote → no quote card). */
export type Job = {
  slug: string;
  car?: string;
  year?: number;
  /** Shown instead of car · year when there is no car, e.g. "Feb 2017" */
  when?: string;
  title: string;
  category: string;
  /** Service slug, used to pre-fill the booking form */
  service: string;
  image: string;
  gallery: string[];
  summary: string;
  issue: string;
  diagnosis?: string;
  fix: string;
  time?: string;
  quoted?: string;
  paid?: string;
  timeline?: { time: string; title: string; text: string }[];
  quote?: string;
  customer?: string;
  /** Shown as a wide card on /work */
  featured?: boolean;
};

export type Site = {
  slug: string;
  name: string;
  /** Logo icon next to the name. Default "car". */
  logoIcon?: "car" | "caravan";
  /** Show ® after the name — only if the client really has a registered trademark. */
  trademark?: boolean;
  /** Main booking button text. Default "Book your car in". */
  bookLabel?: string;
  meta: { title: string; description: string };
  /** Optional CSS variable overrides, e.g. { "--color-brand": "#1e88e5" }. Omit to use the defaults in globals.css. */
  theme?: Record<`--color-${string}`, string>;

  contact: {
    phone?: string;
    phoneHref?: string;
    email?: string;
    address?: string[];
    /** One line for the footer */
    hoursSummary?: string;
    /** Rows for the contact page */
    hours?: [string, string][];
    mapEmbed?: string;
    directions?: string;
  };
  socials?: { label: string; href: string; icon: string }[];

  /** Suburbs / regions covered. Not rendered yet — add a section when a client needs it. */
  serviceArea?: string[];
  /** Insurers and brands the client SAYS they work with (never invent). Not rendered yet. */
  insurers?: string[];
  brands?: string[];

  /** Scrolling strip under page headers */
  ticker?: string[];
  services: Service[];

  home: {
    hero: { image: string; imageAlt: string; label: string; lines: string[]; formTitle: string };
    servicesHeading: Heading;
    howItWorks?: {
      stats: Stat[];
      image: string;
      imageAlt: string;
      label: string;
      steps: { title: string; text: string }[];
      avatars: string[];
      contactLabel: string;
    };
    clients?: { label: string; names: string[]; moreLabel: string };
    caseStudy?: Heading & {
      image: string;
      jobLabel: string;
      car: string;
      info: [string, string][];
      quote: string;
      author: string;
    };
  };

  why?: { label: string; title: string; items: { icon: string; title: string; text: string }[] };
  reviews?: { label: string; titleLines: string[]; rating: string; countLabel: string; items: Review[] };
  technician?: { label: string; name: string; role: string; image: string; imageAlt: string; quote: string };
  team?: TeamMember[];
  pricing?: Heading & {
    items: { title: string; text: string; price: string; badge?: { label: string; tone: "yellow" | "blue" } }[];
  };
  guarantee?: Heading & {
    badges: string[];
    image: string;
    seal: { number: string; text: string; ring: string };
  };
  quoteExample?: Heading & {
    checklist: string[];
    receipt: {
      code: string;
      car: string;
      plate: string;
      lines: [string, string][];
      vat: [string, string];
      total: string;
    };
  };
  faq?: Heading & { cta: { title: string; text: string }; items: { q: string; a: string }[] };

  /** newsletter: false hides the footer signup (only show it if the client really sends one). */
  footer: { ctaImage: string; ctaLabel: string; ctaTitle: string; blurb: string; newsletter?: boolean };

  pages: {
    services: { hero: PageHeroContent; description: string };
    about: {
      hero: PageHeroContent;
      description: string;
      stats: Stat[];
      story: Heading & { text: string; bullets: string[]; image: string; imageAlt: string; badge?: { big: string; small: string } };
      people: Heading & { text: string; bullets: string[]; image: string; imageAlt: string };
      values: Heading & { items: { title: string; text: string }[] };
      teamHeading: Heading & { text: string };
    };
    work: { hero: PageHeroContent; description: string; stats: Stat[]; heading: Heading & { text: string } };
    contact: {
      description: string;
      label: string;
      title: string;
      text: string;
      needs: string[];
      days: string[];
      talkText: string;
      replyNote: string;
      /** Line under the booking form. "" hides it. Default is Carvan's sample text — never use it for a real client. */
      formNote?: string;
      /** Message after the form is sent. */
      successText?: string;
    };
  };

  /** Case studies. Empty or missing → no "Our Work" page or nav link. */
  work?: Job[];
};
