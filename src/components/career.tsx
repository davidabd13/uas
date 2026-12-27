"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion, useScroll, useSpring } from "motion/react";
import { background, roles, type Role as RoleData } from "@/lib/data";

function Role({ role }: { role: RoleData }) {
  const ref = useRef<HTMLLIElement>(null);
  const lit = useInView(ref, { margin: "0px 0px -38% 0px" });
  return (
    <li ref={ref} data-lit={lit}>
      <div>
        <h3>{role.title}</h3>
        <p className="career-company">{role.company}</p>
        {role.period && <p>{role.period}</p>}
      </div>
      <p>{role.summary}</p>
      <ul aria-label="Channels">
        {role.channels.map((c) => <li key={c}>{c}</li>)}
      </ul>
    </li>
  );
}

/** A line of light runs down the roles as you scroll, switching each one on. */
export function Career() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.62", "end 0.62"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 140, damping: 28 });
  return (
    <section id="experience" className="career">
      <h2>From coordinating field teams to running the project</h2>
      <div className="career-track" ref={ref}>
        <motion.span aria-hidden style={{ scaleY: reduced ? 1 : smooth }} />
        <ol>{roles.map((r) => <Role key={r.company} role={r} />)}</ol>
      </div>
      <dl className="background">
        {background.map((b) => (
          <div key={b.label}><dt>{b.label}</dt><dd>{b.text}</dd></div>
        ))}
      </dl>
    </section>
  );
}
