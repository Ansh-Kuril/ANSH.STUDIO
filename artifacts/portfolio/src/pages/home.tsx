import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { WorkGrid } from "@/components/work-grid";
import { WritingSamples } from "@/components/writing-samples";
import { About } from "@/components/about";
import { Contact } from "@/components/contact";
import { Footer } from "@/components/footer";

export function Home() {
  return (
    <div>
      <Navbar />
      <main>
        <Hero />
        <WorkGrid />
        <WritingSamples />
        <About />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
