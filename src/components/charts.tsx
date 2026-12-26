"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "motion/react";
import { facing, kpi, millions, MONTHS, pct, reorderRules, SALES_DAYS, stores, sum, type Slug } from "@/lib/data";

const spring = { type: "spring", stiffness: 170, damping: 26 } as const;

function Toggle({ label, options, value, onChange }: {
  label: string; options: readonly string[]; value: number; onChange: (i: number) => void;
}) {
  return (
    <div className="toggle" role="group" aria-label={label}>
      {options.map((o, i) => (
        <button key={o} type="button" aria-pressed={value === i} onClick={() => onChange(i)}>{o}</button>
      ))}
    </div>
  );
}

function DataTable({ head, rows }: { head: string[]; rows: (string | number)[][] }) {
  return (
    <details className="data-table">
      <summary>View as table</summary>
      <div>
        <table>
          <thead><tr>{head.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r[0]}>{r.map((c, i) => (i ? <td key={i}>{c}</td> : <th key={i} scope="row">{c}</th>))}</tr>
            ))}
          </tbody>
        </table>
      </div>
    </details>
  );
}

function useGrow() {
  const ref = useRef<HTMLDivElement>(null);
  return { ref, shown: useInView(ref, { once: true, amount: 0.3 }) };
}

function FacingChart() {
  const { ref, shown } = useGrow();
  const [month, setMonth] = useState(2);
  const [active, setActive] = useState<string | null>(null);
  const rows = [...facing].sort((a, b) => b.values[month] - a.values[month]);
  const picked = facing.find((f) => f.brand === active);
  return (
    <div className="chart" ref={ref}>
      <div className="chart-head">
        <h3>Facings by brand, 2025</h3>
        <Toggle label="Month" options={MONTHS} value={month} onChange={setMonth} />
      </div>
      <ul className="bars" onPointerLeave={() => setActive(null)}>
        {rows.map((r) => (
          <motion.li key={r.brand} layout="position" transition={spring} onPointerEnter={() => setActive(r.brand)} data-dim={!!active && active !== r.brand}>
            <span className="bar-label">{r.brand}</span>
            <span className="track">
              <motion.span className="bar light" initial={{ width: 0 }} animate={{ width: shown ? `${(r.values[month] / 19) * 100}%` : 0 }} transition={spring} />
            </span>
            <span className="bar-value">{r.values[month]}</span>
          </motion.li>
        ))}
      </ul>
      <p className="readout">
        {picked
          ? `${picked.brand}: ${picked.values.map((v, i) => `${MONTHS[i]} ${v}`).join(", ")}`
          : "Switch months to see brands trade places."}
      </p>
      <DataTable head={["Brand", ...MONTHS]} rows={facing.map((f) => [f.brand, ...f.values])} />
    </div>
  );
}

function SalesChart() {
  const { ref, shown } = useGrow();
  const [mode, setMode] = useState(0);
  const [active, setActive] = useState<string | null>(null);
  const share = mode === 1;
  const all = stores.map((s) => ({ ...s, total: s.loacker + s.ritter }));
  const max = Math.max(...all.map((s) => s.total));
  const rows = [...all].sort((a, b) => (share ? b.ritter / b.total - a.ritter / a.total : b.total - a.total));
  const picked = all.find((s) => s.store === active);
  return (
    <div className="chart" ref={ref}>
      <div className="chart-head">
        <h3>Promo sales by store</h3>
        <Toggle label="Measure" options={["Rupiah", "Share"]} value={mode} onChange={setMode} />
      </div>
      <p className="legend"><span><i className="red" />Loacker</span><span><i className="blue" />Ritter Sport</span></p>
      <ul className="bars long" onPointerLeave={() => setActive(null)}>
        {rows.map((r) => {
          const base = share ? r.total : max;
          return (
            <motion.li key={r.store} layout="position" transition={spring} onPointerEnter={() => setActive(r.store)} data-dim={!!active && active !== r.store}>
              <span className="bar-label">{r.store}</span>
              <span className="track">
                <motion.span className="bar red inner" initial={{ width: 0 }} animate={{ width: shown ? `${(r.loacker / base) * 100}%` : 0 }} transition={spring} />
                <motion.span className="bar blue" initial={{ width: 0 }} animate={{ width: shown ? `${(r.ritter / base) * 100}%` : 0 }} transition={spring} />
              </span>
              <span className="bar-value">{share ? pct(r.ritter, r.total) : (r.total / 1e6).toFixed(1)}</span>
            </motion.li>
          );
        })}
      </ul>
      <p className="readout">
        {picked
          ? `${picked.store}: Loacker ${millions(picked.loacker)}, Ritter Sport ${millions(picked.ritter)}`
          : share ? "Figures show Ritter Sport's share of each store." : "Figures show total sales in millions of rupiah."}
      </p>
      <DataTable head={["Store", "Loacker (Rp)", "Ritter Sport (Rp)"]} rows={stores.map((s) => [s.store, s.loacker.toLocaleString("en-US"), s.ritter.toLocaleString("en-US")])} />
    </div>
  );
}

function Slider({ label, value, display, ...range }: {
  label: string; value: number; display: string; min: number; max: number; step?: number; onChange: (v: number) => void;
}) {
  const { onChange, ...rest } = range;
  return (
    <label className="slider">
      <span>{label}</span>
      <span className="slider-value" aria-hidden>{display}</span>
      <input
        type="range" aria-label={label} aria-valuetext={display} value={value} {...rest}
        style={{ "--fill": `${((value - rest.min) / (rest.max - rest.min)) * 100}%` } as React.CSSProperties}
        onChange={(e) => onChange(+e.target.value)}
      />
    </label>
  );
}

