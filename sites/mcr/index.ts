/*
 * Melbourne Caravan Repairs (MCR) — Brett, Carrum Downs VIC. Built 2026-12-01.
 * Sources: mcr.net.au (old site), melbournecaravanrepairs.au (trial site), sky-deck.com.au, facebook.com/melbournecaravanrepairs
 *   (photos fetched logged-out; captions + reviews from Adnan's Chrome-extension report), Google Maps listing (rating + reviews).
 * Choices:
 *   - All copy is theirs (site / Facebook captions), lightly edited for spelling (alot, preperations, recieve, Pheonix…).
 *   - Reviews are word for word with name + source (Google = 10 newest at 2026-12-01, Facebook = page reviews). Not edited.
 *   - Owner "Brett" comes from the reviews (one calls him the owner). No photo of Brett exists → workshop photo instead.
 *   - Hours from their own trial site (9.30am–5pm, weekends by appointment); Google says Mon–Fri 9–5.
 *   - Job "custom-offroad-poptop" photo 2 is an unattached FB photo that appears to be the same build (approved by Adnan).
 *   - Hail job uses 3 photos (customer-face photo left out, per Adnan); 2 of them are small originals (~430px).
 *   - Theme: teal from their old site header. Logo text only (their logo is not used unless asked).
 * Caveats: no prices, guarantee, FAQ, team or process steps are published by the client, so those sections are hidden.
 *   "Over 70%" (About page) vs "over 80%" (Services page) insurance work — the lower figure is used.
 */
import type { Site } from "../types";
import work from "./work";

const m = (name: string) => `/clients/mcr/more/${name}.jpg`;
const w = (job: string, n: number) => `/clients/mcr/work/${job}/${n}.jpg`;

