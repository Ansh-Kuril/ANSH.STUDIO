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
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl mx-auto text-center"
        >
          <span className="text-xs uppercase tracking-widest text-primary mb-4 block">
            About
          </span>
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight mb-8">
            A personal brand, not an agency.
          </h2>

          <div className="space-y-5 text-base md:text-lg text-muted-foreground font-light leading-relaxed">
            <p>
              I'm a freelance social media strategist and video editor. I work
              directly with creators and brands — no account managers, no
              hand-offs. Just one person who cares about your work.
            </p>
            <p>
              My focus is simple: video editing, social media strategy, content
              writing, and growth. I help you turn raw ideas into content that
              actually gets watched, shared, and remembered.
            </p>
            <p>
              If you're looking for someone who treats your channel like their
              own, you're in the right place.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
