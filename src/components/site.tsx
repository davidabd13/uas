import Link from "next/link";
import { email, links } from "@/lib/data";
import { CopyEmail } from "./motion-bits";

export function Nav() {
  return (
    <header className="nav">
      <Link href="/" className="nav-name">David Abadi</Link>
      <nav aria-label="Main">
        <Link href="/#experience">Experience</Link>
        <Link href="/#work">Work</Link>
        <Link className="nav-about" href="/#about">About</Link>
        <Link href="/#contact">Contact</Link>
      </nav>
    </header>
  );
}

export function Contact() {
  return (
    <footer id="contact" className="contact">
      <h2>Need someone who knows the field and the numbers?</h2>
      <p>Tell me about the brand, the channels, and what you want to achieve.</p>
      <a className="email" href={`mailto:${email}`}>{email}</a>
      <div className="contact-row">
        <CopyEmail />
        <a className="text-link" href={links.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
        <a className="text-link" href={links.github} target="_blank" rel="noreferrer">GitHub</a>
      </div>
    </footer>
  );
}
