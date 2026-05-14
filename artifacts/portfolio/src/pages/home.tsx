import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { CreativeWorkflow } from "@/components/creative-workflow";
import { WorkGrid } from "@/components/work-grid";
import { FlexibleServices } from "@/components/flexible-services";
import { WritingSamples } from "@/components/writing-samples";
import { About } from "@/components/about";
import { Contact } from "@/components/contact";
import { Footer } from "@/components/footer";
import { CursorGlow } from "@/components/cursor-glow";

export function Home() {
  return (
    <div>
      <CursorGlow />
      <Navbar />
      <main>
        <Hero />
        <CreativeWorkflow />
        <WorkGrid />
        <FlexibleServices />
        <WritingSamples />
        <About />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
