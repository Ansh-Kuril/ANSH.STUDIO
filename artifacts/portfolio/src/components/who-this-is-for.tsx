import { Check, X } from "lucide-react";
import { motion, type Variants } from "framer-motion";

const idealClients = [
  "Creators scaling their content",
  "Personal brands",
  "Coaches & digital businesses",
  "YouTube-focused brands",
];

const notIdeal = [
  "One-time cheap edits",
  "Low-budget projects",
  "No strategy involvement",
  "Urgent low-quality work",
];

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export function WhoThisIsFor() {
  return (
    <section className="py-24 md:py-32 bg-background relative">
      <div className="container mx-auto px-6">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.1 } } }}
        >
          <motion.div variants={fadeUp} className="mb-12 md:mb-16 text-center">
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight mb-3">
              Who We Work With
            </h2>
            <p className="text-muted-foreground font-light max-w-md mx-auto">
              We're selective about our clients so every project gets full attention.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-3xl mx-auto">
            <motion.div
              variants={fadeUp}
              className="rounded-lg border border-border bg-card p-6 md:p-8 transition-all duration-300 hover:-translate-y-[5px] hover:scale-[1.02] hover:border-primary/40 hover:shadow-[0_12px_40px_-12px_hsl(var(--primary)/0.25)]"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                  <Check className="w-5 h-5 text-primary" strokeWidth={2.5} />
                </div>
                <h3 className="text-lg font-semibold text-foreground">Ideal Clients</h3>
              </div>
              <ul className="flex flex-col gap-3">
                {idealClients.map((item) => (
                  <li key={item} className="flex items-center gap-3 text-sm text-muted-foreground font-light">
                    <Check className="w-4 h-4 text-primary shrink-0" strokeWidth={2.5} />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              variants={fadeUp}
              className="rounded-lg border border-border bg-card p-6 md:p-8 transition-all duration-300 hover:-translate-y-[5px] hover:scale-[1.02] hover:border-destructive/30 hover:shadow-[0_12px_40px_-12px_hsl(var(--destructive)/0.15)]"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-9 h-9 rounded-full bg-destructive/10 flex items-center justify-center shrink-0">
                  <X className="w-5 h-5 text-destructive" strokeWidth={2.5} />
                </div>
                <h3 className="text-lg font-semibold text-foreground">Not Ideal</h3>
              </div>
              <ul className="flex flex-col gap-3">
                {notIdeal.map((item) => (
                  <li key={item} className="flex items-center gap-3 text-sm text-muted-foreground font-light">
                    <X className="w-4 h-4 text-destructive/70 shrink-0" strokeWidth={2.5} />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
