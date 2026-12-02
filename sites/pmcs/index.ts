/*
 * Perth Mobile Caravan Service & Repair (PMCS) — Jamie, Baldivis WA (mobile, comes to you). Built 2026-12-02.
 * Sources: perthmobilecaravanservice.com (Wix, last changed Dec 2021), facebook.com/perthmobilecaravanservice
 *   (photos fetched logged-out; captions, reviews and About from Adnan's Chrome-extension report 2026-12-02),
 *   Google Maps listing (4.8★ / 44 reviews).
 * Choices:
 *   - Copy is theirs (site + Facebook posts), lightly tidied. Reviews word for word with name + source, not edited.
 *   - Owner photo = the tradesman in several FB job photos, very likely Jamie (not tagged) — CONFIRM before pitching.
 *   - Licence "MRB 17235" from their own 8 Jun 2020 Facebook post. Insurers from their 7 Sep 2020 post.
 *   - Experience: site/FB say "over 15", "18", and "20 years" — the conservative "over 15 years" is used.
 *   - Hours: Google (Mon–Sat 8am–4pm); old site said "Seven Days a Week".
 *   - Theme: yellow from Jamie's signwritten service van (per Adnan). Logo text only.
 * Hidden (not published by the client): prices (2020 FB prices are outdated), guarantee, FAQ, team, process steps.
 */
import type { Site } from "../types";
import work from "./work";

const m = (name: string) => `/clients/pmcs/more/${name}.jpg`;
const w = (job: string, n: number) => `/clients/pmcs/work/${job}/${n}.jpg`;

