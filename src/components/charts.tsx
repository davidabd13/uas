"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "motion/react";
import { customers, facing, millions, MONTHS, pct, stores, sum, type Slug } from "@/lib/data";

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
              <motion.span className="bar blue" initial={{ width: 0 }} animate={{ width: shown ? `${(r.values[month] / 19) * 100}%` : 0 }} transition={spring} />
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

function CustomerChart() {
  const { ref, shown } = useGrow();
  const [top, setTop] = useState(2);
  const total = sum(customers.map((c) => c.sales));
  const part = sum(customers.slice(0, top).map((c) => c.sales));
  return (
    <div className="chart" ref={ref}>
      <div className="chart-head">
        <h3>Sales by customer ID</h3>
        <label className="slider">
          <span>Top {top}</span>
          <input type="range" min={1} max={customers.length} value={top} onChange={(e) => setTop(+e.target.value)} />
        </label>
      </div>
      <ul className="bars">
        {customers.map((c, i) => (
          <li key={c.id} data-dim={i >= top}>
            <span className="bar-label">{c.id}</span>
            <span className="track">
              <motion.span className="bar red" initial={{ width: 0 }} animate={{ width: shown ? `${(c.sales / customers[0].sales) * 100}%` : 0 }} transition={{ ...spring, delay: i * 0.04 }} />
            </span>
            <span className="bar-value">${Math.round(c.sales / 1000)}K</span>
          </li>
        ))}
      </ul>
      <p className="readout"><strong>{pct(part, total)}</strong> of these nine customers&rsquo; sales come from the top {top === 1 ? "one" : top}.</p>
      <DataTable head={["Customer", "Sales ($)"]} rows={customers.map((c) => [c.id, c.sales.toLocaleString("en-US", { minimumFractionDigits: 2 })])} />
    </div>
  );
}

const charts: Record<Slug, () => React.JSX.Element> = {
  "facing-share": FacingChart,
  "sell-out": SalesChart,
  "customer-ranking": CustomerChart,
};

export function ProjectChart({ slug }: { slug: Slug }) {
  const Chart = charts[slug];
  return <Chart />;
}