const SCALE_DAYS = 45;

function StockCalculator() {
  const [route, setRoute] = useState(0);
  const [stock, setStock] = useState(120);
  const [sold, setSold] = useState(90);
  const [low, high] = reorderRules[route].range;
  const perDay = sold / SALES_DAYS;
  // Same edge cases as the app: no stock means 0 days, no sales means it never runs out.
  const days = stock === 0 ? 0 : perDay === 0 ? Infinity : Math.round((stock / perDay) * 10) / 10;
  const status = days < low ? 0 : days <= high ? 1 : 2;
  const result = [
    { name: "Push an order", tone: "good", text: "Stock is running low for this route." },
    { name: "Carry on", tone: "warn", text: "Stock and sales are in balance." },
    { name: "Hold orders", tone: "bad", text: "There is more stock than the store can sell soon." },
  ][status];
  return (
    <div className="chart">
      <div className="chart-head">
        <h3>Reorder calculator</h3>
        <Toggle label="Supply route" options={reorderRules.map((r) => r.label)} value={route} onChange={setRoute} />
      </div>
      <div className="result" aria-live="polite">
        <strong>{days === Infinity ? "No sales" : `${days} days`}</strong>
        <span className="status" data-tone={result.tone}>{result.name}</span>
      </div>
      <div className="gauge" aria-hidden>
        <motion.i className="good" animate={{ width: `${(low / SCALE_DAYS) * 100}%` }} transition={spring} />
        <motion.i className="warn" animate={{ width: `${((high - low) / SCALE_DAYS) * 100}%` }} transition={spring} />
        <i className="bad" />
        <motion.b initial={false} animate={{ left: `${Math.min(days / SCALE_DAYS, 1) * 100}%` }} transition={spring} />
      </div>
      <p className="readout">{result.text} Safe range: {low} to {high} days.</p>
      <Slider label="Stock on hand" display={`${stock} pcs`} value={stock} min={0} max={400} step={5} onChange={setStock} />
      <Slider label={`Sold in the last ${SALES_DAYS} days`} display={`${sold} pcs`} value={sold} min={0} max={240} step={6} onChange={setSold} />
    </div>
  );
}

const PROMO_TASKS = 40;

function KpiCalculator() {
  const [late, setLate] = useState(4);
  const [absent, setAbsent] = useState(1);
  const [missed, setMissed] = useState(1);
  const [photos, setPhotos] = useState(90);
  const parts = [
    { name: "Punctuality", weight: kpi.late.weight, score: Math.max(0, kpi.late.weight - kpi.late.penalty * Math.max(0, late - kpi.late.free)) },
    { name: "Attendance", weight: kpi.absence.weight, score: Math.max(0, kpi.absence.weight - kpi.absence.penalty * absent) },
    { name: "Promos", weight: kpi.promo.weight, score: missed > kpi.promo.tolerance ? 0 : kpi.promo.weight },
    { name: "Display photos", weight: kpi.photos.weight, score: photos >= kpi.photos.fullFrom ? kpi.photos.weight : (kpi.photos.weight * photos) / 100 },
    { name: "Price and expiry checks", weight: kpi.other.weight, score: kpi.other.weight },
  ];
  const total = sum(parts.map((p) => p.score));
  const band = kpi.bands.findIndex((b) => total >= b.min);
  return (
    <div className="chart">
      <div className="chart-head"><h3>Score calculator</h3></div>
      <div className="result" aria-live="polite">
        <strong>{total.toFixed(1)}</strong>
        <span className="status" data-tone={["good", "good", "warn", "bad"][band]}>{kpi.bands[band].name}</span>
      </div>
      <ul className="parts">
        {parts.map((p) => (
          <li key={p.name} style={{ flexGrow: p.weight }} title={`${p.name}: ${p.score} of ${p.weight}`}>
            <motion.i initial={false} animate={{ width: `${(p.score / p.weight) * 100}%` }} transition={spring} />
            <span className="sr-only">{p.name}: {p.score} of {p.weight}</span>
          </li>
        ))}
      </ul>
      <p className="readout">
        {missed > kpi.promo.tolerance
          ? "More than two missed promos: the promo score drops to zero."
          : `${(100 - total).toFixed(1)} points lost. Each block is one part of the score.`}
      </p>
      <Slider label="Late arrivals" display={`${late}`} value={late} min={0} max={9} onChange={setLate} />
      <Slider label="Unexplained absences" display={`${absent}`} value={absent} min={0} max={5} onChange={setAbsent} />
      <Slider label="Promos missed" display={`${missed} of ${PROMO_TASKS}`} value={missed} min={0} max={6} onChange={setMissed} />
      <Slider label="Display photos sent" display={`${photos}%`} value={photos} min={50} max={100} onChange={setPhotos} />
    </div>
  );
}

const charts: Record<Slug, () => React.JSX.Element> = {
  "stock-app": StockCalculator,
  "kpi-app": KpiCalculator,
  "facing-share": FacingChart,
  "sell-out": SalesChart,
};

export function ProjectChart({ slug }: { slug: Slug }) {
  const Chart = charts[slug];
  return <Chart />;
}
