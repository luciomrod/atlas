import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Hero } from "@/features/hero/Hero";
import { Intro } from "@/features/intro/Intro";
import { Values } from "@/features/values/Values";
import { Ownership } from "@/features/ownership/Ownership";
import { Stats } from "@/features/stats/Stats";
import { BusinessGroups } from "@/features/groups/BusinessGroups";
import { Projects } from "@/features/projects/Projects";
import { Testimonials } from "@/features/testimonials/Testimonials";
import { VideoStatement } from "@/features/statement/VideoStatement";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Intro />
        <Values />
        <Ownership />
        <Stats />
        <BusinessGroups />
        <Projects />
        <Testimonials />
        <VideoStatement />
      </main>
      <Footer />
    </>
  );
}
