import Image from "next/image";
import { HeroDots } from "@/components/hero-dots";
import { Chapters, ScrollText } from "@/components/motion-bits";
import { Contact, Nav } from "@/components/site";

const toolkit = [
  { job: "Dashboards", tools: ["Power BI", "Tableau", "Excel", "Looker Data Studio"] },
  { job: "Querying", tools: ["SQL"] },
  { job: "Analysis", tools: ["Python", "Pandas", "NumPy", "Scikit-learn"] },
];

export default function HomePage() {
  return (
    <>
      <div className="hero">
        <Nav />
        <HeroDots />
        <div className="hero-text">
          <h1 aria-label="David Abadi">
            {"David Abadi".split("").map((c, i) => (
              <span key={i} aria-hidden style={{ animationDelay: `${i * 60}ms` }}>{c === " " ? "\u00a0" : c}</span>
            ))}
          </h1>
          <p>Data analyst and narrative architect in Jakarta. I turn store and sales data into dashboards people can act on.</p>
        </div>
      </div>
      <main>
        <section id="work">
          <h2 className="section-title">Three dashboards, and what they found</h2>
          <Chapters />
        </section>
        <section id="about" className="about">
          <Image src="/image/david.png" width={387} height={297} alt="David Abadi" />
          <ScrollText text="I look for the story hidden inside messy data, then tell it clearly enough that someone can make a decision. Most of my work starts with a simple question from a sales or marketing team and ends with a dashboard they can explore on their own." />
          <dl className="toolkit">
            {toolkit.map((t) => (
              <div key={t.job}>
                <dt>{t.job}</dt>
                <dd>{t.tools.map((tool) => <span key={tool}>{tool}</span>)}</dd>
              </div>
            ))}
          </dl>
        </section>
      </main>
      <Contact />
    </>
  );
}
