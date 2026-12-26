import Link from "next/link";
import { email, links } from "@/lib/data";
import { CopyEmail } from "./motion-bits";

export function Nav() {
  return (
    <header className="nav">
      <Link href="/" className="nav-name">David Abadi</Link>
      <nav aria-label="Main">
        <Link href="/#work">Work</Link>
        <Link href="/#about">About</Link>
        <Link href="/#contact">Contact</Link>
      </nav>
    </header>
  );
}

export function Contact() {
  return (
    <footer id="contact" className="contact">
      <h2>Have data that needs explaining?</h2>
      <p>Tell me what you need to decide, and what data you have so far.</p>
      <a className="email" href={`mailto:${email}`}>{email}</a>
      <div className="contact-row">
        <CopyEmail />
        <a className="text-link" href={links.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
        <a className="text-link" href={links.github} target="_blank" rel="noreferrer">GitHub</a>
      </div>
    </footer>
  );
}
