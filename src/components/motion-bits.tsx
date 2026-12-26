"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionStyle, type MotionValue } from "motion/react";
import { email, projects, type Project } from "@/lib/data";
import { ProjectChart } from "./charts";

function Chapter({ project, index, progress }: { project: Project; index: number; progress: MotionValue<number> }) {
  const reduced = useReducedMotion();
  const last = projects.length - 1;
  // Each card settles back slightly while the next one slides over it (CSS applies this only when cards stick).
  const scale = useTransform(progress, [index / last, 1], [1, reduced ? 1 : 1 - (last - index) * 0.03]);
  const spotlight = (e: React.PointerEvent<HTMLElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--x", `${e.clientX - box.left}px`);
    e.currentTarget.style.setProperty("--y", `${e.clientY - box.top}px`);
  };
  return (
    <motion.article className="chapter" data-theme={project.slug} style={{ "--settle": scale, "--i": index } as MotionStyle} onPointerMove={spotlight}>
      <div className="chapter-text">
        <p className="chapter-name">{project.name}</p>
        <h3><Link href={`/work/${project.slug}`}>{project.headline}</Link></h3>
        <p>{project.summary}</p>
        <p className="tools">{project.tools.join(", ")}</p>
        <Link className="button" href={`/work/${project.slug}`} aria-label={`Read the case study: ${project.name}`}>Read the case study</Link>
      </div>
      <ProjectChart slug={project.slug} />
    </motion.article>
  );
}

export function Chapters() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  return (
    <div ref={ref} className="chapters">
      {projects.map((p, i) => <Chapter key={p.slug} project={p} index={i} progress={scrollYProgress} />)}
    </div>
  );
}

function Word({ children, range, progress }: { children: string; range: [number, number]; progress: MotionValue<number> }) {
  const opacity = useTransform(progress, range, [0.25, 1]);
  return <motion.span style={{ opacity }}>{children} </motion.span>;
}

/** Words darken in reading order as the paragraph scrolls through the viewport. */
export function ScrollText({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.55"] });
  const words = text.split(" ");
  return (
    <p ref={ref} className="scroll-text">
      {words.map((w, i) => (
        <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>{w}</Word>
      ))}
    </p>
  );
}

export function CopyEmail() {
  const [status, setStatus] = useState("Copy address");
  return (
    <button
      type="button"
      className="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(email);
          setStatus("Copied");
        } catch {
          setStatus("Couldn't copy, select it above");
        }
        setTimeout(() => setStatus("Copy address"), 2000);
      }}
    >
      <span aria-live="polite">{status}</span>
    </button>
  );
}
