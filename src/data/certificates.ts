export type Certificate = {
  slug: string;
  title: string;
  issuer: string;
  date: string;
  detail: string;
  width: number;
  height: number;
  verify?: string;
};

/** Matches the list on LinkedIn, checked 27 Dec 2026. Titles, issuers and dates come from the certificates. */
export const certificates: Certificate[] = [
  { slug: "aspnet-deep-dive", title: "ASP.NET Core Web API Deep Dive", issuer: "Pluralsight", date: "27 June 2026", detail: "9.1-hour course", width: 1500, height: 1159 },
  { slug: "aspnet-fundamentals", title: "ASP.NET Core Web API Fundamentals", issuer: "Pluralsight", date: "14 June 2026", detail: "8.5-hour course", width: 1500, height: 1160 },
  { slug: "cybersecurity", title: "Zero to Hero Cybersecurity", issuer: "PlatView Academy", date: "22 July 2026", detail: "Completed programme", width: 1048, height: 742 },
  { slug: "ccna-networks", title: "CCNAv7: Introduction to Networks", issuer: "Cisco Networking Academy", date: "24 July 2024", detail: "Completed course", width: 1500, height: 1061, verify: "https://www.credly.com/badges/74097ad1-6b5e-460b-a799-17ea0bc8cfad" },
  { slug: "it-essentials", title: "IT Essentials", issuer: "Cisco Networking Academy", date: "4 August 2023", detail: "Completed course", width: 1500, height: 1061, verify: "https://www.credly.com/badges/e41716d4-257b-46c4-8193-32fbed4a62ea" },
  { slug: "fibre-optics", title: "Fibre Optics Technician Training (CFOT)", issuer: "Viacom Safety Globals and Covenant University CEDS", date: "March 2025", detail: "Training from 3 to 15 March", width: 757, height: 533 },
  { slug: "autocad", title: "Autodesk Certified Professional: AutoCAD Training", issuer: "Autodesk Authorized Academic Partner, Covenant University", date: "25 June 2024", detail: "33 to 40-hour course", width: 1500, height: 1060 },
  { slug: "fusion-360", title: "Engineering Drawing with Fusion 360", issuer: "Autodesk Authorized Academic Partner, Covenant University", date: "25 June 2024", detail: "33 to 40-hour course", width: 756, height: 533 },
  { slug: "tedx-production", title: "Production Team, Certificate of Appreciation", issuer: "TEDxCovenant University Club", date: "2024/2025 session", detail: "Awarded for work on the production team", width: 1500, height: 1159 },
];
