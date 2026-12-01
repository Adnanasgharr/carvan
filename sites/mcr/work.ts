import type { Job } from "../types";

const w = (job: string, n: number) => `/clients/mcr/work/${job}/${n}.jpg`;

/**
 * Jobs from the Melbourne Caravan Repairs Facebook page (photos fetched logged-out, 2015–2017 posts).
 * Captions are theirs, with spelling fixed (aswell, stonegaurd, then→than). Dates are the dates Facebook shows.
 * Photo order: cover, details, "before" photos last.
 */
const work: Job[] = [
  {
    slug: "branch-damage-front-wall",
    when: "Feb 2017",
    title: "Front wall rebuilt after branch damage",
    category: "Accident repairs",
    service: "insurance-accident",
    image: w("branch-damage", 1),
    gallery: [w("branch-damage", 2), w("branch-damage", 3), w("branch-damage", 4)],
    summary:
      "Customer ran over a branch that damaged the front wall, internal lining as well as the lower panels. Stripped, repaired, relined the wall, repaired wiring, resheeted and all stickered up. On top of that we also freshened it up with a new black checkerplate stoneguard as requested. Stunning!",
    issue: "Branch damage to the front wall, internal lining and lower panels",
    fix: "Stripped, repaired, relined the wall, repaired wiring, resheeted and re-stickered — plus a new black checkerplate stoneguard",
    featured: true,
  },
  {
    slug: "hail-damage-repair",
    when: "Jun 2015",
    title: "Hail damaged and repaired",
    category: "Hail & storm",
    service: "hail-storm",
    image: w("hail-damage", 1),
    gallery: [w("hail-damage", 2), w("hail-damage", 3)],
    summary: "Hail damaged and repaired. Better than new with an owner that was ecstatic. One of the rewards is seeing people this happy afterwards.",
    issue: "Hail damage",
    fix: "Repaired — better than new",
  },
  {
    slug: "urgent-repair-wood-rot",
    when: "Jun 2015",
    title: "Urgent repair, unexpected wood rot",
    category: "Repairs",
    service: "leaks-resealing",
    image: w("wood-rot", 1),
    gallery: [w("wood-rot", 2), w("wood-rot", 3), w("wood-rot", 4)],
    summary: "Urgent repair for a customer, burning the midnight oil. Some unexpected wood rot but that happens. All good and again, better than new!",
    issue: "Urgent repair — unexpected wood rot found in the wall",
    fix: "Rotten framing replaced and the van rebuilt — better than new",
    featured: true,
  },
  {
    slug: "interior-refit",
    when: "Jul 2015",
    title: "Full interior tidy-up",
    category: "Refits",
    service: "custom-refits",
    image: w("interior-refit", 1),
    gallery: [w("interior-refit", 2), w("interior-refit", 3), w("interior-refit", 4)],
    summary:
      "You would almost not recognise this caravan after we tidied it up for the owners. Check the shape of the overhead cupboards and window locations to truly see the work performed here.",
    issue: "Dated interior",
    fix: "Interior refitted — new cabinetry, overhead cupboards and dinette",
  },
  {
    slug: "fridge-hot-water-upgrade",
    when: "Aug 2016",
    title: "Compressor fridges & Truma hot water",
    category: "Upgrades",
    service: "custom-refits",
    image: w("fridge-hot-water", 1),
    gallery: [w("fridge-hot-water", 2), w("fridge-hot-water", 3), w("fridge-hot-water", 4)],
    summary:
      "Replaced an older 3-way fridge with a side-by-side compressor pair. The left is all fridge with the right all freezer. Also added a gas/electric Truma hot water system, pump and new plumbing. Much better.",
    issue: "Older 3-way fridge, no hot water system",
    fix: "Side-by-side compressor fridge/freezer pair, Truma gas/electric hot water, pump and new plumbing",
  },
  {
    slug: "custom-offroad-poptop",
    when: "Nov 2015",
    title: "Custom-built off-road poptop",
    category: "Custom builds",
    service: "custom-refits",
    image: w("offroad-poptop", 1),
    gallery: [w("offroad-poptop", 2), w("offroad-poptop", 3), w("offroad-poptop", 4)],
    summary:
      "Custom built off-road poptop for Caravans West. All diesel and solar powered. Doesn't get much better. Love that spare wheel rack. Full aluminium frame.",
    issue: "Custom build for Caravans West",
    fix: "Full aluminium frame, diesel and solar powered, spare wheel rack",
  },
];

export default work;
