import Image from "next/image";
import { person } from "@/data/site";
import { SocialLinks } from "./Icons";

export function ProfileCard() {
  return (
    <aside
      aria-label="About Sochima"
      className="on-light mx-auto w-full max-w-sm rounded-3xl bg-paper p-5 text-bg lg:sticky lg:top-24 lg:mx-0 lg:max-w-none"
    >
      <div className="relative aspect-square overflow-hidden rounded-2xl lg:aspect-[1/1.08]">
        <Image
          src="/images/sochima-orange.webp"
          alt="Sochima Ugoji with arms folded, on an orange background"
          fill
          preload
          sizes="(min-width: 1024px) 300px, 90vw"
          className="object-cover object-[50%_18%]"
        />
      </div>
      <p className="mt-5 text-center text-[1.75rem] font-extrabold leading-tight tracking-tight">{person.name}</p>
      <p className="mt-2 text-center text-[0.95rem] leading-snug text-paper-soft">
        {person.role} in {person.place}. Computer Engineering at Covenant University, graduating August 2027.
      </p>
      <SocialLinks className="mt-3 justify-center" linkClass="text-bg hover:bg-orange" />
    </aside>
  );
}
