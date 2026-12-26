// Facing and store figures are transcribed from the original dashboards in /public/image.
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

export const sum = (values: number[]) => values.reduce((a, b) => a + b, 0);
export const pct = (part: number, whole: number) =>
  `${Math.round((part / whole) * 100)}%`;
export const millions = (n: number) => `Rp${(n / 1e6).toFixed(1)}M`;

const bintaro = stores[1];
const ritterTotal = sum(stores.map((s) => s.ritter));
const loackerTotal = sum(stores.map((s) => s.loacker));
const cimory = facing[3].values;
const otherRitter = ritterTotal - bintaro.ritter;
const otherSales = ritterTotal + loackerTotal - bintaro.ritter - bintaro.loacker;

/** Reorder rules from the stock app: days of stock [push below, manage above]. */
export const reorderRules = [
  { label: "Direct to store", range: [14, 20] },
  { label: "Via warehouse", range: [20, 30] },
] as const;
export const SALES_DAYS = 12;

/** Scoring rules from the KPI app. Weights add up to 100. */
export const kpi = {
  late: { weight: 15, free: 3, penalty: 3 },
  absence: { weight: 10, penalty: 2.5 },
  promo: { weight: 20, tolerance: 2 },
  photos: { weight: 20, fullFrom: 95 },
  other: { weight: 35 },
  bands: [
    { min: 90, name: "Excellent" },
    { min: 80, name: "Good" },
    { min: 70, name: "Fair" },
    { min: 0, name: "Needs coaching" },
  ],
};

export type Slug = "stock-app" | "kpi-app" | "facing-share" | "sell-out";

export type Project = {
  slug: Slug;
  name: string;
  headline: string;
  summary: string;
  tools: string[];
  scope: string;
  question: string;
  findingsTitle: string;
  findings: { title: string; body: string }[];
  originalTitle: string;
  dashboard: string;
  note: string;
  image: { src: string; width: number; height: number; alt: string };
};

export const projects: Project[] = [
  {
    slug: "stock-app",
    name: "Stock and reorder app",
    headline: "Know what to reorder before the shelf is empty",
    summary: "A web app that turns daily stock counts into a clear call for every product in every store: push an order, carry on, or hold back.",
    tools: ["Python", "Streamlit", "Supabase", "Pandas", "Plotly"],
    scope: "Daily stock counts and deliveries, by store and product",
    question: "How many days will this stock last, and what should we do about it?",
    findingsTitle: "How it works",
    findings: [
      {
        title: "It finds sales nobody reported",
        body: "Stores share stock counts, not sales. The app takes the last count, adds deliveries and subtracts today's count. What is missing was sold.",
      },
      {
        title: "Lost boxes don't count as sales",
        body: "When stock rises with no delivery, a misplaced box has probably turned up. The app reverses the false sale it caused, up to seven days back.",
      },
      {
        title: "Each supply route has its own limits",
        body: "Stores supplied through a warehouse are fine with 20 to 30 days of stock. Stores that receive orders directly should hold 14 to 20.",
      },
    ],
    originalTitle: "The app itself",
    dashboard:
      "The team uploads counts and deliveries, filters by account or store, and exports the result to Excel or a ready-made PowerPoint deck. Login roles keep uploads in the hands of admins.",
    note: "The calculator uses the same formula and limits as the app.",
    image: { src: "/image/stock-app.webp", width: 2360, height: 2160, alt: "Stock app dashboard with stock totals, sales by account, reorder status and a daily trend, filled with sample data" },
  },
  {
    slug: "kpi-app",
    name: "Field team KPI app",
    headline: "One monthly score that field teams can check",
    summary: "Merchandisers and promoters are judged on attendance, promos, displays and more. This app turns those monthly files into one score, and shows exactly where each point went.",
    tools: ["Python", "Streamlit", "Supabase", "Pandas"],
    scope: "Monthly attendance, visit, promo and display reports",
    question: "How do you score a field team fairly, and explain every point?",
    findingsTitle: "How it works",
    findings: [
      {
        title: "A missing file is not a zero",
        body: "If a report was never uploaded, that part is left out and its weight is shared among the rest. Nobody loses points for someone else's paperwork.",
      },
      {
        title: "Team leaders can challenge a score",
        body: "They pick the finding, give a reason and submit it. Once an admin approves, the score is recalculated with the correction on record.",
      },
      {
        title: "Small slips are tolerated",
        body: "The first three late arrivals cost nothing. Missing more than two promos wipes out the whole promo score and flags a warning letter.",
      },
    ],
    originalTitle: "The app itself",
    dashboard:
      "Leaders see only their own team, while admins see everyone. The month ends with an Excel report and a PowerPoint review filled in from a template.",
    note: "The calculator uses the app's own weights and penalties. It assumes 40 promo tasks, and full marks for price checks and expiry checks.",
    image: { src: "/image/kpi-app.webp", width: 2360, height: 1800, alt: "KPI app dashboard with average score, category distribution and a ranking table, filled with sample data" },
  },
  {
    slug: "facing-share",
    name: "Milk facing share",
    headline: "Only Bear Brand gained shelf space",
    summary: `A facing is one product front on a shelf. I tracked them across ${OUTLETS} outlets for three months to show which milk brands were being seen, and which were being squeezed out.`,
    tools: ["Power BI", "SQL", "Python", "Looker Data Studio"],
    scope: `${OUTLETS} outlets, September to November 2025`,
    question: "Which milk brands are winning the shelf, and who is losing it?",
    findingsTitle: "What the data shows",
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
    originalTitle: "The original dashboard",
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
    findingsTitle: "What the data shows",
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
    originalTitle: "The original dashboard",
    dashboard:
      "The Excel dashboard puts sales value, pieces sold and best sellers on one screen. Slicers for week, account, date and store let the team compare any two stores without opening another file.",
    note: "The chart covers the ten Farmers stores visible in the dashboard capture. The event ran in other accounts too.",
    image: { src: "/image/sell-out.jpeg", width: 1471, height: 549, alt: "Excel dashboard comparing Loacker and Ritter Sport sales by store, with best sellers and slicers" },
  },
];

export const email = "davidabadi13@gmail.com";
export const links = {
  linkedin: "https://www.linkedin.com/in/david-abadi-270803245/",
  github: "https://github.com/davidabd13",
};

/**
 * Power BI reports shown as a guided tour on the home page. Add another entry
 * (for example OOS or price monitoring) and tabs appear automatically.
 * `area` is [left, top, width, height] in percent of the image.
 */
export type Report = {
  name: string;
  image: Project["image"];
  steps: { title: string; body: string; area: [number, number, number, number] }[];
};

export const reports: Report[] = [
  {
    name: "Facing share",
    image: projects.find((p) => p.slug === "facing-share")!.image,
    steps: [
      { title: "The whole report", body: "One page answers two questions: who owns the shelf today, and who is gaining or losing it.", area: [0, 0, 100, 100] },
      { title: "Narrow it down", body: "Eight filters go from month and channel down to a single outlet or display type. Every chart follows.", area: [0, 11, 12.2, 82] },
      { title: "See who owns the shelf", body: "Each brand's share of facings, with low fat and regular milk kept apart.", area: [12.2, 11, 43, 48.5] },
      { title: "See who is moving", body: "Three months side by side. Cimory's drop from 17 to 12 stands out straight away.", area: [56, 11, 43.8, 48.5] },
      { title: "Check the numbers", body: "The tables below carry the exact figures, ready for a meeting or a follow-up.", area: [12.2, 60.5, 87.5, 38] },
    ],
  },
];
