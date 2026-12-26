import type { Metadata, Viewport } from "next";
import { Anybody, Instrument_Sans } from "next/font/google";
import "./globals.css";

const display = Anybody({ subsets: ["latin"], axes: ["wdth"], variable: "--font-display" });
const body = Instrument_Sans({ subsets: ["latin"], variable: "--font-body" });

const description =
  "David Abadi is a data analyst in Jakarta who turns store and sales data into dashboards people can act on.";

export const metadata: Metadata = {
  metadataBase: new URL("https://davidabadi.vercel.app"),
  title: { default: "David Abadi, data analyst", template: "%s | David Abadi" },
  description,
  openGraph: { title: "David Abadi, data analyst", description, type: "website" },
};

export const viewport: Viewport = { themeColor: "#1c2fd0" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  );
}
