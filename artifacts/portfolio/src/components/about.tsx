import { motion } from "framer-motion";

export function About() {
  return (
    <section
      id="about"
      className="py-24 md:py-32 bg-background border-t border-border"
    >
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="max-w-3xl mx-auto text-center"
        >
          <span className="text-xs uppercase tracking-widest text-primary mb-4 block">
            About
          </span>
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight mb-8">
            A creative studio, built for growth.
          </h2>

          <div className="space-y-5 text-base md:text-lg text-muted-foreground font-light leading-relaxed">
            <p>
              We're a boutique creative studio working directly with creators
              and brands — no unnecessary layers, no hand-offs. Just a focused
              team that treats your growth like our own.
            </p>
            <p>
              Our work spans video editing, social media strategy, content
              writing, and channel growth. We help you turn raw ideas into
              content that actually gets watched, shared, and remembered.
            </p>
            <p>
              If you're looking for a studio that's as invested in your results
              as you are, you're in the right place.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
