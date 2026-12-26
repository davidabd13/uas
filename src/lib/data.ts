// Every figure here is transcribed from the original dashboards in /public/image.
// Percentages used in copy are derived below, never typed by hand.

export const OUTLETS = 605;
export const MONTHS = ["Sep", "Oct", "Nov"] as const;

export const facing = [
  { brand: "Ultra Milk", values: [13, 12, 12] },
  { brand: "Bear Brand", values: [18, 19, 19] },
  { brand: "Binggrae", values: [4, 1, 1] },
  { brand: "Cimory", values: [17, 12, 13] },
  { brand: "Collagena", values: [7, 6, 7] },
  { brand: "Dancow", values: [6, 4, 5] },
  { brand: "Diamond", values: [7, 6, 6] },
  { brand: "Frisian Flag", values: [7, 6, 6] },
  { brand: "Grandairy", values: [4, 2, 2] },
];

export const stores = [
  { store: "Balikpapan", loacker: 16255700, ritter: 3045000 },
  { store: "Bintaro Exchange", loacker: 15786200, ritter: 12150500 },
  { store: "Grand Metropolitan", loacker: 4282750, ritter: 2518000 },
  { store: "Grand Wisata Tambun", loacker: 7342500, ritter: 778500 },
  { store: "Makassar Pettar", loacker: 6485085, ritter: 1613050 },
  { store: "Mall Kelapa Gading", loacker: 14302400, ritter: 2692800 },
  { store: "Margo City", loacker: 7054200, ritter: 2947340 },
  { store: "Botani Square Bogor", loacker: 8804000, ritter: 1134185 },
  { store: "Citra Garden VI", loacker: 3202700, ritter: 349400 },
  { store: "Samarinda", loacker: 13527200, ritter: 1862000 },
];

export const customers = [
  { id: "14646", sales: 279489.02 },
  { id: "18102", sales: 256438.49 },
  { id: "17450", sales: 187482.17 },
  { id: "14911", sales: 132572.62 },
  { id: "12415", sales: 123725.45 },
  { id: "14156", sales: 113384.14 },
  { id: "17511", sales: 88125.38 },
  { id: "16684", sales: 65892.08 },
  { id: "13694", sales: 62653.1 },
];

export const sum = (values: number[]) => values.reduce((a, b) => a + b, 0);
export const pct = (part: number, whole: number) =>
  `${Math.round((part / whole) * 100)}%`;
export const millions = (n: number) => `Rp${(n / 1e6).toFixed(1)}M`;

const bintaro = stores[1];
const ritterTotal = sum(stores.map((s) => s.ritter));
const loackerTotal = sum(stores.map((s) => s.loacker));
const customerTotal = sum(customers.map((c) => c.sales));
const cimory = facing[3].values;
const otherRitter = ritterTotal - bintaro.ritter;
const otherSales = ritterTotal + loackerTotal - bintaro.ritter - bintaro.loacker;

export type Slug = "facing-share" | "sell-out" | "customer-ranking";

export type Project = {
  slug: Slug;
  name: string;
  headline: string;
  summary: string;
  tools: string[];
  scope: string;
  question: string;
  findings: { title: string; body: string }[];
  dashboard: string;
  note: string;
  image: { src: string; width: number; height: number; alt: string };
};

