import { motion, type Variants } from "framer-motion";
import { Lightbulb, Map, Clapperboard, TrendingUp } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: Lightbulb,
    title: "Strategy",
    description: "Understanding your content & goals",
  },
  {
    number: "02",
    icon: Map,
    title: "Planning",
    description: "Content ideas, hooks, structure",
  },
  {
    number: "03",
    icon: Clapperboard,
    title: "Execution",
    description: "Editing, shooting, content production",
  },
  {
    number: "04",
    icon: TrendingUp,
    title: "Optimization",
    description: "Improve performance & retention",
  },
];

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export function Process() {
  return (
    <section className="py-24 md:py-32 bg-card/40 relative">
      <div className="container mx-auto px-6">
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
        >
          <motion.div variants={fadeUp} className="mb-12 md:mb-16 text-center">
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight mb-3">
              Our Process
            </h2>
            <p className="text-muted-foreground font-light max-w-md mx-auto">
              A clear, repeatable system built for consistent, high-quality output.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {steps.map((step) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.number}
                  variants={fadeUp}
                  className="group relative rounded-lg border border-border bg-card p-6 md:p-7 flex flex-col gap-5 transition-all duration-300 hover:-translate-y-[5px] hover:scale-[1.02] hover:border-primary/40 hover:shadow-[0_12px_40px_-12px_hsl(var(--primary)/0.25)] cursor-default"
                >
                  <div className="flex items-start justify-between">
                    <div className="w-11 h-11 rounded-lg bg-primary/10 flex items-center justify-center transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-foreground shrink-0">
                      <Icon className="w-5 h-5 text-primary transition-colors duration-300 group-hover:text-primary-foreground" />
                    </div>
                    <span className="text-4xl font-bold text-muted/40 leading-none select-none">
                      {step.number}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-base font-semibold text-foreground mb-1.5">
                      {step.title}
                    </h3>
                    <p className="text-sm text-muted-foreground font-light leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