const mcr: Site = {
  slug: "mcr",
  name: "Melbourne Caravan Repairs",
  logoIcon: "caravan",
  bookLabel: "Book your caravan in",
  meta: {
    title: "Melbourne Caravan Repairs — Carrum Downs, VIC",
    description:
      "Insurance repairs, hail and storm damage, off-grid power, servicing and custom modifications for most makes of caravans, poptops and campers. Carrum Downs, VIC.",
  },
  theme: {
    "--color-brand": "#4fbcc4",
    "--color-brand-light": "#7dd0d6",
  },

  contact: {
    phone: "03 9548 0154",
    phoneHref: "tel:+61395480154",
    email: "sales@mcr.net.au",
    address: ["16 Sahra Grove", "Carrum Downs VIC 3201"],
    hoursSummary: "Mon–Fri 9.30am–5pm · Weekends by appointment",
    hours: [
      ["Mon – Fri", "9.30am – 5pm"],
      ["Weekends", "By appointment"],
    ],
    mapEmbed:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d762.415705851043!2d145.16104801178696!3d-38.10299068985916!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6ad60ceac46522ef%3A0x325a56554581bcca!2s16%20Sahra%20Grove%2C%20Carrum%20Downs%20VIC%203201!5e1!3m2!1sen!2sau!4v1745812258630!5m2!1sen!2sau",
    directions: "https://www.google.com/maps/dir/?api=1&destination=16%20Sahra%20Grove%2C%20Carrum%20Downs%20VIC%203201",
  },
  socials: [{ label: "Facebook", href: "https://www.facebook.com/melbournecaravanrepairs/", icon: "f" }],

  insurers: ["RACV", "CIL", "AAMI", "NRMA", "MHIA", "Allianz", "APIA", "Suncorp", "QBE", "HBA"],
  brands: ["Kedron", "ZoneRV", "Bushtracker", "Jayco", "Royal Flair", "Supreme", "Golf", "Windsor", "Viscount", "Millard", "Coromal"],

  ticker: [
    "★ 4.9 from 92 Google reviews",
    "Insurance repairs",
    "Hail & storm damage",
    "Off-grid lithium & solar",
    "Most makes & models",
    "Coromal warranty agents",
    "Since 2003",
    "Birthplace of the Sky-Deck",
    "Carrum Downs, VIC",
  ],

  services: [
    {
      slug: "insurance-accident", icon: "shield-check", title: "Insurance & Accident Repairs", image: m("tree-damage"),
      text: "We are specialists in insurance repairs, with over 70% of our annual work coming from major insurers. We work closely with most insurers including RACV, CIL, AAMI, NRMA, MHIA, Allianz, APIA, Suncorp, QBE and HBA — and we can provide online quoting for most insurance repairs.",
      bullets: ["Online quoting for most insurance repairs", "We work closely with most insurers", "Repaired and made better than new"],
      card: { text: "Over 70% of our work comes from major insurers. Online quoting for most insurance repairs.", image: m("tree-damage") },
      bookingLabel: "Insurance repair",
    },
    {
      slug: "hail-storm", icon: "cloud-hail", title: "Hail & Storm Damage", image: w("hail-damage", 1),
      text: "Hail, storm and collision damage repaired — walls stripped, repaired, relined and resheeted, wiring repaired and decals replaced so it's better than it was to start with.",
      bullets: ["Hail and storm insurance claims", "Stripped, relined and resheeted", "Decals upgraded while we repair"],
      card: { text: "Damage from hail or collision repaired — and made better than it was to start with.", image: m("repair-during") },
      bookingLabel: "Hail / storm damage",
    },
    {
      slug: "off-grid-power", icon: "battery-charging", title: "Off-Grid Power & Solar", image: m("solar"),
      text: "Melbourne Caravan Repairs are specialists in off-grid preparations. From large scale off-grid power systems and lithium installations to solar panel installations and caravan electrics.",
      bullets: ["Off-grid lithium installations", "Solar panel installations", "Caravan electrics"],
      card: { text: "From large scale off-grid power systems to solar panel installations and caravan electrics.", image: m("batteries") },
      bookingLabel: "Off-grid & solar",
    },
    {
      slug: "servicing", icon: "wrench", title: "Servicing", image: m("servicing"),
      text: "Melbourne Caravan Repairs can service your caravan, pop top or camper trailer — whether it be a pre-holiday trip service or just the brakes and bearings.",
      bullets: ["Pre-holiday trip servicing", "Brakes and bearings", "Suspension"],
      bookingLabel: "Servicing",
    },
    {
      slug: "leaks-resealing", icon: "droplets", title: "Leaks & Resealing", image: m("reseal"),
      text: "When we suggest that you should reseal your caravan every 10 years or less… this is why! Don't let this happen to your pride and joy. Book in and have it done sooner rather than later.",
      bullets: ["Water leaks found and fixed", "Full caravan reseals", "Wood rot repaired"],
      bookingLabel: "Leak / reseal",
    },
    {
      slug: "custom-refits", icon: "hammer", title: "Refits & Custom Modifications", image: m("makeover"),
      text: "As a dedicated repair facility there is not a lot we do not do — refits, dust suppression systems and other custom modifications. We are also warranty and service agents for Coromal Caravans.",
      bullets: ["Interior refits and makeovers", "Dust suppression systems", "Fridges, hot water and plumbing"],
      card: { text: "Refits, dust suppression systems and other custom modifications. There is not a lot we do not do.", image: m("makeover") },
      bookingLabel: "Refit / modification",
    },
    {
      slug: "awnings", icon: "tent", title: "Awnings", image: m("awning"),
      text: "Rollout awnings supplied and fitted — even a Carefree Fiesta rollout awning on a motorsport toy hauler.",
      bullets: ["Rollout awnings fitted", "Awning replacements"],
      bookingLabel: "Awning",
    },
    {
      slug: "sky-deck", icon: "caravan", title: "Sky-Deck Vehicle Veranda", image: m("skydeck"),
      text: "The Sky-Deck™ is a patent-protected Australian invention, created here at Melbourne Caravan Repairs: a self-supporting RV veranda that easily erects in less than 60 seconds, with over 3.5 sq/m of elevated, hand-railed deck at your disposal.",
      bullets: ["Designed and made by MCR", "Erects in less than 60 seconds", "Over 3.5 sq/m of deck space"],
      bookingLabel: "Sky-Deck",
    },
  ],

  home: {
    hero: {
      image: m("hero"),
      imageAlt: "A caravan repaired in the Melbourne Caravan Repairs workshop",
      label: "Caravan repairs · Carrum Downs, since 2003",
      lines: ["Better", "than new."],
      formTitle: "Book your caravan in",
    },
    servicesHeading: { label: "What we do", title: "Repairs, servicing & modifications" },
    clients: {
      label: "We work closely with most insurers",
      names: ["RACV", "CIL", "AAMI", "NRMA", "MHIA", "Allianz", "APIA", "Suncorp", "QBE"],
      moreLabel: "HBA & many more",
    },
    caseStudy: {
      label: "Recent work",
      title: "No job too big or small.",
      image: w("branch-damage", 1),
      jobLabel: "Branch damage repair",
      car: "Front wall rebuilt",
      info: [
        ["Damage:", "Front wall, lining & lower panels"],
        ["Repair:", "Stripped, relined & resheeted"],
        ["Extra:", "Black checkerplate stoneguard"],
      ],
      quote: "Great job......looks like new.",
      author: "Ruth Manning, on Facebook",
    },
  },

  why: {
    label: "Why Melbourne Caravan Repairs",
    title: "We have built ourselves a reputation of consistently high levels of customer service and workmanship.",
    items: [
      { icon: "shield-check", title: "Insurance specialists", text: "Over 70% of our annual work comes from major insurers including CIL, AAMI, NRMA, RACV and many more." },
      { icon: "badge-check", title: "Quality parts only", text: "We deal only with the leading suppliers of the caravan and RV industry, ensuring you only receive quality parts and service." },
      { icon: "caravan", title: "Most makes & models", text: "From Jayco and Coromal to Kedron, ZoneRV and Bushtracker — and we're warranty and service agents for Coromal Caravans." },
    ],
  },

  reviews: {
    label: "Customer reviews",
    titleLines: ["What customers say", "about Brett."],
    rating: "4.9",
    countLabel: "92 Google reviews",
    items: [
      { name: "Laura", car: "Google review",
        text: "So happy that we found Brett at Melbourne Caravan Repairs. Lovely bloke, a wealth of knowledge and happy to share good advice. Called in a pickle. He squeezed us in, diagnosed the problem and fixed our caravan quickly to a fantastic standard and for a very reasonable price. Won't ever be taking our caravan to be serviced by anyone else. Thanks Brett" },
      { name: "Shane", car: "Google review",
        text: "Had a insurance repair done and couldn't be happier with the end result. Brett is very knowledgeable on all aspects of caravans and quick to pass on tips and tricks to help keep your caravan in top condition. Would highly recommend Brett for his professionalism and attention to detail." },
      { name: "Katrina Richards", car: "Google review",
        text: "Couldn't recommend these guys more highly. They completed our caravan electrical and fridge upgrades to an exceptional standard, with great attention to detail and obvious expertise. They also pulled out all the stops to get everything finished on a very tight timeline so we could begin our lap around Australia as planned. The quality of the workmanship was outstanding, and the owner's knowledge and advice gave us complete confidence. We'll definitely be back for any future upgrades." },
      { name: "Gai Downing", car: "Google review",
        text: "After continual loud buzzing noises coming from our MV's internal battery/inverter system, we sought the help of Brett. He firstly, was brilliant in advising various practical solutions. The 6 week wait we had before Brett could start work was well worth the delay. We were thrilled with his mechanical expertise & our new internal set-up. Brett is a true perfectionist & we would recommend him without hesitation" },
      { name: "Christine G", car: "Google review",
        text: "We just had our Caravan serviced by Brett and he is a pleasure to deal with. He is highly skilled at his job, he is generous with his time and advice, and his workshop is immaculate which indicates how much or a perfectionist he is with his work. I recommend you book in early as he is a very busy man..." },
      { name: "Kevin Cameron", car: "Facebook review",
        text: "Took my van to MCR with undetected water leak. My own searches lead to a conclusion of a big job to find and fix leak. After an hour with Brett the leaked was detected (I missed it) and repaired. Saved a bucket load on what I thought I would have to pay. Additionally Brett gave me a number of alternative fixes if we indeed hadn't detected the problem. Fortunately we (Brett) had isolated the problem. Can't speak highly enough of Brett and MCR. Cheers Kevin" },
    ],
  },

  technician: {
    label: "Meet the owner",
    name: "Brett",
    role: "Owner · Melbourne Caravan Repairs",
    image: m("workshop"),
    imageAlt: "The Melbourne Caravan Repairs workshop at 16 Sahra Grove, Carrum Downs",
    quote:
      "Our regular customers particularly value our ability to deliver on time and on budget, as well as make the impossible possible. Essentially, true cost-effective quality repairs and service.",
  },

  footer: {
    ctaImage: m("checkerplate"),
    ctaLabel: "Ready when you are",
    ctaTitle: "Book your caravan in today.",
    blurb: "Specialists in off-grid preparations, repairs and alterations — for most makes and models of caravans, poptops and campers.",
    newsletter: false,
  },

  pages: {
    services: {
      description: "Insurance and accident repairs, hail and storm damage, off-grid power and solar, servicing, resealing, refits, awnings and the Sky-Deck.",
      hero: {
        image: m("tree-damage-after"),
        label: "Services",
        title: "Not a lot we do not do.",
        text: "From large scale off-grid power systems and solar to caravan electrics, suspension and general servicing, damage from hail or collision, refits and custom modifications.",
        cta: { label: "See our services", href: "#service-list" },
      },
    },
    about: {
      description: "Established in 2003. Specialists in insurance claims, servicing and modifications — and the birthplace of the Sky-Deck Vehicle Veranda.",
      hero: {
        image: m("workshop"),
        label: "About us",
        title: "Experience counts.",
        text: "Our company was established in 2003 and has been responsible for providing outstanding service, repairs and products ever since.",
        cta: { label: "Book your caravan in", href: "/contact" },
      },
      stats: [
        { value: 4.9, decimals: 1, suffix: "", label: "Google rating" },
        { value: 92, decimals: 0, suffix: "", label: "Google reviews" },
        { value: 2003, decimals: 0, suffix: "", label: "Established" },
        { value: 70, decimals: 0, suffix: "%+", label: "Of our work is insurance repairs" },
      ],
      story: {
        label: "Our story",
        title: "Insurance claims, servicing & modifications.",
        text: "Our specialties include insurance claims, servicing and most modifications. We accept all makes and models, and we are warranty agents for Coromal Caravans and a stockist of Coromal parts including cladding, decals and general consumables.",
        bullets: ["Established in 2003", "Coromal warranty agents & parts stockist", "Now located at 16 Sahra Grove, Carrum Downs"],
        image: m("coromal"),
        imageAlt: "An older Coromal caravan after repair",
        badge: { big: "2003", small: "Established" },
      },
      people: {
        label: "Innovators",
        title: "Birthplace of the Sky-Deck.",
        text: "The Sky-Deck™ Vehicle Veranda is a patent-protected Australian invention, made by Melbourne Caravan Repairs — wholly Australian developed and made using the best components from the yachting, body making and RV industries.",
        bullets: ["Erects in less than 60 seconds", "Over 3.5 sq/m of elevated, hand-railed deck", "Fully patent protected"],
        image: m("skydeck"),
        imageAlt: "A caravan with the Sky-Deck veranda deployed",
      },
      values: {
        label: "How we work",
        title: "Better than new.",
        items: [
          { title: "Quality parts", text: "We deal only with the leading suppliers of the caravan and RV industry — Enerdrive, Narva, Dometic, Camec, Coast RV, Coast to Coast and Hume Caravan Accessories." },
          { title: "On time, on budget", text: "Our regular customers particularly value our ability to deliver on time and on budget, as well as make the impossible possible." },
          { title: "No job too big or small", text: "No job is too big or small and there isn't much we can't do. Even the golden oldies get the same first class treatment." },
        ],
      },
      teamHeading: { label: "The team", title: "The team", text: "" },
    },
    work: {
      description: "Recent caravan repairs, refits and custom builds from Melbourne Caravan Repairs.",
      hero: {
        image: m("hero"),
        label: "Our work",
        title: "Repairs, refits & builds.",
        text: "No job is too big or small and there isn't much we can't do. Here are some of the repairs, refits and builds that have come through the workshop.",
        cta: { label: "See the jobs", href: "#work-grid" },
      },
      stats: [
        { value: 4.9, decimals: 1, suffix: "", label: "Google rating" },
        { value: 92, decimals: 0, suffix: "", label: "Google reviews" },
        { value: 2003, decimals: 0, suffix: "", label: "Established" },
        { value: 70, decimals: 0, suffix: "%+", label: "Insurance repairs" },
      ],
      heading: {
        label: "Recent jobs",
        title: "From the workshop.",
        text: "Hail, branches, gum trees and wood rot — repaired, and made better than it was to start with.",
      },
    },
    contact: {
      description: "Book your caravan in at Melbourne Caravan Repairs, 16 Sahra Grove, Carrum Downs. Phone 03 9548 0154.",
      label: "Get in touch",
      title: "Book your caravan in.",
      text: "Tell us what's going on with your caravan, pop top or camper. We can also provide online quoting for most insurance repairs.",
      needs: ["Insurance repair", "Hail / storm damage", "Off-grid & solar", "Servicing", "Leak / reseal", "Refit / modification", "Awning", "Sky-Deck"],
      days: ["This week", "Next week", "Weekend", "I’m flexible"],
      talkText: "Our phone number and e-mail address remain unchanged, with the same knowledgeable staff here to help as always.",
      replyNote: "",
      formNote: "We can also provide online quoting for most insurance repairs",
      successText: "Thanks — your request has been sent. We'll be in touch to confirm a time.",
    },
  },

  work,
};

export default mcr;
