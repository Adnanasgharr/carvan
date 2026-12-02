/*
 * Carvan — the template / demo client.
 * Sources: layout and copy adapted from the MotoCare Webflow template demo (motocare-wbs.webflow.io), rebranded.
 * Caveats: ALL content is sample data — business details, prices, reviews, team and case studies are invented;
 * photos are Unsplash placeholders (hot-linked, not in public/clients/carvan/). Copy this file for a new client
 * and replace everything.
 */
import type { Site } from "../types";
import work from "./work";

const u = (id: string, q = "w=1200&q=75") => `https://images.unsplash.com/photo-${id}?${q}`;
const face = (id: string, w = 160, h = 160) => u(id, `w=${w}&h=${h}&fit=crop`);

const carvan: Site = {
  slug: "carvan",
  name: "Carvan",
  trademark: true,
  meta: {
    title: "Carvan — Honest repairs. Every make.",
    description: "Independent auto workshop. Fixed-price quotes, 12-month warranty, dealer-level diagnostics for every make.",
  },

  contact: {
    phone: "+1 202 555 0147",
    phoneHref: "tel:+12025550147",
    email: "info@carvan.com",
    address: ["Unit 4, Carlow Yard", "Bristol BS2 0QT"],
    hoursSummary: "Mon to Fri 8 am–6 pm & Sat 9 am–1 pm",
    hours: [
      ["Mon – Fri", "08:00 – 18:00"],
      ["Saturday", "09:00 – 13:00"],
      ["Sunday", "Closed"],
    ],
    mapEmbed: "https://www.google.com/maps?q=Bristol%20BS2%200QT&output=embed",
    directions: "https://www.google.com/maps/dir/?api=1&destination=Bristol%20BS2%200QT",
  },
  socials: [
    { label: "Facebook", href: "https://www.facebook.com/", icon: "f" },
    { label: "X", href: "https://www.x.com/", icon: "𝕏" },
    { label: "Instagram", href: "https://www.instagram.com/", icon: "◎" },
  ],

  ticker: [
    "12-month warranty", "Fixed-price quotes", "★ 4.9 / 412 reviews", "Free local collection",
    "No upsells, ever", "All makes welcome", "Genuine parts only", "17 years trusted",
    "Same-day diagnostics", "Dealer-level kit",
  ],

  services: [
    {
      slug: "servicing-mot", icon: "wrench", title: "Servicing & MOT", image: u("1487754180451-c456f719a1fc"),
      text: "Manufacturer schedule servicing and Class 4 MOT testing for every make, logged and stamped to protect your warranty and resale value. Same-day for most cars.",
      bullets: ["Interim, full & major service options", "Free MOT retest within 10 days", "Digital service record, emailed to you"],
      card: { text: "Manufacturer schedule servicing and MOT testing for every make logged and stamped.", image: u("1487754180451-c456f719a1fc", "w=900&q=75") },
      bookingLabel: "Service & MOT",
    },
    {
      slug: "brakes-suspension", icon: "disc", title: "Brakes & Suspension", image: u("1486262715619-67b85e0b08d3"),
      text: "Pads, discs, calipers, shocks, springs and steering inspected free, quoted upfront, and fitted with genuine or OE quality parts that last.",
      bullets: ["Free brake & suspension health check", "Pads & discs replaced same day", "Road-tested before you collect"],
      card: { text: "Pads, discs, shocks and steering inspected free, quoted upfront, fixed to last.", image: u("1486262715619-67b85e0b08d3", "w=900&q=75") },
      bookingLabel: "Brakes",
    },
    {
      slug: "tires-alignment", icon: "circle-dot", title: "Tires & Alignment", image: u("1613214149922-f1809c99b414"),
      text: "Supply, fit, balance and four-wheel alignment. All major tire brands, competitive pricing, professional installation, and trusted service.",
      bullets: ["All brands, from budget to premium", "Four-wheel laser alignment", "Free puncture repair assessment"],
      card: { text: "Supply, fit, balance and four-wheel alignment all brands, fair prices.", image: u("1613214149922-f1809c99b414", "w=900&q=75") },
      bookingLabel: "Tires",
    },
    {
      slug: "diagnostics-electrical", icon: "search-check", title: "Diagnostics & Electrical", image: u("1625047509248-ec889cbff17f"),
      text: "Dealer-level diagnostic equipment to find the fault others miss, warning lights, sensors, wiring, batteries, ECU issues, explained in plain English.",
      bullets: ["Full fault-code scan & written report", "Diagnostic fee redeemable against repair", "No jargon, we explain what it means"],
      card: { text: "Dealer-level diagnostic kit to find the fault others miss warning lights, sensors, wiring.", image: u("1625047509248-ec889cbff17f", "w=900&q=75") },
      bookingLabel: "Diagnostics",
    },
    {
      slug: "air-con-cooling", icon: "snowflake", title: "Air-Con & Cooling", image: u("1449965408869-eaa3f722e40d"),
      text: "Re-gas, leak detection and full cooling-system repairs for both R134a and the newer R1234yf systems so you stay cool in summer and demist fast in winter.",
      bullets: ["R134a & R1234yf systems", "Leak detection & performance test", "Anti-bacterial cabin treatment"],
      bookingLabel: "Air-Con",
    },
    {
      slug: "engine-transmission", icon: "cog", title: "Engine & Transmission", image: u("1615906655593-ad0386982a0f"),
      text: "Timing belts, cambelts, clutches, water pumps and other major repairs done right the first time, with a clear quote and timeline before we start.",
      bullets: ["Cambelt & clutch replacement", "Clear timeline before work begins", "Courtesy car available on request"],
      bookingLabel: "Engine",
    },
  ],

  home: {
    hero: {
      image: u("1619642751034-765dfdf7c58e", "w=2000&q=80"),
      imageAlt: "Mechanic working under a car",
      label: "Independent auto workshop — Est. 2009",
      lines: ["Honest repairs.", "Every make"],
      formTitle: "Reserve your service appointment",
    },
    servicesHeading: { label: "Our services", title: "What we do" },
    howItWorks: {
      stats: [
        { value: 12.4, decimals: 1, suffix: "k", label: "Cars fixed right" },
        { value: 37, decimals: 0, suffix: "", label: "Makes serviced" },
      ],
      image: u("1580273916550-e323be2ae537"),
      imageAlt: "Car in the workshop",
      label: "How it works",
      steps: [
        { title: "Book online or call", text: "Pick a slot in seconds. Free collection if you can’t drop it in." },
        { title: "Free inspection & quote", text: "We diagnose it and send a fixed price, in plain English, before any work." },
        { title: "We fix it properly", text: "Quality parts, the right way, no shortcuts. We only touch what we quoted." },
        { title: "Collect, warranty-backed", text: "Drive away covered by our 12-month / 12,000-mile guarantee." },
      ],
      avatars: [face("1507003211169-0a1dd7228f2d"), face("1494790108377-be9c29b29330"), face("1500648767791-00dcc994a43e")],
      contactLabel: "Book appointment",
    },
    clients: {
      label: "Trusted by Thousands of Customers",
      names: ["VOLTA", "Northway", "AXLE&CO", "Fleetly", "MERIDIAN", "Roadhaus", "Kinetic", "PARC", "Drivo"],
      moreLabel: "+ Many more",
    },
    caseStudy: {
      label: "Case study",
      title: "Real repairs. Real results.",
      image: u("1503376780353-7e6692767b70", "w=1800&q=75"),
      jobLabel: "Engine performance restoration",
      car: "BMW 320D",
      info: [
        ["Issue:", "Engine warning light"],
        ["Diagnosis:", "Faulty EGR valve"],
        ["Repair Time:", "4 Hours"],
      ],
      quote: "The team diagnosed the issue quickly, explained every step, and had my car back on the road sooner than expected.",
      author: "Alex Carter",
    },
  },

  why: {
    label: "Why choose us",
    title: "From fixed-price quotes to industry-leading diagnostics, every service is designed to give you complete confidence in your vehicle and the team working on it.",
    items: [
      { icon: "tag", title: "Fixed-price quotes", text: "The price we quote is the price you pay. If we spot something else, we ask first." },
      { icon: "calendar", title: "12-month warranty", text: "Every repair is guaranteed for 12 months or 12,000 miles, parts and labor." },
      { icon: "shield-check", title: "Dealer-level kit", text: "Manufacturer-grade diagnostics without the manufacturer-grade bill or the wait." },
    ],
  },

  reviews: {
    label: "User feedback",
    titleLines: ["Trusted by people who", "hate being ripped off."],
    rating: "4.9",
    countLabel: "412 verified Google reviews",
    items: [
      { text: "Quoted a fair fixed price, and that’s exactly what I paid when I collected. First garage I’ve actually trusted.",
        name: "Caroline Wells", car: "VW Golf GTI", avatar: face("1438761681033-6461ffad8d80") },
      { text: "Found an electrical fault two other places missed. Diagnosed and back on the road the same day.",
        name: "Sofia Conti", car: "BMW 3 Series", avatar: face("1534528741775-53994a69daeb") },
      { text: "Booked online, dropped the keys, sorted. They explained everything in plain English - no jargon, no pressure.",
        name: "Lukas Schneider", car: "Nissan Qashqai", avatar: face("1472099645785-5658abf4ff4e") },
    ],
  },

  technician: {
    label: "Meet the Technician Before the Repair Begins",
    name: "Dan Whitlock",
    role: "Founder & MOT tester · 17 yrs",
    image: u("1504222490345-c075b6008014"),
    imageAlt: "Founder in the workshop",
    quote: "I started Carvan because I was sick of watching mates get overcharged. We quote the price first, every single time, and we’d rather keep you for life than win you once.",
  },
  team: [
    { name: "Marcus Hill", role: "Senior technician · 12 yrs", image: face("1500648767791-00dcc994a43e", 500, 600) },
    { name: "Sofia Reyes", role: "Diagnostics lead · 9 yrs", image: face("1494790108377-be9c29b29330", 500, 600) },
    { name: "Priya Anand", role: "Service advisor · 6 yrs", image: face("1534528741775-53994a69daeb", 500, 600) },
    { name: "Tom Beckett", role: "Tire tech · 5 yrs", image: face("1507003211169-0a1dd7228f2d", 500, 600) },
  ],

  pricing: {
    label: "Pricing you can trust",
    title: "Prices you can see before you call.",
    items: [
      { title: "Interim service", text: "Oil & filter change, 30-point safety check, fluids topped up", price: "from $119", badge: { label: "Most popular", tone: "yellow" } },
      { title: "Full service", text: "Interim service plus air, fuel & cabin filters and full inspection", price: "from $199", badge: { label: "Best value", tone: "blue" } },
      { title: "MOT test", text: "Class 4 test with free retest within 10 working days", price: "$40" },
      { title: "Diagnostic check", text: "Full fault-code scan plus written findings, redeemable against repair", price: "$49" },
      { title: "Brake pads (pair, fitted)", text: "Genuine or OE-quality pads, fitted and road-tested", price: "from $129" },
      { title: "Air-con re-gas", text: "Re-gas, leak check and full system performance test", price: "from $69" },
    ],
  },

  guarantee: {
    label: "Our guarantee",
    title: "If we fix it, we stand behind it.",
    badges: ["Parts & labor covered", "No-quibble returns", "In writing, every time"],
    image: u("1492144534655-ae79c964c9d7"),
    seal: { number: "12", text: "month / 12,000 miles", ring: "Carvan • Guarantee repair • Carvan • Guarantee repair •" },
  },
  quoteExample: {
    label: "No surprises",
    title: "See the bill before we lift a spanner",
    checklist: [
      "The quote is the price. Full stop.",
      "Itemised parts and labor, in plain English.",
      "Nothing extra without your approval first.",
      "Photos of worn parts sent straight to your phone.",
    ],
    receipt: {
      code: "QUOTE #2026-0417",
      car: "VW Golf 1.6 TDI",
      plate: "BD18 KXV",
      lines: [
        ["Front brake pads & discs", "$218.00"],
        ["Labor – 1.5 hrs", "$90.00"],
        ["Brake fluid & sundries", "$24.00"],
      ],
      vat: ["VAT (20%)", "$66.40"],
      total: "$398.40",
    },
  },

  faq: {
    label: "Frequently Asked Questions",
    title: "Questions about servicing & repairs?",
    cta: { title: "Got vehicle questions?", text: "Need advice before booking? Reach out to our team for fast and friendly support." },
    items: [
      { q: "Do you work on all makes and models?", a: "Yes. Being independent means we service and repair every make from a Ford Fiesta to a Range Rover with the right tools and genuine or OE-quality parts." },
      { q: "Will I get a price before any work starts?", a: "Yes. We provide a clear quote before any work begins, explaining the required repairs, expected costs, and available options so you can approve everything with complete confidence." },
      { q: "Is the work guaranteed?", a: "Yes. All repairs and servicing are completed to high standards and backed by our workmanship guarantee, giving you added confidence and reliable performance long after your visit." },
      { q: "Can I get a courtesy car or collection?", a: "Yes. Depending on availability, we can arrange a courtesy car or vehicle collection to help keep your day moving while your car is being serviced or repaired." },
      { q: "How long will my car be off the road?", a: "Most repairs are completed as quickly as possible, with timing depending on the work required and parts availability. We'll keep you updated and provide an estimated completion time." },
    ],
  },

  footer: {
    ctaImage: u("1486262715619-67b85e0b08d3", "w=2000&q=75"),
    ctaLabel: "Ready when you are",
    ctaTitle: "Book your car in today.",
    blurb: "Get service reminders and seasonal check-ups. No spam, just the stuff that keeps your car healthy.",
  },

  pages: {
    services: {
      description: "Servicing & MOT, brakes, tires, diagnostics, air-con and engine repairs for every make, with fixed-price quotes and a 12-month warranty.",
      hero: {
        image: u("1625047509248-ec889cbff17f", "w=2000&q=80"),
        label: "Service",
        title: "Everything under one roof.",
        text: "From an MOT to a major engine job, we service and repair every make with dealer-level kit, genuine parts, and a fixed price quoted before any work starts.",
        cta: { label: "See our services", href: "#service-list" },
      },
    },
    about: {
      description: "An independent workshop since 2009. Honest, fixed-price repairs by manufacturer-trained technicians.",
      hero: {
        image: u("1504222490345-c075b6008014", "w=2000&q=80"),
        label: "About us",
        title: "Honest work. Since 2009.",
        text: "From an MOT to a major engine job, we service and repair every make with dealer-level kits, genuine parts, and a fixed price quoted before any work starts.",
        cta: { label: "Book your car in", href: "/contact" },
      },
      stats: [
        { value: 12.4, decimals: 1, suffix: "k", label: "Cars fixed right" },
        { value: 37, decimals: 0, suffix: "", label: "Makes serviced" },
        { value: 4.9, decimals: 1, suffix: "", label: "From 412 reviews" },
        { value: 17, decimals: 0, suffix: "", label: "Years independent" },
      ],
      story: {
        label: "Our Story",
        title: "The right repair, the first time.",
        text: "After seeing drivers overcharged and confused for years, we built a workshop focused on honest service, quality workmanship, and complete transparency.",
        bullets: ["Fixed-price quotes before every repair", "Diagnostics without dealership costs", "Quality parts and workmanship guaranteed"],
        image: u("1580273916550-e323be2ae537"),
        imageAlt: "A car in the workshop",
        badge: { big: "2009", small: "Est. in Bristol" },
      },
      people: {
        label: "Our people",
        title: "Real people behind every repair.",
        text: "As we've grown, our values haven't changed. We believe vehicle repairs should be straightforward, transparent, and stress-free. That's why we keep you informed at every stage and only carry out work you've approved.",
        bullets: ["Friendly, experienced technicians", "Clear communication from start to finish", "Trusted by local drivers year after year"],
        image: u("1615906655593-ad0386982a0f"),
        imageAlt: "Technician working on an engine",
      },
      values: {
        label: "How we work",
        title: "What we stand for.",
        items: [
          { title: "Transparency", text: "We quote before we touch. No extras added without your approval. The price we give is the price you pay." },
          { title: "Genuine parts", text: "We fit manufacturer-grade or OE-quality parts on every job. Cheap alternatives cost more in the long run." },
          { title: "Clear communication", text: "We explain what's wrong in plain English, with no jargon, no upselling, and no vague \"we recommend\" lists." },
        ],
      },
      teamHeading: {
        label: "Meet the Technicians",
        title: "People who actually know cars.",
        text: "Every mechanic at Carvan is trained to manufacturer level. No apprentices working unsupervised, no guesswork.",
      },
    },
    work: {
      description: "Real repairs, real results. Case studies from the Carvan workshop — what was wrong, how we found it, and what it cost.",
      hero: {
        image: "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=2000&q=80",
        label: "Our Work",
        title: "Real repairs. Real results.",
        text: "What was wrong, how we found it, and what it cost — straight from the job sheet. No stock stories, no surprise bills.",
        cta: { label: "Browse case studies", href: "#work-grid" },
      },
      stats: [
        { value: 12.4, decimals: 1, suffix: "k", label: "Cars fixed right" },
        { value: 98, decimals: 0, suffix: "%", label: "Fixed first time" },
        { value: 4.9, decimals: 1, suffix: "", label: "Average rating" },
        { value: 0, decimals: 0, suffix: "", prefix: "$", label: "Surprise charges" },
      ],
      heading: {
        label: "Case studies",
        title: "Recent jobs from the workshop.",
        text: "Every job below was quoted before we started — and every customer paid exactly that.",
      },
    },
    contact: {
      description: "Book your car in. Free inspection and a fixed-price quote before any work starts.",
      label: "Request a booking",
      title: "Book your car in.",
      text: "Tell us what’s going on and pick a time that suits. We’ll confirm by phone, inspect it free, and quote a fixed price before any work starts, with no hidden surprises or fees.",
      needs: ["Service & MOT", "Brakes", "Diagnostics", "Engine", "Tires", "Air-Con"],
      days: ["This week", "Next week", "Weekend", "I’m flexible"],
      talkText: "A real mechanic picks up, not a call center. Call or WhatsApp during opening hours.",
      replyNote: "We reply within the hour",
    },
  },

  work,
};

export default carvan;
