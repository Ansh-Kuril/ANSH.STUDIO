import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { WorkGrid } from "@/components/work-grid";
import { FlexibleServices } from "@/components/flexible-services";
import { CreativeWorkflow } from "@/components/creative-workflow";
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
        <WorkGrid />
        <FlexibleServices />
        <WritingSamples />
        <About />
        <CreativeWorkflow />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
