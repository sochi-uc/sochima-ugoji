import Link from "next/link";
import { Mail } from "lucide-react";
import { person } from "@/data/site";
import { SocialLinks } from "./Icons";

export function Footer() {
  return (
    <footer className="border-t border-line pb-28 lg:pb-10">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="border-b border-line py-10">
          <p className="text-soft">Hiring, or have a project in mind?</p>
          <div className="mt-4 flex flex-wrap gap-3">
            <a
              href={`mailto:${person.email}`}
              className="flex h-12 items-center gap-2 whitespace-nowrap rounded-full bg-orange px-6 font-bold text-bg transition-colors hover:bg-orange-bright"
            >
              <Mail size={18} aria-hidden="true" /> Get in touch
            </a>
            <a
              href="/cv"
              data-view
              className="flex h-12 items-center whitespace-nowrap rounded-full border border-line px-6 font-semibold transition-colors hover:border-soft"
            >
              View my CV
            </a>
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-4 py-6 text-sm text-soft">
          <SocialLinks className="-ml-3" linkClass="hover:bg-panel hover:text-ink" />
          <p>
            © 2026 <Link href="/" className="hover:text-ink">{person.name}</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
