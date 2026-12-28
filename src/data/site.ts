export const person = {
  name: "Sochima Ugoji",
  role: "Full stack engineer",
  place: "Lagos, Nigeria",
  email: "sochiugoji@gmail.com",
  linkedin: "https://www.linkedin.com/in/sochima-ugoji/",
  github: "https://github.com/sochi-uc",
  instagram: "https://www.instagram.com/sochi.uc/",
  cv: "/Sochima-Ugoji-CV.pdf",
} as const;

export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

/** Sources are listed in docs/DESIGN.md. Don't add a number without one. */
export const numbers = [
  { value: "12", label: "projects built, from a wallet API to a 3D venue" },
  { value: "271", label: "automated tests passing across three of them" },
  { value: "20+", label: "crew I lead for a TEDx event with 220+ guests" },
  { value: "9", label: "certificates, including Cisco and Pluralsight" },
] as const;

export const experience = [
  {
    org: "PlatView Technologies",
    role: "Full Stack Engineer",
    from: "Mar 2026",
    to: "Sep 2026",
    points: [
      "Built the Providus Bank RCSA Report Formatter in .NET 10 covering 11 report types with 100% output parity.",
      "Built a sprint board on my own initiative. After I presented it, the team asked for it to be implemented.",
      "Studied how FraudSpect and the open-source Tazama platform catch fraud and money laundering in real time.",
    ],
    see: { href: "/projects/providus-rcsa", label: "Watch the formatter work" },
  },
  {
    org: "TEDxCovenant University",
    role: "Production Lead",
    from: "Jun 2026",
    to: "Present",
    points: [
      "Lead a crew of 20+ across stage, lighting, camera and AV.",
      "Run show day for 220+ attendees, synchronising lighting, camera and AV cues in real time.",
    ],
    see: { href: "/projects/tedxcovenant-university", label: "Walk through the 3D venue" },
  },
  {
    org: "Novac Payment",
    role: "Backend Engineer Intern",
    from: "Jul 2025",
    to: "Sep 2025",
    points: [
      "Developed REST APIs in .NET and MySQL for core financial services.",
      "Reviewed API logic and error handling, and ran security checks on endpoints.",
    ],
  },
] as const;

export type ToolGroup = "Backend" | "Frontend" | "Data and AI" | "Tools";
/** `icon` is a simple-icons slug. Tools without a free logo show their name only. */
export const tools: { name: string; group: ToolGroup; icon?: string }[] = [
  { name: "C#", group: "Backend" },
  { name: ".NET 10", group: "Backend", icon: "dotnet" },
  { name: "ASP.NET Core", group: "Backend", icon: "dotnet" },
  { name: "Minimal APIs", group: "Backend" },
  { name: "EF Core", group: "Backend" },
  { name: "Python", group: "Backend", icon: "python" },
  { name: "Java", group: "Backend", icon: "openjdk" },
  { name: "JWT", group: "Backend", icon: "jsonwebtokens" },
  { name: "Serilog", group: "Backend" },
  { name: "React", group: "Frontend", icon: "react" },
  { name: "TypeScript", group: "Frontend", icon: "typescript" },
  { name: "JavaScript", group: "Frontend", icon: "javascript" },
  { name: "Next.js", group: "Frontend", icon: "nextdotjs" },
  { name: "Three.js", group: "Frontend", icon: "threedotjs" },
  { name: "Vite", group: "Frontend", icon: "vite" },
  { name: "Tailwind CSS", group: "Frontend", icon: "tailwindcss" },
  { name: "HTML", group: "Frontend", icon: "html5" },
  { name: "PostgreSQL", group: "Data and AI", icon: "postgresql" },
  { name: "pgvector", group: "Data and AI" },
  { name: "MySQL", group: "Data and AI", icon: "mysql" },
  { name: "SQLite", group: "Data and AI", icon: "sqlite" },
  { name: "Gemini", group: "Data and AI", icon: "googlegemini" },
  { name: "Groq", group: "Data and AI" },
  { name: "Embeddings", group: "Data and AI" },
  { name: "Hybrid search", group: "Data and AI" },
  { name: "Docker", group: "Tools", icon: "docker" },
  { name: "Git", group: "Tools", icon: "git" },
  { name: "GitHub", group: "Tools", icon: "github" },
  { name: "Postman", group: "Tools", icon: "postman" },
  { name: "Swagger", group: "Tools", icon: "swagger" },
  { name: "Linux", group: "Tools", icon: "linux" },
  { name: "Tailscale", group: "Tools", icon: "tailscale" },
  { name: "Vercel", group: "Tools", icon: "vercel" },
];
