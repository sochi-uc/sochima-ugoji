import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import { person, siteUrl } from "@/data/site";
import "./globals.css";

const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-archivo", display: "swap" });

const description =
  "Sochima Ugoji builds secure .NET and Python systems for financial services, with React front ends. Projects, experience and CV.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "Sochima Ugoji, full stack engineer", template: "%s | Sochima Ugoji" },
  description,
  openGraph: { type: "website", siteName: person.name, description },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#131210" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={archivo.variable}>
      <body>
        <a
          href="#main"
          className="sr-only z-50 rounded-lg bg-orange px-4 py-2 font-semibold text-bg focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
