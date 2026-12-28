import Image from "next/image";
import * as icons from "simple-icons";
import { ArrowUpRight, ChevronDown, FileText, Play, Table2 } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { Footer } from "@/components/Footer";
import { Motion } from "@/components/Motion";
import { Nav } from "@/components/Nav";
import { ProfileCard } from "@/components/ProfileCard";
import { Shot } from "@/components/Shot";
import { SpotHeading } from "@/components/SpotHeading";
import { ToolRows, type Chip } from "@/components/ToolRows";
import { Viewer } from "@/components/Viewer";
import { certificates } from "@/data/certificates";
import { projects } from "@/data/projects";
import { experience, numbers, person, siteUrl, tools } from "@/data/site";

const chips: Chip[] = tools.map(({ name, group, icon }) => {
  const found = icon && Object.values(icons).find((item) => item.slug === icon);
  return found ? { name, group, path: found.path } : { name, group };
});

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: person.name,
  jobTitle: person.role,
  url: siteUrl,
  image: `${siteUrl}/images/sochima-orange.webp`,
  email: `mailto:${person.email}`,
  sameAs: [person.linkedin, person.github, person.instagram],
  alumniOf: { "@type": "CollegeOrUniversity", name: "Covenant University" },
};

const late = (ms: number) => ({ "--late": `${ms}ms` }) as React.CSSProperties;
const h2 = "text-[min(11vw,5.25rem)] lg:text-[clamp(3.5rem,6.2vw,5.25rem)]";
const block =
  "on-light group flex min-h-44 flex-col justify-between rounded-3xl p-6 text-bg transition-transform duration-300 ease-out hover:-translate-y-1 active:translate-y-0";

