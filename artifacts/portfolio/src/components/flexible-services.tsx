import { motion } from "framer-motion";

export function FlexibleServices() {
  return (
    <section className="py-20 md:py-28 bg-background border-t border-border">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="max-w-2xl mx-auto text-center"
        >
          <span className="text-xs uppercase tracking-widest text-primary mb-4 block">
            Services
          </span>
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight mb-5">
            Flexible Services
          </h2>
          <p className="text-base md:text-lg text-muted-foreground font-light leading-relaxed">
            Need just editing, thumbnails, or full content support?
            <br className="hidden sm:block" />
            Our studio adapts to your requirements — no unnecessary commitments.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
