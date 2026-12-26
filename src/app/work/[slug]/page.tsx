import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProjectChart } from "@/components/charts";
import { Contact, Nav } from "@/components/site";
import { ZoomImage } from "@/components/zoom-image";
import { projects } from "@/lib/data";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  return project
    ? { title: project.name, description: project.summary, openGraph: { title: project.headline, description: project.summary, images: "/opengraph-image.png" } }
    : {};
}

export default async function CasePage({ params }: Props) {
  const { slug } = await params;
  const index = projects.findIndex((p) => p.slug === slug);
  if (index < 0) notFound();
  const project = projects[index];
  const next = projects[(index + 1) % projects.length];
  return (
    <>
      <Nav />
      <main>
        <div className="case-hero" data-theme={project.slug}>
          <div className="case-title">
            <p className="chapter-name">{project.name}</p>
            <h1>{project.headline}</h1>
            <dl>
              <div><dt>Data</dt><dd>{project.scope}</dd></div>
              <div><dt>Tools</dt><dd>{project.tools.join(", ")}</dd></div>
            </dl>
          </div>
        </div>
        <div className="case">
          <section className="case-intro">
            <h2>{project.question}</h2>
            <p>{project.summary}</p>
          </section>
          <section className="case-chart">
            <ProjectChart slug={project.slug} />
            <p className="note">{project.note}</p>
          </section>
          <section>
            <h2>{project.findingsTitle}</h2>
            <div className="findings">
              {project.findings.map((f) => (
                <div key={f.title}><h3>{f.title}</h3><p>{f.body}</p></div>
              ))}
            </div>
          </section>
          <section>
            <div className="case-intro">
              <h2>{project.originalTitle}</h2>
              <p>{project.dashboard}</p>
            </div>
            <ZoomImage image={project.image} />
            {project.slug.endsWith("-app") && <p className="note">Shown with sample data, not company records.</p>}
          </section>
        </div>
        <Link className="next-case" data-theme={next.slug} href={`/work/${next.slug}`}>
          <span>Next: {next.name}</span>
          <strong>{next.headline}</strong>
        </Link>
      </main>
      <Contact />
    </>
  );
}