export function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Nav />
      <div className="mx-auto grid max-w-6xl gap-x-16 gap-y-12 px-5 pt-6 sm:px-8 lg:grid-cols-[19rem_minmax(0,1fr)] lg:pt-24">
        <div className="land">
          <ProfileCard />
        </div>
        <main id="main" className="min-w-0">
          <section id="home" className="lg:pt-1">
            <SpotHeading as="h1" top="Full stack" bottom="engineer" className="land text-[min(12.8vw,6.5rem)] lg:text-[clamp(4rem,7.4vw,6.5rem)]" />
            <p style={late(70)} className="land mt-7 max-w-[34rem] text-lg text-soft">
              I build secure .NET and Python systems for financial services, with React front ends. My work ranges from risk
              reports at Providus Bank to a ledger where every kobo has to add up.
            </p>
            <dl style={late(130)} className="land mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
              {numbers.map(({ value, label }) => (
                <div key={label} className="flex flex-row-reverse items-center justify-end gap-5 sm:flex-col-reverse sm:items-start sm:justify-end sm:gap-2">
                  <dt className="max-w-48 text-sm leading-snug text-soft">{label}</dt>
                  <dd className="min-w-28 text-5xl font-extrabold tracking-tight sm:min-w-0">{value}</dd>
                </div>
              ))}
            </dl>
            <div style={late(180)} className="land mt-12 grid gap-5 sm:grid-cols-2">
              <a href="/projects/providus-rcsa" data-view className={`${block} bg-orange`}>
                <Table2 size={30} aria-hidden="true" />
                <span className="flex items-end justify-between gap-4">
                  <span className="text-xl font-bold leading-tight">See how I automated a bank’s risk reports</span>
                  <ArrowUpRight className="shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                </span>
              </a>
              <a href="/cv" data-view className={`${block} bg-paper`}>
                <FileText size={30} aria-hidden="true" />
                <span className="flex items-end justify-between gap-4">
                  <span className="text-xl font-bold leading-tight">Read my CV, one page</span>
                  <ArrowUpRight className="shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                </span>
              </a>
            </div>
          </section>

          <section id="projects" className="pt-28 lg:pt-36" aria-labelledby="projects-title">
            <SpotHeading id="projects-title" top="Recent" bottom="projects" className={h2} />
            <p data-in="soft" className="mt-6 max-w-[34rem] text-lg text-soft">Open one to watch it work and see the problem it solves.</p>
            <ul className="mt-10 grid gap-x-5 gap-y-10 sm:grid-cols-2">
              {projects.map((project, index) => {
                // The first and last run full width, so the section opens and closes on something big.
                const wide = index === 0 || index === projects.length - 1;
                return (
                  <li key={project.slug} data-in="shot" style={wide || index % 2 ? undefined : late(110)} className={wide ? "sm:col-span-2" : ""}>
                    <a href={`/projects/${project.slug}`} data-view className="group block rounded-3xl">
                      <Shot slug={project.slug} alt={project.alt} wide={wide} />
                      <span className="mt-4 flex items-start gap-4">
                        <span className="min-w-0 flex-1">
                          <span className={`block font-bold leading-tight ${wide ? "text-2xl sm:text-3xl" : "text-xl sm:text-2xl"}`}>{project.name}</span>
                          <span className="mt-1.5 block leading-snug text-soft">{project.line}</span>
                        </span>
                        <span className="flex h-10 shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-panel px-4 text-sm font-bold transition-colors group-hover:bg-orange group-hover:text-bg">
                          <Play size={13} fill="currentColor" aria-hidden="true" /> Demo
                        </span>
                      </span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </section>

          <section id="experience" className="pt-28 lg:pt-36" aria-labelledby="experience-title">
            <SpotHeading id="experience-title" top="Work" bottom="experience" className={h2} />
            <ol className="career mt-10">
              {experience.map((job) => (
                <li key={job.org} data-in className="relative pb-12 pl-8 last:pb-8 sm:pl-10">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                    <h3 className="text-2xl font-bold leading-tight">{job.org}</h3>
                    <p className="text-sm tabular-nums text-soft">{job.from} to {job.to}</p>
                  </div>
                  <p className="mt-1 font-semibold text-orange">{job.role}</p>
                  <ul className="mt-4 max-w-[38rem] space-y-2.5 text-soft">
                    {job.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                  {"see" in job && (
                    <a href={job.see.href} data-view className="group mt-5 inline-flex h-11 items-center gap-2 rounded-full border border-line px-5 font-semibold transition-colors hover:border-orange hover:text-orange">
                      {job.see.label}
                      <ArrowUpRight size={18} aria-hidden="true" className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </a>
                  )}
                </li>
              ))}
            </ol>
            <div className="mt-2 grid gap-5 sm:grid-cols-2">
              <div data-in className="rounded-3xl border border-line p-6">
                <h3 className="font-bold">Education</h3>
                <p className="mt-2 text-soft">
                  B.Eng. Computer Engineering, Covenant University. September 2022 to August 2027.
                </p>
              </div>
              <div data-in style={late(90)} className="rounded-3xl border border-line p-6">
                <h3 className="font-bold">Away from the keyboard</h3>
                <p className="mt-2 text-soft">
                  I design and run stage lighting, which is why a spotlight follows you around this page. I also play football for my course team.
                </p>
              </div>
            </div>
          </section>

          <section id="tools" className="pt-28 lg:pt-36" aria-labelledby="tools-title">
            <SpotHeading id="tools-title" top="My" bottom="toolkit" className={h2} />
            <div data-in="soft" className="mt-10">
              <ToolRows chips={chips} />
            </div>
          </section>

          <section id="certificates" className="pt-28 lg:pt-36" aria-labelledby="certificates-title">
            <SpotHeading id="certificates-title" top="Courses and" bottom="certificates" className="text-[min(10.4vw,5.25rem)] lg:text-[clamp(3rem,5.6vw,4.9rem)]" />
            <details className="fold group/fold mt-10 rounded-3xl border border-line" data-in>
              <summary className="flex cursor-pointer list-none flex-wrap items-center gap-x-6 gap-y-5 rounded-3xl p-5 transition-colors hover:bg-panel sm:p-6">
                <span aria-hidden="true" className="fan flex shrink-0">
                  {["aspnet-deep-dive", "ccna-networks", "cybersecurity"].map((slug) => (
                    <span key={slug} className="relative block h-14 w-[4.7rem] overflow-hidden rounded-lg bg-white">
                      <Image src={`/certificates/${slug}.webp`} alt="" fill sizes="80px" className="object-cover object-top" />
                    </span>
                  ))}
                </span>
                <span className="min-w-40 flex-1">
                  <span className="block text-xl font-bold leading-tight">{certificates.length} certificates</span>
                  <span className="mt-1 block leading-snug text-soft">Pluralsight, Cisco, Autodesk and more</span>
                </span>
                <span className="flex h-11 items-center gap-2 whitespace-nowrap rounded-full bg-ink px-5 font-bold text-bg">
                  <span className="group-open/fold:hidden">Show all</span>
                  <span className="hidden group-open/fold:inline">Hide</span>
                  <ChevronDown size={18} aria-hidden="true" className="transition-transform duration-300 group-open/fold:rotate-180" />
                </span>
              </summary>
              <ul className="grid gap-x-5 gap-y-8 px-5 pb-6 pt-3 sm:grid-cols-2 sm:px-6 xl:grid-cols-3">
                {certificates.map(({ slug, title, issuer, date }) => (
                  <li key={slug}>
                    <a href={`/certificates/${slug}`} data-view className="group flex items-start gap-4 rounded-2xl sm:block">
                      <span data-shot className="relative block aspect-[4/3] w-28 shrink-0 overflow-hidden rounded-xl bg-white sm:w-full">
                        <Image src={`/certificates/${slug}.webp`} alt="" fill sizes="(min-width: 1280px) 240px, (min-width: 640px) 45vw, 115px" className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]" />
                      </span>
                      <span className="block min-w-0 sm:mt-3">
                        <span className="block font-bold leading-snug">{title}</span>
                        <span className="mt-1 block text-sm leading-snug text-soft">{issuer}, {date}</span>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </details>
          </section>

          <section id="contact" className="pb-28 pt-28 lg:pt-36" aria-labelledby="contact-title">
            <SpotHeading id="contact-title" top="Let’s work" bottom="together" className={h2} />
            <p data-in="soft" className="mb-8 mt-6 max-w-[34rem] text-lg text-soft">
              Hiring for backend or full stack work? Send a message here, or write to{" "}
              <a href={`mailto:${person.email}`} className="text-ink underline underline-offset-4">{person.email}</a>.
            </p>
            <div data-in>
              <ContactForm />
            </div>
          </section>
        </main>
      </div>
      <Footer />
      <Viewer />
      <Motion />
    </>
  );
}
