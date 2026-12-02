import type { Job } from "../types";

const w = (job: string, n: number) => `/clients/pmcs/work/${job}/${n}.jpg`;

/**
 * Jobs from facebook.com/perthmobilecaravanservice (photos fetched logged-out; captions from Adnan's Chrome-extension
 * report, 2026-12-02). Captions are theirs, lightly tidied (hashtags removed). Dates = Facebook post dates.
 * Photo order: cover, details, "before" last.
 */
const gallery = (job: string) => [w(job, 2), w(job, 3), w(job, 4)];

const work: Job[] = [
  {
    slug: "jayco-sterling-ceiling-collapse",
    car: "Jayco Sterling",
    when: "Jul 2023",
    title: "Ceiling collapse, roof frame rebuilt",
    category: "Repairs",
    service: "repairs",
    image: w("sterling-ceiling", 1),
    gallery: gallery("sterling-ceiling"),
    summary:
      "The last few weeks' job. Jayco Sterling ceiling collapse. Replace ceiling sheets, rebuild roof frame and fit reinforced frame for strength over slide-outs.",
    issue: "Ceiling collapse",
    fix: "Ceiling sheets replaced, roof frame rebuilt, reinforced frame fitted over the slide-outs",
    featured: true,
  },
  {
    slug: "webasto-diesel-hot-water-overhaul",
    when: "Jul 2023",
    title: "Webasto diesel hot water overhaul",
    category: "Diesel heating",
    service: "diesel-heaters",
    image: w("webasto-overhaul", 1),
    gallery: gallery("webasto-overhaul"),
    summary: "Webasto Thermo Top diesel hot water system overhaul and rebuild.",
    issue: "Webasto Thermo Top diesel HWS needing an overhaul",
    fix: "Stripped, overhauled and rebuilt",
  },
  {
    slug: "jayco-camper-lifter-damage",
    car: "Jayco camper",
    when: "Nov 2021",
    title: "Camper lifter system repaired",
    category: "Repairs",
    service: "repairs",
    image: w("camper-lifter", 1),
    gallery: gallery("camper-lifter"),
    summary: "Latest fun job. Jayco camper latch left on, with extensive lifter system damage.",
    issue: "Latch left on while winding — extensive lifter system damage",
    fix: "Lifter system repaired",
  },
  {
    slug: "camper-ceiling-mould-replacement",
    car: "Camper trailer",
    when: "Dec 2020",
    title: "Entire ceiling replaced",
    category: "Repairs",
    service: "repairs",
    image: w("mould-ceiling", 1),
    gallery: gallery("mould-ceiling"),
    summary: "Replacing the entire ceiling due to mould and water ingress.",
    issue: "Mould and water ingress through the ceiling",
    fix: "Entire ceiling replaced",
  },
  {
    slug: "wood-rot-checker-plate-stone-guard",
    when: "Dec 2020",
    title: "Wood rot repaired, stone guard fitted",
    category: "Repairs",
    service: "repairs",
    image: w("wood-rot-stoneguard", 1),
    gallery: gallery("wood-rot-stoneguard"),
    summary: "Repairing wood rot damage to the front corners of a poorly sealed caravan. Fitted checker plate stone guard.",
    issue: "Wood rot in the front corners of a poorly sealed caravan",
    fix: "Rot repaired and a checker plate stone guard fitted",
    featured: true,
  },
  {
    slug: "insurance-tyre-blowout-wheel-arch",
    when: "Aug 2020",
    title: "Tyre blowout insurance repair",
    category: "Insurance",
    service: "insurance",
    image: w("tyre-blowout-insurance", 1),
    gallery: gallery("tyre-blowout-insurance"),
    summary: "Insurance repair for a tyre blowout. Damage to the wheel arch and inside furniture. Replacement of the wheel arch. Waikiki, WA.",
    issue: "Tyre blowout damaged the wheel arch and inside furniture",
    fix: "Wheel arch replaced and furniture repaired — insurance claim",
  },
];

export default work;
