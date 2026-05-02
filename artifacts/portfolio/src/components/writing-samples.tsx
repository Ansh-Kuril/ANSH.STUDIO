import { motion, type Variants } from "framer-motion";
import { Instagram, ArrowUpRight } from "lucide-react";

const profiles = [
  {
    handle: "@anshhh.kuril",
    label: "Ansh",
    cta: "View Content",
    href: "https://www.instagram.com/anshhh.kuril",
  },
  {
    handle: "@murlikaaa",
    label: "Murlika",
    cta: "View Content",
    href: "https://www.instagram.com/murlikaaa",
  },
  {
    handle: "@ahaan_baba_",
    label: "Ahaan Baba",
    cta: "View Content",
    href: "https://www.instagram.com/ahaan_baba_?igsh=bmVyaTl2d2hrdG5k",
  },
];

const container: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.08 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

export function WritingSamples() {
  return (
    <section
      id="writing-samples"
      className="py-20 md:py-24 bg-background border-t border-border scroll-mt-20"
    >
      <div className="container mx-auto px-6">
        <div className="mb-10 md:mb-12 text-center">
          <span className="text-xs uppercase tracking-widest text-primary mb-3 block">
            Script Writing
          </span>
          <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">
            Content Writing Samples
          </h2>
        </div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5 max-w-5xl mx-auto"
        >
          {profiles.map((p) => (
            <motion.a
              key={p.handle}
              variants={item}
              href={p.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col gap-4 p-5 md:p-6 rounded-lg border border-border bg-card hover:border-primary/50 hover:shadow-[0_0_0_1px_hsl(var(--primary)/0.25),0_20px_40px_-20px_hsl(var(--primary)/0.3)] hover:-translate-y-0.5 transition-all duration-300"
            >
              <div className="flex items-center gap-4">
                <div className="flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300 shrink-0">
                  <Instagram className="w-5 h-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-xs uppercase tracking-widest text-muted-foreground mb-0.5">
                    Instagram
                  </div>
                  <div className="text-base md:text-lg font-medium text-foreground truncate">
                    {p.label}
                  </div>
                  <div className="text-xs text-muted-foreground font-light truncate">
                    {p.handle}
                  </div>
                </div>
              </div>

              <div className="inline-flex w-fit items-center gap-2 px-4 py-2 rounded-full bg-primary text-primary-foreground text-sm font-medium transition-all duration-300 group-hover:scale-[1.03] group-hover:shadow-[0_0_24px_-4px_hsl(var(--primary)/0.7)]">
                <Instagram className="w-4 h-4" />
                <span>{p.cta}</span>
                <ArrowUpRight className="w-4 h-4" />
              </div>
            </motion.a>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