export const projects: Project[] = [
  {
    slug: "facing-share",
    name: "Milk facing share",
    headline: "Only Bear Brand gained shelf space",
    summary: `A facing is one product front on a shelf. I tracked them across ${OUTLETS} outlets for three months to show which milk brands were being seen, and which were being squeezed out.`,
    tools: ["Power BI", "SQL", "Python", "Looker Data Studio"],
    scope: `${OUTLETS} outlets, September to November 2025`,
    question: "Which milk brands are winning the shelf, and who is losing it?",
    findings: [
      {
        title: "Bear Brand leads and still grew",
        body: `It went from ${facing[1].values[0]} facings to ${facing[1].values[2]}. It is the only one of these nine brands to finish November higher than it started.`,
      },
      {
        title: `Cimory lost ${pct(cimory[0] - cimory[2], cimory[0])} of its facings`,
        body: `It started one facing behind the leader, dropped from ${cimory[0]} to ${cimory[1]} in October, and recovered only one by November.`,
      },
      {
        title: "Small brands had the least room to lose",
        body: "Binggrae fell from 4 facings to 1 and Grandairy from 4 to 2. At that size, one lost slot is a visible gap on the shelf.",
      },
    ],
    dashboard:
      "The Power BI report pairs a snapshot of facing share with its movement by month. Eight slicers, from channel and area down to a single outlet, let a team trace a change to the shelf where it happened.",
    note: "The chart covers the nine brands visible in the dashboard capture. The full report lists more.",
    image: { src: "/image/facing-share.png", width: 1584, height: 738, alt: "Power BI dashboard with facing share by brand, monthly facing movement, and filters for month, channel, account and area" },
  },
  {
    slug: "sell-out",
    name: "Chocolate promo sell-out",
    headline: `One store sold ${pct(bintaro.ritter, ritterTotal)} of the Ritter Sport`,
    summary: "Loacker and Ritter Sport shared a weekend promo in supermarkets across Indonesia. I built the report that shows what each store sold, by brand, by day and by product.",
    tools: ["Excel", "SQL"],
    scope: "10 Farmers stores, weekend promo in March",
    question: "Where did the promo work, and did it work for both brands?",
    findings: [
      {
        title: "Bintaro Exchange is the exception",
        body: `Ritter Sport made up ${pct(bintaro.ritter, bintaro.ritter + bintaro.loacker)} of the promo sales there. Across the other nine stores it made up ${pct(otherRitter, otherSales)}.`,
      },
      {
        title: "Loacker carried the event",
        body: `It brought in ${pct(loackerTotal, loackerTotal + ritterTotal)} of sales across these ten stores and outsold Ritter Sport in every one of them.`,
      },
      {
        title: "Volume sat in a few products",
        body: "In the best-seller view, the top two Loacker products sold 192 and 89 pieces. No other Loacker product passed 31.",
      },
    ],
    dashboard:
      "The Excel dashboard puts sales value, pieces sold and best sellers on one screen. Slicers for week, account, date and store let the team compare any two stores without opening another file.",
    note: "The chart covers the ten Farmers stores visible in the dashboard capture. The event ran in other accounts too.",
    image: { src: "/image/sell-out.jpeg", width: 1471, height: 549, alt: "Excel dashboard comparing Loacker and Ritter Sport sales by store, with best sellers and slicers" },
  },
  {
    slug: "customer-ranking",
    name: "Customer ranking",
    headline: `Two customers bring in ${pct(customers[0].sales + customers[1].sales, customerTotal)} of the top nine's sales`,
    summary: "An online retailer's year of orders, ranked by who buys and how much. It shows how quickly revenue concentrates, and how exposed a business is when one buyer leaves.",
    tools: ["Power BI", "Python", "Pandas"],
    scope: "Online retail orders, December 2010 to December 2011",
    question: "How much of the business depends on a handful of customers?",
    findings: [
      {
        title: "The drop-off is steep",
        body: `Customer 14646 spent $279K. Customer 13694, eight places lower, spent $63K, or ${pct(customers[8].sales, customers[0].sales)} as much.`,
      },
      {
        title: "The top two sit close together",
        body: "Only $23K separates 14646 from 18102. After them, third place is a further $69K down.",
      },
      {
        title: "Outside the UK, the Netherlands leads",
        body: "It brought in $285K, ahead of Ireland at $250K and Germany at $222K. The UK is the largest market by a wide margin.",
      },
    ],
    dashboard:
      "This page of the Power BI report ranks countries, products and customers. A slider sets how many to show, a switch flips between top and bottom, and hovering a bar opens a profile of that market.",
    note: "The chart covers the nine customers visible in the dashboard capture.",
    image: { src: "/image/customer-ranking.png", width: 1432, height: 823, alt: "Power BI ranking page with top customers, country ranking and a hover profile for the United Kingdom" },
  },
];

export const email = "davidabadi13@gmail.com";
export const links = {
  linkedin: "https://www.linkedin.com/in/david-abadi-270803245/",
  github: "https://github.com/davidabd13",
};
