import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { WorkGrid } from "@/components/work-grid";
import { Services } from "@/components/services";
import { About } from "@/components/about";
import { Contact } from "@/components/contact";
import { Footer } from "@/components/footer";

export function Home() {
  return (
    <div className="noise-bg">
      <Navbar />
      <main>
        <Hero />
        <WorkGrid />
        <Services />
        <About />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}