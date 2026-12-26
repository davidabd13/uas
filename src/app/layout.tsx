import type { Metadata, Viewport } from "next";
import { Funnel_Display, Funnel_Sans } from "next/font/google";
import { SITE_URL } from "@/lib/data";
import "./globals.css";

const display = Funnel_Display({ subsets: ["latin"], variable: "--font-display" });
const body = Funnel_Sans({ subsets: ["latin"], variable: "--font-body" });

const description =
  "David Abadi is a business manager and data analyst in Jakarta. Field projects for consumer brands, and the data tools behind them.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "David Abadi, business manager and data analyst", template: "%s | David Abadi" },
  description,
  openGraph: { title: "David Abadi, business manager and data analyst", description, type: "website" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#0e0c14" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  );
}
