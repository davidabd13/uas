import type { Metadata } from "next";
import Link from "next/link";
import { Contact, Nav } from "@/components/site";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <>
      <Nav />
      <main className="case-title">
        <h1>This page isn&apos;t here</h1>
        <p className="lost">The link may be old or mistyped. The work is all on the home page.</p>
        <Link className="button" href="/#work">See the work</Link>
      </main>
      <Contact />
    </>
  );
}
