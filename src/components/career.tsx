"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion, useScroll, useSpring } from "motion/react";
import { background, roles, type Role as RoleData } from "@/lib/data";

const COLUMNS = 20;

/** One dot per person, so team sizes can be compared at a glance. */
function Team({ size }: { size: number }) {
  const rows = Math.ceil(size / COLUMNS);
  return (
    <div className="team">
      <p><strong>{size}</strong> people</p>
      <svg aria-hidden viewBox={`0 0 ${COLUMNS * 10} ${rows * 10}`}>
        {Array.from({ length: size }, (_, i) => (
          <circle key={i} cx={(i % COLUMNS) * 10 + 5} cy={Math.floor(i / COLUMNS) * 10 + 5} r="3" style={{ transitionDelay: `${i * 5}ms` }} />
        ))}
      </svg>
    </div>
  );
}

function Role({ role }: { role: RoleData }) {
  const ref = useRef<HTMLLIElement>(null);
  const lit = useInView(ref, { margin: "0px 0px -38% 0px" });
  return (
    <li ref={ref} data-lit={lit}>
      <div>
        <h3>{role.title}</h3>
        <p className="career-company">{role.company}</p>
        <p>{role.period}</p>
      </div>
      <div>
        <p>{role.summary}</p>
        <ul aria-label="Channels">
          {role.channels.map((c) => <li key={c}>{c}</li>)}
        </ul>
      </div>
      <Team size={role.team} />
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
