"use client";

import { useEffect, useRef, useState } from "react";
import { facing, OUTLETS, sum } from "@/lib/data";

/** 471 dots: enough to look like a crowd, light enough for a phone. */
const PER_DOT = 5;
const DOTS = Math.round(OUTLETS / PER_DOT);
const COUNT = OUTLETS.toLocaleString("en-US");

const STAGES = [
  { label: "Raw", caption: `${COUNT} outlets, five to a dot. No order yet.` },
  { label: "Counted", caption: `The same ${COUNT} outlets, lined up so nothing gets missed.` },
  { label: "Explained", caption: "The dots regrouped by brand, in proportion to milk facings in November." },
];

/** How long each stage stays on screen before the loop moves on. */
const HOLD = [2200, 2600, 5200];

type Point = { x: number; y: number };

const brands = [...facing].sort((a, b) => b.values[2] - a.values[2]);
const total = sum(brands.map((b) => b.values[2]));

/** Dots per brand; the last brand absorbs rounding so the total stays exact. */
const counts = brands.map((b) => Math.round((b.values[2] / total) * DOTS));
counts[counts.length - 1] += DOTS - sum(counts);

// Deterministic scatter, so a resize does not reshuffle the picture.
const rand = (n: number) => {
  const v = Math.sin(n * 127.1) * 43758.5453;
  return v - Math.floor(v);
};

function layout(stage: number, w: number, h: number) {
  const points: Point[] = [];
  const labels: { x: number; y: number; text: string }[] = [];
  if (stage === 0) {
    for (let i = 0; i < DOTS; i++)
      points.push({ x: 12 + rand(i + 1) * (w - 24), y: 12 + rand(i + 1000) * (h - 24) });
  } else if (stage === 1) {
    const cols = Math.ceil(Math.sqrt((DOTS * w) / h));
    const rows = Math.ceil(DOTS / cols);
    for (let i = 0; i < DOTS; i++)
      points.push({
        x: (((i % cols) + 0.5) / cols) * w,
        y: ((Math.floor(i / cols) + 0.5) / rows) * h,
      });
  } else {
    const slot = w / brands.length;
    const labelSpace = 26;
    // Largest spacing at which the tallest column still fits the height.
    let gap = 24;
    let per = 1;
    for (; gap > 3; gap -= 0.25) {
      per = Math.max(1, Math.floor((slot * 0.78) / gap));
      if (Math.ceil(counts[0] / per) * gap <= h - labelSpace) break;
    }
    counts.forEach((count, b) => {
      const left = slot * b + (slot - per * gap) / 2;
      for (let i = 0; i < count; i++)
        points.push({
          x: left + ((i % per) + 0.5) * gap,
          y: h - labelSpace - (Math.floor(i / per) + 0.5) * gap,
        });
      if (slot > 78 || b < 1)
        labels.push({ x: slot > 78 ? slot * (b + 0.5) : left, y: h - 6, text: brands[b].brand });
    });
  }
  return { points, labels };
}

