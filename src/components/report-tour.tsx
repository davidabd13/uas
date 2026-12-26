"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { reports } from "@/lib/data";

/** Zoom and pan (in percent of the frame) that centres an area of the image. */
function focus([x, y, w, h]: [number, number, number, number]) {
  const scale = w === 100 ? 1 : Math.min(2.4, 94 / w, 94 / h);
  // Keep the image covering the frame, so no empty edge shows.
  const clamp = (v: number) => Math.min(0, Math.max(100 - 100 * scale, v));
  return { scale, x: `${clamp(50 - (x + w / 2) * scale)}%`, y: `${clamp(50 - (y + h / 2) * scale)}%` };
}

export function ReportTour() {
  const [index, setIndex] = useState(0);
  const [step, setStep] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 0.25"] });
  const rotateX = useTransform(scrollYProgress, [0, 1], [reduced ? 0 : 28, 0]);
  const lift = useTransform(scrollYProgress, [0, 1], [reduced ? 1 : 0.88, 1]);
  const report = reports[index];
  const area = report.steps[step].area;

  return (
    <section className="tour" ref={ref} data-theme="facing-share">
      <div className="tour-head">
        <h2>Inside my Power BI reports</h2>
        <p>Five reports from real field work. Pick a step to zoom in. Logos and store names are covered.</p>
        {reports.length > 1 && (
          <div className="toggle tour-tabs" role="group" aria-label="Report">
            {reports.map((r, i) => (
              <button key={r.name} type="button" aria-pressed={i === index} onClick={() => { setIndex(i); setStep(0); }}>{r.name}</button>
            ))}
          </div>
        )}
      </div>
      <div className="tour-body">
        <div className="tour-stage">
          <motion.div className="tour-frame" style={{ rotateX, scale: lift, aspectRatio: `${report.image.width} / ${report.image.height}` }}>
            <motion.div className="tour-image" initial={false} animate={focus(area)} transition={reduced ? { duration: 0 } : { type: "spring", stiffness: 90, damping: 20 }}>
              <Image key={report.image.src} {...report.image} alt={report.image.alt} sizes="(min-width: 1000px) 200vw, 240vw" />
              <motion.i
                aria-hidden
                initial={false}
                animate={{ left: `${area[0]}%`, top: `${area[1]}%`, width: `${area[2]}%`, height: `${area[3]}%`, opacity: step ? 1 : 0 }}
                transition={reduced ? { duration: 0 } : { type: "spring", stiffness: 90, damping: 20 }}
              />
            </motion.div>
          </motion.div>
        </div>
        <ol className="tour-steps">
          {report.steps.map((s, i) => (
            <li key={s.title}>
              <button type="button" aria-pressed={i === step} onClick={() => setStep(i)}>{s.title}</button>
            </li>
          ))}
        </ol>
        <p className="tour-text" aria-live="polite">{report.steps[step].body}</p>
      </div>
    </section>
  );
}
