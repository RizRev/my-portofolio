import type { Metadata } from "next";
import Spotlight from "@/components/ui/Spotlight";
import NavHighlight from "@/components/ui/NavHighlight";
import MainLayout from "@/components/layout/MainLayout";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Experience from "@/components/sections/Experience";
import Skills from "@/components/sections/Skills";
import FeaturedProjects from "@/components/sections/FeaturedProjects";
import OtherProjects from "@/components/sections/OtherProjects";

export const metadata: Metadata = {
  title: "Revanda — Full Stack Web & Mobile Developer",
  description:
    "Portfolio Achmad Rizky Revanda — Full Stack Developer dengan pengalaman membangun web & mobile apps scalable di PT Pegadaian (BUMN) & Prodigium.",
  keywords: [
    "Revanda",
    "Achmad Rizky Revanda",
    "Full Stack Developer",
    "Web Developer",
    "Mobile Developer",
    "React",
    "Next.js",
    "React Native",
    "Node.js",
    "Portfolio",
  ],
  authors: [{ name: "Achmad Rizky Revanda" }],
  openGraph: {
    title: "Revanda — Full Stack Web & Mobile Developer",
    description:
      "Full Stack Developer membangun web & mobile apps scalable. Pengalaman di PT Pegadaian (BUMN) & Prodigium.",
    type: "website",
    locale: "id_ID",
  },
  twitter: {
    card: "summary",
    title: "Revanda — Full Stack Developer",
    description: "Portfolio · Full Stack Web & Mobile Developer",
  },
};

export default function V2Page() {
  return (
    <>
      <Spotlight />
      <NavHighlight />
      <MainLayout
        left={<Hero />}
        right={
          <>
            <About />
            <Experience />
            <Skills />
            <FeaturedProjects />
            <OtherProjects />
            <Footer />
          </>
        }
      />
    </>
  );
}
