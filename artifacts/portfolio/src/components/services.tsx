import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const services = [
  {
    id: "01",
    title: "Thumbnails",
    outcome: "Click-through rates that demand attention before the video even starts.",
  },
  {
    id: "02",
    title: "Long-form Video Editing",
    outcome: "Cinematic pacing that keeps viewers watching through the mid-roll ad and beyond.",
  },
  {
    id: "03",
    title: "Short-form Content",
    outcome: "High-retention reels and shorts engineered for algorithmic discovery.",
  },
  {
    id: "04",
    title: "Social Media Management",
    outcome: "A cohesive brand presence that turns casual viewers into loyal communities.",
  },
  {
    id: "05",
    title: "Script Writing",
    outcome: "Compelling narratives that structure the chaos into a clear, engaging story.",
  },
  {
    id: "06",
    title: "Video Shooting",
    outcome: "Professional on-location capture with premium lighting and composition. (Coming soon)",
  },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const item = {
  hidden: { opacity: 0, x: -20 },
  show: { opacity: 1, x: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

export function Services() {
  return (
    <section id="services" className="py-32 bg-card relative border-t border-border">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/5 via-background to-background opacity-50 pointer-events-none" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid md:grid-cols-[1fr_2fr] gap-16 md:gap-24">
          <div className="md:sticky md:top-32 h-fit">
            <h2 className="text-3xl md:text-5xl font-serif italic font-light mb-6">The Arsenal</h2>
            <p className="text-muted-foreground font-light leading-relaxed">
              I don't just deliver files. I deliver outcomes. Every service is designed to solve a specific problem in your growth funnel.
            </p>
          </div>

          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-100px" }}
            className="flex flex-col"
          >
            {services.map((service, index) => (
              <motion.div
                key={service.id}
                variants={item}
                className={`group flex flex-col sm:flex-row sm:items-baseline gap-4 sm:gap-8 py-8 ${
                  index !== services.length - 1 ? "border-b border-border/50" : ""
                }`}
              >
                <span className="text-primary/50 font-mono text-sm">{service.id}</span>
                <div className="flex-1">
                  <h3 className="text-2xl font-serif mb-2 group-hover:text-primary transition-colors duration-300">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground font-light text-lg">
                    {service.outcome}
                  </p>
                </div>
                <ArrowRight className="hidden sm:block w-5 h-5 text-muted-foreground opacity-0 group-hover:opacity-100 group-hover:text-primary -translate-x-4 group-hover:translate-x-0 transition-all duration-300" />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}