// Facing and store figures are transcribed from the original dashboards in /public/image.
// Percentages used in copy are derived below, never typed by hand.

export const OUTLETS = 2355;
export const MONTHS = ["Sep", "Oct", "Nov"] as const;

// The milk brands with a figure for all three months.
export const facing = [
  { brand: "Ultra Milk", values: [12, 6, 6] },
  { brand: "Ultra Mimi", values: [16, 6, 6] },
  { brand: "Bear Brand", values: [20, 16, 16] },
  { brand: "Binggrae", values: [3, 4, 5] },
  { brand: "Cimory", values: [18, 18, 16] },
  { brand: "Collagena", values: [7, 10, 10] },
  { brand: "Dancow", values: [6, 7, 6] },
  { brand: "Diamond", values: [7, 7, 7] },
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
const facings = (brand: string) => facing.find((f) => f.brand === brand)!.values;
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
    headline: "Cimory drew level with Bear Brand on the shelf",
    summary: `A facing is one product front on a shelf. I tracked them across ${OUTLETS.toLocaleString("en-US")} outlets for three months to show which milk brands were being seen, and which were losing room.`,
    tools: ["Power BI", "SQL", "Python", "Looker Data Studio"],
    scope: `${OUTLETS.toLocaleString("en-US")} outlets, September to November`,
    question: "Which milk brands are winning the shelf, and who is losing it?",
    findingsTitle: "What the data shows",
    findings: [
      {
        title: "The lead disappeared",
        body: `Bear Brand went from ${facings("Bear Brand")[0]} facings to ${facings("Bear Brand")[2]}. Cimory slipped only from ${facings("Cimory")[0]} to ${facings("Cimory")[2]}, so the two ended November level.`,
      },
      {
        title: "Two smaller brands gained room",
        body: `Collagena rose from ${facings("Collagena")[0]} facings to ${facings("Collagena")[2]}, and Binggrae from ${facings("Binggrae")[0]} to ${facings("Binggrae")[2]}. They are the only two of these eight to finish higher than they started.`,
      },
      {
        title: "Most of the change came in October",
        body: "The biggest drops all happened between September and October. From October to November, no brand moved by more than two facings.",
      },
    ],
    originalTitle: "The original dashboard",
    dashboard:
      "The Power BI report pairs a snapshot of facing share with its movement by month. Nine filters, from channel and area down to a single outlet, let a team trace a change to the shelf where it happened.",
    note: "The chart covers the eight milk brands in the dashboard capture that have figures for all three months.",
    image: { src: "/image/facing-share.webp", width: 1549, height: 819, alt: "Power BI dashboard with facing share by brand, monthly facing movement, and filters for month, channel, account and area" },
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

export const SITE_URL = "https://davidabadi.vercel.app";
export const email = "davidabadi13@gmail.com";
export const links = {
  linkedin: "https://www.linkedin.com/in/david-abadi-270803245/",
  github: "https://github.com/davidabd13",
};

/**
 * Power BI reports shown as a guided tour on the home page.
 * Logos, store names and account names are covered in the image files themselves.
 * `area` is [left, top, width, height] in percent of the image.
 */
export type Report = {
  name: string;
  image: Project["image"];
  steps: { title: string; body: string; area: [number, number, number, number] }[];
};

export const reports: Report[] = [
  {
    name: "Out of stock",
    image: { src: "/image/report-oos.webp", width: 1587, height: 813, alt: "Power BI out-of-stock report by channel, product, store and reason" },
    steps: [
      { title: "The whole report", body: "One week of store visits on one page: which products are missing, where, and why.", area: [0, 0, 100, 100] },
      { title: "Start with the size", body: "4,800 stores took part. The cards show how many products and stores had a gap that week.", area: [39.8, 11.1, 59.9, 11.6] },
      { title: "Find where it happens", body: "The same rate split by channel, account and distributor, highest first.", area: [31.6, 22.4, 67.9, 24.6] },
      { title: "Find which products", body: "Products ranked by the share of listed stores where they were missing.", area: [11.7, 47.1, 43.0, 25.8] },
      { title: "Ask why", body: "Each gap has a logged reason. The largest totals here are deliveries that had not arrived yet.", area: [75.7, 73.3, 23.8, 26.0] },
    ],
  },
  {
    name: "Price monitoring",
    image: { src: "/image/report-price.webp", width: 1389, height: 810, alt: "Power BI price monitoring report with lowest and highest shelf prices and monthly price movement" },
    steps: [
      { title: "The whole report", body: "Shelf prices from 1,590 outlets, with own and competing products side by side.", area: [0, 0, 100, 100] },
      { title: "Compare low and high", body: "The lowest and highest shelf price of each product. One low-fat milk ranges from Rp21,750 to Rp37,700.", area: [13.0, 18.6, 86.3, 29.3] },
      { title: "Trace it to a store", body: "The table names the store behind each lowest and highest price. Names are covered here.", area: [13.0, 48.0, 86.3, 23.6] },
      { title: "Follow the trend", body: "Prices for September, October and November show whether a product is creeping up.", area: [13.0, 72.1, 86.3, 26.5] },
      { title: "Narrow it down", body: "Ten filters, from own or competitor products down to one brand in one outlet.", area: [0.4, 9.5, 12.2, 84.0] },
    ],
  },
  {
    name: "Facing share",
    image: projects.find((p) => p.slug === "facing-share")!.image,
    steps: [
      { title: "The whole report", body: "Who owns the shelf today, and who is gaining or losing it, across 2,355 outlets.", area: [0, 0, 100, 100] },
      { title: "See who owns the shelf", body: "Each brand's share of facings, split into sterilised, regular and low-fat milk.", area: [12.0, 23.1, 42.5, 41.9] },
      { title: "See who is moving", body: "Three months side by side. Bear Brand and Cimory end November level at 16 facings.", area: [55.5, 23.1, 43.3, 41.9] },
      { title: "Check the numbers", body: "The tables carry the exact figures, ready for a meeting or a follow-up.", area: [12.0, 66.1, 87.0, 32.8] },
      { title: "Narrow it down", body: "Nine filters, and every chart on the page follows.", area: [0.5, 12.8, 11.4, 80.3] },
    ],
  },
  {
    name: "Near expiry",
    image: { src: "/image/report-expiry.webp", width: 1532, height: 811, alt: "Power BI near-expiry report by remaining shelf life, account, store and product" },
    steps: [
      { title: "The whole report", body: "Products close to their expiry date, found early enough to do something about it.", area: [0, 0, 100, 100] },
      { title: "See how much is urgent", body: "23.4% of the records have less than three months left.", area: [12.6, 23.3, 46.9, 40.0] },
      { title: "See who holds it", body: "Accounts ranked by the number of records, with the urgent part in orange.", area: [59.9, 23.3, 39.6, 40.1] },
      { title: "Act on it first", body: "Stock sorted by days left, with quantity and date, so the team knows where to go first.", area: [12.6, 63.5, 46.9, 35.6] },
    ],
  },
  {
    name: "Effective call",
    image: { src: "/image/report-calls.webp", width: 1175, height: 660, alt: "Power BI effective call report comparing target and actual store visits by region" },
    steps: [
      { title: "The whole report", body: "Did the field team make the store visits they planned? One month, by region.", area: [0, 0, 100, 100] },
      { title: "Compare plan and actual", body: "Merchandisers made 10,434 of 10,542 planned calls, or 99.0%.", area: [10.4, 17.4, 44.0, 40.3] },
      { title: "Explain the gap", body: "All 108 missed calls have a reason: 69 for leave and 39 for sickness.", area: [55.2, 17.4, 43.9, 40.2] },
      { title: "Repeat for promoters", body: "The same view for promoters: 1,009 of 1,021 planned calls, or 98.8%.", area: [10.4, 59.1, 88.8, 40.2] },
    ],
  },
];

/** Earliest role first. */
export type Role = { title: string; company: string; period: string; /** People on the team. */ team: number; summary: string; channels: string[] };

export const roles: Role[] = [
  {
    title: "Event Lead, Jakarta Fair",
    company: "Joenoes Ikamulya",
    team: 38,
    period: "Jun to Jul 2023",
    summary: "Scheduled promoters, MCs and helpers, checked daily sales against card payments, and restocked at every shift change.",
    channels: ["Events"],
  },
  {
    title: "Area Coordinator",
    company: "Sinde Budi Sentosa",
    team: 42,
    period: "Jul 2023 to Apr 2024",
    summary: "National field marketing. Mapped areas to place the sales team, worked with distributors on stock, and managed the promo budget.",
    channels: ["General trade"],
  },
  {
    title: "Area Coordinator",
    company: "Sinar Sosro Gunung Slamat",
    team: 159,
    period: "Apr to Dec 2024",
    summary: "National field marketing. Set up the reports for stock gaps, prices and shelf share, visited stores to check them, and budgeted field staff with the client.",
    channels: ["Modern trade", "Events"],
  },
  {
    title: "Data Analyst in Charge",
    company: "Ultrajaya Milk Industry",
    team: 124,
    period: "Jan 2025 to Apr 2026",
    summary: "Collected and cleaned field data, built the KPI dashboards, and turned trends into recommendations for management.",
    channels: ["Data"],
  },
  {
    title: "Project Manager",
    company: "iNova Pharmaceuticals",
    team: 67,
    period: "Apr to Aug 2026",
    summary: "Ran the project across three sales channels with five sales supervisors, 58 promoters and merchandisers, two data admins, and two admins for finance and field support.",
    channels: ["General trade", "Modern trade", "Pharmacy"],
  },
  {
    title: "Business Manager",
    company: "Blesscom",
    team: 157,
    period: "Aug 2026 to now",
    summary: "Agency lead for the Ultrajaya project: 152 promoters and merchandisers, three team leaders, a data analyst and an admin.",
    channels: ["Modern trade"],
  },
];

export const background = [
  { label: "Events", text: "About seven years as an event team leader" },
  { label: "Education", text: "Studying for a bachelor's in Data Science at Universitas Cakrawala since 2024. GPA so far: 3.73 of 4.00" },
  { label: "Languages", text: "Indonesian (fluent), English (intermediate)" },
];
