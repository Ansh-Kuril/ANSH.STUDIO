import { motion } from "framer-motion";
import { Instagram, ArrowUpRight } from "lucide-react";

const profiles = [
  {
    handle: "@anshhh.kuril",
    href: "https://www.instagram.com/anshhh.kuril",
  },
  {
    handle: "@murlikaaa",
    href: "https://www.instagram.com/murlikaaa",
  },
];

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.08 } },
};

const item = {
  hidden: { opacity: 0, y: 16 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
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
          className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-5 max-w-3xl mx-auto"
        >
          {profiles.map((p) => (
            <motion.a
              key={p.handle}
              variants={item}
              href={p.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-4 p-5 md:p-6 rounded-lg border border-border bg-card hover:border-primary/50 hover:bg-card/80 transition-all duration-300"
            >
              <div className="flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                <Instagram className="w-5 h-5" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-xs uppercase tracking-widest text-muted-foreground mb-0.5">
                  Instagram
                </div>
                <div className="text-base md:text-lg font-medium text-foreground truncate">
                  {p.handle}
                </div>
              </div>
              <ArrowUpRight className="w-5 h-5 text-muted-foreground group-hover:text-primary -translate-x-1 group-hover:translate-x-0 transition-all duration-300" />
            </motion.a>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