const pmcs: Site = {
  slug: "pmcs",
  name: "Perth Mobile Caravan Service",
  logoIcon: "caravan",
  bookLabel: "Book a mobile service",
  meta: {
    title: "Perth Mobile Caravan Service & Repair — We come to you",
    description:
      "Mobile caravan and RV servicing, repairs, insurance repairs and accessory fitting at your home or caravan park. MRB licensed. Baldivis, Rockingham and Perth's southern suburbs.",
  },
  theme: {
    "--color-brand": "#f2b705",
    "--color-brand-light": "#ffcd3c",
  },

  contact: {
    phone: "0419 912 198",
    phoneHref: "tel:+61419912198",
    email: "perthmobilecaravanservice@gmail.com",
    address: ["Mobile — we come to you", "Based in Baldivis WA 6171"],
    hoursSummary: "Mon–Sat 8am–4pm · Mobile, we come to you",
    hours: [
      ["Mon – Sat", "8am – 4pm"],
      ["Sunday", "Closed"],
    ],
    mapEmbed: "https://www.google.com/maps?q=Baldivis%20WA%206171&output=embed",
    directions: "https://www.google.com/maps/search/?api=1&query=Perth%20Mobile%20Caravan%20Service%20and%20Repairs%20Baldivis",
  },
  socials: [{ label: "Facebook", href: "https://www.facebook.com/perthmobilecaravanservice/", icon: "f" }],

  serviceArea: ["Baldivis", "Rockingham", "Safety Bay", "Warnbro", "Waikiki", "Secret Harbour", "Atwell", "Leeming", "Canning Vale", "Perth"],
  insurers: ["RAC", "SGIO", "CIL", "AAMI", "GIO"],
  brands: ["Jayco", "Coromal", "New Age", "Kimberley Kampers", "Webasto", "ROMA", "La Vista", "Retreat", "Thetford"],

  ticker: [
    "We come to you",
    "★ 4.8 from 44 Google reviews",
    "MRB licensed — 17235",
    "No call-out fee",
    "Log book servicing",
    "Insurance repairs",
    "Diesel heaters",
    "Pre-purchase inspections",
    "All makes & models",
  ],

  services: [
    {
      slug: "servicing", icon: "wrench", title: "General & Log Book Servicing", image: m("servicing"),
      text: "We're mobile, so we come to you. No more hooking up the van from your tight storage space and towing it in traffic to a repairer, then returning to collect it at the end of the day. No call-out fee and prompt, professional service.",
      bullets: ["General log book servicing", "1st services", "Complete service with full report", "Brake and bearing servicing with report"],
      card: { text: "We come to you — no towing, no call-out fee. Complete service with a full report.", image: m("servicing") },
      bookingLabel: "Servicing",
    },
    {
      slug: "repairs", icon: "hammer", title: "Repairs", image: m("repairs"),
      text: "We have the experience to deal with any repair to your prized possession — from general repairs to insurance repairs.",
      bullets: ["Fridges, plumbing and hot water", "Suspension, axles, brakes and bearings", "12V electrical", "Timber work, panels, ceilings and windows", "Roof hatches, roof resealing and leaks"],
      card: { text: "Fridges, suspension, 12V electrical, timber, panels, ceilings, roof resealing and leaks.", image: m("repairs") },
      bookingLabel: "Repair",
    },
    {
      slug: "insurance", icon: "shield-check", title: "Insurance Repairs", image: m("insurance"),
      text: "Had an incident with a stationary object, or been the victim of storm damage or any insurable event? Give us a call. We do work for all major insurance companies — obligation-free quotes and advice.",
      bullets: ["Damaged awnings", "Collisions", "Water ingress", "Storm damage"],
      card: { text: "Collisions, storm damage, water ingress and awnings. Obligation-free quotes for all major insurers.", image: m("insurance") },
      bookingLabel: "Insurance repair",
    },
    {
      slug: "accessories", icon: "plug", title: "Accessory Fitting", image: m("accessory"),
      text: "Got a new accessory, or seen one you would like on another caravan or RV? We can help with sourcing and fitting almost any accessory to your van. From bike racks to solar panels, we have you covered.",
      bullets: ["Bike racks", "Solar panels and batteries", "12V sockets, fans, TVs and radios", "Roof hatches, external hatches and roll-out awnings"],
      card: { text: "Bike racks, solar panels, batteries, 12V sockets, TVs, hatches and roll-out awnings.", image: m("accessory") },
      bookingLabel: "Accessory fitting",
    },
    {
      slug: "diesel-heaters", icon: "flame", title: "Diesel Heaters & Hot Water", image: m("heater"),
      text: "Diesel air heaters installed to get the van ready for winter, plus hot water system servicing, repairs and replacements — including Webasto diesel units.",
      bullets: ["Diesel air heater installation", "Hot water servicing and anode replacement", "Webasto overhauls"],
      bookingLabel: "Diesel heater / hot water",
    },
    {
      slug: "satellite", icon: "satellite-dish", title: "Auto Satellite Systems", image: m("satellite"),
      text: "We supply and fit a range of auto-tracking satellite systems. No need to get frustrated tuning in that manual dish — just pull up, press a button and you're watching your favourite channel in minutes.",
      bullets: ["Auto-tracking satellite systems", "TV aerials and reception fixes"],
      bookingLabel: "Satellite / TV",
    },
    {
      slug: "water-tanks", icon: "droplets", title: "Water & Grey Water Tanks", image: m("tanks"),
      text: "A lot of national parks will not allow entry without a grey water tank. We can assist with fitting a grey water tank and any additional water tanks.",
      bullets: ["Grey water tanks", "Additional water tanks"],
      bookingLabel: "Water tanks",
    },
    {
      slug: "pre-purchase", icon: "clipboard-check", title: "Pre-Purchase Inspections", image: m("prepurchase"),
      text: "Purchasing a caravan can be a costly exercise. Have the confidence and knowledge in what you are about to purchase. We do a full and comprehensive caravan inspection with a full written report and an unbiased view of the van's condition.",
      bullets: ["Full, comprehensive inspection", "Full written report", "Unbiased advice"],
      bookingLabel: "Pre-purchase inspection",
    },
  ],

  home: {
    hero: {
      image: m("hero"),
      imageAlt: "Jamie servicing a caravan wheel in a customer's driveway",
      label: "Mobile caravan & RV service · Perth",
      lines: ["We come", "to you."],
      formTitle: "Book a mobile service",
    },
    servicesHeading: { label: "What we do", title: "Service & repairs at your place" },
    clients: {
      label: "Insurance repairs for all major insurers",
      names: ["RAC", "SGIO", "CIL", "AAMI", "GIO"],
      moreLabel: "& many more",
    },
    caseStudy: {
      label: "Recent work",
      title: "No job too big or small.",
      image: w("sterling-ceiling", 1),
      jobLabel: "Ceiling collapse repair",
      car: "Jayco Sterling",
      info: [
        ["Problem:", "Ceiling collapse"],
        ["Repair:", "Roof frame rebuilt"],
        ["Extra:", "Reinforced over slide-outs"],
      ],
      quote: "Wow big job glad not mine lol",
      author: "Ron Coles, on Facebook",
    },
  },

  why: {
    label: "Why Perth Mobile Caravan Service",
    title: "It's our dedication that differentiates us. What better than we come to you — no need to battle with getting the van out and towing it in traffic.",
    items: [
      { icon: "caravan", title: "We come to you", text: "Your driveway, your storage facility or your caravan park — we take the hassle out of caravan and RV service." },
      { icon: "badge-check", title: "MRB licensed", text: "Licensed repairer (MRB 17235) with over 15 years in caravan and RV service and repair." },
      { icon: "shield-check", title: "Insurance repairs", text: "We do work for all major insurance companies, with obligation-free quotes and advice." },
    ],
  },

  reviews: {
    label: "Customer reviews",
    titleLines: ["Don't just take", "my word for it."],
    rating: "4.8",
    countLabel: "44 Google reviews",
    items: [
      { name: "Moira Robinson", car: "Google review",
        text: "Jamie is amazing , professional, reliable & honest. Replaced awning and hot water system, I've also had a few other issues including leaking hot water line and was only to happy come out and fix on his very busy schedule.\nHighly recommend 🤩" },
      { name: "Rosemary Dwyer", car: "Google review",
        text: "So good to be able to have Jamie come to service our van at the storage facility where it's kept. Very thorough service including window and roof seals, even awning. Replaced both electric brake magnets which were badly worn. We were given a detailed list of items checked and repairs. Very nice to deal with and we feel happy that our van has been thoroughly checked." },
      { name: "Konrad Drogemuller", car: "Google review",
        text: "Jamie has been servicing my van(s) for almost 10 years. Always reliable, knowledgeable and honest." },
      { name: "Tony Cheverton", car: "Facebook review",
        text: "Jamie and his Team were brilliant, they managed to fit my Discovery in for a service before I leave on a journey across the Nullarbor even though he's extremely busy. I'm extremely grateful for the advice Jamie provided and the extra time and help he provided. Do yourself a favour and use his services and knowledge highly recommend" },
      { name: "Anthony McArdle", car: "Facebook review",
        text: "We are from Melb on a big trip and booked our annual van service in the caravan park we are at.  Jamie and Soraya came and did an excellent job, the service was spot on and comprehensive, the explanation and advice on various towing matters invaluable, the customer service and chat about trips and cars was nice." },
      { name: "Rod Dawkins", car: "Facebook review",
        text: "Jamie thank you so much for servicing my van yesterday, its better than its ever been.\nI can't recommend Jamie enough, totally professional and went above and beyond.  I am so relieved to have finally found a caravan guy who really knows what he is doing and doesn't gouge you, like my experience with other \"reputable\" dealers.   Its always been so stressful getting it serviced elsewhere.\nCheers Jamie and see you for the next service.  You da man!" },
    ],
  },

  technician: {
    label: "G'day — I'm Jamie, the owner",
    name: "Jamie",
    role: "Owner · MRB licensed 17235",
    image: m("jamie"),
    imageAlt: "Jamie at work on a caravan",
    quote:
      "I've been fixing caravans for more than 15 years — first mobile, then 13 years running my own workshop. I sold the workshop to get back to what I love: coming to you, with good old fashioned service, excellent advice and options.",
  },

  footer: {
    ctaImage: m("footer"),
    ctaLabel: "We come to you",
    ctaTitle: "Book your mobile service.",
    blurb: "Mobile service and repairs to all makes and models of RV and caravans — servicing, repairs, modifications, accessory fitting and insurance repairs. MRB licensed 17235.",
    newsletter: false,
  },

  pages: {
    services: {
      description: "Mobile log book servicing, repairs, insurance repairs, accessory fitting, diesel heaters, satellite systems, water tanks and pre-purchase inspections.",
      hero: {
        image: m("services-hero"),
        label: "Services",
        title: "Everything, in your driveway.",
        text: "Service, repairs, modifications, accessory fitting and insurance quotes and repairs — to all makes and models of RV and caravan.",
        cta: { label: "See our services", href: "#service-list" },
      },
    },
    about: {
      description: "I'm Jamie — more than 15 years in caravan and RV repair, 13 of them running my own workshop. Now I'm fully mobile across Perth's southern suburbs.",
      hero: {
        image: m("about-hero"),
        label: "About us",
        title: "Old fashioned service.",
        text: "I'm Jamie — an avid caravanner who loves to travel, and passionate about excellent customer service and quality work.",
        cta: { label: "Book a mobile service", href: "/contact" },
      },
      stats: [
        { value: 4.8, decimals: 1, suffix: "", label: "Google rating" },
        { value: 44, decimals: 0, suffix: "", label: "Google reviews" },
        { value: 15, decimals: 0, suffix: "+", label: "Years in caravan & RV repair" },
        { value: 881, decimals: 0, suffix: "", label: "Facebook followers" },
      ],
      story: {
        label: "Our story",
        title: "From mobile, to workshop, back to you.",
        text: "I started out doing small mobile repairs more than 15 years ago. The demand became great enough that I needed more space, so I started a larger business focused on workshop repairs — and ran it successfully for the next 13 years. Wanting a change, I sold the workshop and went back to my original plan: servicing my customers in the mobile environment.",
        bullets: ["Complete rebuilds and accident repair", "Cabinet fabrication, sheet metal, welding", "Diesel heating, solar 12V, chassis and suspension"],
        image: m("story"),
        imageAlt: "Me at work on a caravan",
        badge: { big: "15+", small: "Years experience" },
      },
      people: {
        label: "Factory repair agent",
        title: "Trusted by the brands.",
        text: "I was a factory repair agent for Jayco, Coromal, New Age, Kimberley Kampers, Webasto, ROMA, La Vista, Retreat, Thetford and many more — so I know these vans inside out.",
        bullets: ["MRB licensed — 17235", "Insurance repairer for all major insurers", "All makes and models of caravan and RV"],
        image: m("people"),
        imageAlt: "Repair work inside a caravan",
      },
      values: {
        label: "How we work",
        title: "Back on the road, safely.",
        items: [
          { title: "We come to you", text: "No need to battle with getting the van out and towing it in traffic. We take the hassle out of caravan and RV service at your home." },
          { title: "No call-out fee", text: "Prompt, professional service — give us a try and see just how easy it is to get your RV serviced." },
          { title: "Safety first", text: "We believe in getting you back on the road as soon, and as safely, as possible." },
        ],
      },
      teamHeading: { label: "The team", title: "The team", text: "" },
    },
    work: {
      description: "Recent mobile caravan repairs from Perth Mobile Caravan Service & Repair.",
      hero: {
        image: m("work-hero"),
        label: "Our work",
        title: "Rebuilds & repairs.",
        text: "No job too big or small — here are some of the jobs we've done in driveways, storage yards and caravan parks around Perth.",
        cta: { label: "See the jobs", href: "#work-grid" },
      },
      stats: [
        { value: 4.8, decimals: 1, suffix: "", label: "Google rating" },
        { value: 44, decimals: 0, suffix: "", label: "Google reviews" },
        { value: 15, decimals: 0, suffix: "+", label: "Years experience" },
        { value: 881, decimals: 0, suffix: "", label: "Facebook followers" },
      ],
      heading: {
        label: "Recent jobs",
        title: "From the Facebook page.",
        text: "Ceilings, lifters, wood rot and insurance repairs — done right, wherever your van is.",
      },
    },
    contact: {
      description: "Book a mobile caravan service or repair with Perth Mobile Caravan Service & Repair. Phone 0419 912 198.",
      label: "Get in touch",
      title: "Book a mobile service.",
      text: "Tell me what your caravan or RV needs and where it's kept — your home, a storage facility or a caravan park. Obligation-free quotes for any repair.",
      needs: ["Servicing", "Repair", "Insurance repair", "Accessory fitting", "Diesel heater / hot water", "Satellite / TV", "Water tanks", "Pre-purchase inspection"],
      days: ["This week", "Next week", "Next month", "I’m flexible"],
      talkText: "I'm mobile, so I work in with you. Call or message me on 0419 912 198 — I'll get back to you as soon as I'm off the tools.",
      replyNote: "",
      formNote: "Obligation-free quotes for any repair",
      successText: "Thanks — your request has been sent. We'll be in touch to confirm a time.",
    },
  },

  work,
};

export default pmcs;
