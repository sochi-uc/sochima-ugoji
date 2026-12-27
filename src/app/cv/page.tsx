import type { Metadata } from "next";
import { Home } from "@/components/Home";

export const metadata: Metadata = {
  title: "CV",
  description: "Sochima Ugoji’s one-page CV, with a PDF to download.",
  alternates: { canonical: "/cv" },
};

export default Home;
