import Image from "next/image";
import { HeroDots } from "@/components/hero-dots";
import { Career } from "@/components/career";
import { Chapters, ScrollText } from "@/components/motion-bits";
import { ReportTour } from "@/components/report-tour";
import { Contact, Nav } from "@/components/site";

const toolkit = [
  { job: "Leading", tools: ["Area coordination", "Project management", "Client accounts"] },
  { job: "Dashboards", tools: ["Power BI", "Tableau", "Excel", "Looker Data Studio"] },
  { job: "Apps and data", tools: ["Streamlit", "Supabase", "SQL"] },
  { job: "Analysis", tools: ["Python", "Pandas", "NumPy", "Scikit-learn"] },
];

export default function HomePage() {
  return (
    <>
      <Nav />
      <main>
        <div className="hero">
          <HeroDots />
          <div className="hero-text">
            <h1 aria-label="David Abadi">
              {"David Abadi".split("").map((c, i) => (
                <span key={i} aria-hidden style={{ animationDelay: `${i * 45}ms` }}>{c === " " ? "\u00a0" : c}</span>
              ))}
            </h1>
            <p>Business manager and data analyst in Jakarta. I run field projects for consumer brands, and build the data tools behind them.</p>
          </div>
        </div>
        <Career />
        <section id="work">
          <h2 className="section-title">The tools I build to run the work</h2>
          <Chapters />
        </section>
        <ReportTour />
        <section id="about" className="about">
          <Image src="/image/david.png" width={387} height={297} alt="David Abadi" />
          <ScrollText text="I have coordinated field teams, so I know where the numbers come from. I have managed projects and accounts, so I know what they are for. When the right report or app does not exist, I build it." />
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