export function HeroDots() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const stageRef = useRef(0);
  const playingRef = useRef(true);
  const [stage, setStage] = useState(0);
  const [playing, setPlaying] = useState(true);

  const go = (next: number) => {
    stageRef.current = next;
    setStage(next);
    canvasRef.current?.dispatchEvent(new Event("stage"));
  };

  // Loops through the stages until someone pauses it or picks a stage.
  useEffect(() => {
    playingRef.current = playing;
    canvasRef.current?.dispatchEvent(new Event("stage"));
    if (!playing) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      go(2);
      setPlaying(false);
      return;
    }
    const timer = setTimeout(() => go((stage + 1) % STAGES.length), HOLD[stage]);
    return () => clearTimeout(timer);
  }, [playing, stage]);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d")!;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const font = getComputedStyle(document.body).fontFamily;
    const dots = Array.from({ length: DOTS }, () => ({ x: 0, y: 0, vx: 0, vy: 0 }));
    const pointer = { x: -999, y: -999 };
    let w = 0, h = 0, frame = 0, visible = true, labelAlpha = 0;
    let target = layout(0, 1, 1);
    let light: CanvasGradient;

    const draw = (time: number) => {
      const current = stageRef.current;
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = light;
      const radius = w < 600 ? 2 : 3;
      // Paused dots settle and stay still; only the pointer can move them.
      const alive = !reduced && playingRef.current;
      let moving = alive;
      ctx.beginPath();
      dots.forEach((d, i) => {
        const t = target.points[i];
        // Scattered dots wander; ordered ones ride a wave that crosses the chart.
        const drift = current === 0 && alive ? 14 : 0;
        const wave = current !== 0 && alive ? Math.sin(time / 650 - t.x / 95) * 5 : 0;
        const tx = t.x + Math.sin(time / 1400 + i) * drift;
        const ty = t.y + Math.cos(time / 1700 + i * 2) * drift + wave;
        if (reduced) {
          d.x = tx;
          d.y = ty;
        } else {
          const stiffness = 0.012 + rand(i + 7) * 0.02;
          d.vx = (d.vx + (tx - d.x) * stiffness) * 0.86;
          d.vy = (d.vy + (ty - d.y) * stiffness) * 0.86;
          const dx = d.x - pointer.x, dy = d.y - pointer.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 90 && dist > 0) {
            const push = (1 - dist / 90) * 2.4;
            d.vx += (dx / dist) * push;
            d.vy += (dy / dist) * push;
          }
          d.x += d.vx;
          d.y += d.vy;
          if (Math.abs(d.vx) + Math.abs(d.vy) > 0.02) moving = true;
        }
        ctx.moveTo(d.x + radius, d.y);
        ctx.arc(d.x, d.y, radius, 0, Math.PI * 2);
      });
      ctx.fill();

      const wanted = current === 2 ? 1 : 0;
      labelAlpha = reduced ? wanted : labelAlpha + (wanted - labelAlpha) * 0.06;
      if (Math.abs(wanted - labelAlpha) > 0.01) moving = !reduced;
      if (wanted) {
        ctx.globalAlpha = labelAlpha;
        ctx.font = `500 13px ${font}`;
        ctx.textAlign = w / brands.length > 78 ? "center" : "left";
        ctx.fillStyle = "#f4f1fa";
        target.labels.forEach((l) => ctx.fillText(l.text, l.x, l.y));
        ctx.globalAlpha = 1;
      }
      frame = moving && visible && !reduced ? requestAnimationFrame(draw) : 0;
    };
    const wake = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };

    const resize = () => {
      const first = w === 0;
      const dpr = Math.min(devicePixelRatio, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      light = ctx.createLinearGradient(0, 0, w, 0);
      ["#ffb199", "#ff8fb8", "#b7a1ff", "#8fd3ff"].forEach((c, i) => light.addColorStop(i / 3, c));
      target = layout(stageRef.current, w, h);
      if (first) dots.forEach((d, i) => Object.assign(d, target.points[i]));
      wake();
    };
    const onStage = () => {
      target = layout(stageRef.current, w, h);
      wake();
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const box = canvas.getBoundingClientRect();
      pointer.x = e.clientX - box.left;
      pointer.y = e.clientY - box.top;
      wake();
    };
    const onLeave = () => {
      pointer.x = pointer.y = -999;
      wake();
    };

    const sizes = new ResizeObserver(resize);
    sizes.observe(canvas);
    const views = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) wake();
    });
    views.observe(canvas);
    canvas.addEventListener("stage", onStage);
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerleave", onLeave);

    return () => {
      cancelAnimationFrame(frame);
      sizes.disconnect();
      views.disconnect();
      canvas.removeEventListener("stage", onStage);
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div className="dots">
      <div className="dots-stage">
        <canvas ref={canvasRef} role="img" aria-label={STAGES[stage].caption} />
      </div>
      <div className="dots-bar">
        <div className="toggle on-color" role="group" aria-label="Data stage">
          {STAGES.map((s, i) => (
            <button key={s.label} type="button" aria-pressed={stage === i} onClick={() => { setPlaying(false); go(i); }}>
              {s.label}
            </button>
          ))}
        </div>
        <button type="button" className="play" onClick={() => setPlaying(!playing)}>{playing ? "Pause" : "Play"}</button>
        <p>{STAGES[stage].caption}</p>
      </div>
    </div>
  );
}
