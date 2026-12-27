import Link from "next/link";
import { Nav } from "@/components/Nav";

export default function NotFound() {
  return (
    <>
      <Nav fixed="none" />
      <main id="main" className="mx-auto flex min-h-svh max-w-6xl flex-col justify-center px-5 sm:px-8">
        <h1 className="display text-[clamp(2.6rem,10vw,6rem)]">Nothing here</h1>
        <p className="mt-5 text-lg text-soft">This page doesn’t exist, or it moved.</p>
        <Link href="/" className="mt-8 flex h-12 w-fit items-center rounded-full bg-orange px-6 font-bold text-bg">Go to the home page</Link>
      </main>
    </>
  );
}
