import { motion } from "framer-motion";

export function About() {
  return (
    <section id="about" className="py-32 bg-background relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <h2 className="text-sm uppercase tracking-[0.2em] text-primary font-medium mb-12 flex items-center gap-4">
              <div className="w-12 h-[1px] bg-primary" />
              The Director
            </h2>

            <div className="prose prose-invert prose-lg md:prose-xl max-w-none text-muted-foreground font-light leading-relaxed">
              <p className="text-foreground font-serif text-3xl md:text-4xl leading-snug mb-8">
                I don't believe in "content." I believe in <span className="italic text-primary">cinema</span>. Every reel, every thumbnail, every script is a frame in the story of your brand.
              </p>
              
              <p className="mb-6">
                For the past five years, I've lived in the intersection of algorithms and art. Most agencies try to hack the system with volume. I approach it like a director: setting the mood, controlling the pacing, and delivering a payoff that makes the viewer stay.
              </p>
              
              <p className="mb-12">
                Whether I'm cutting a 20-minute documentary essay or writing a 60-second hook, the goal is the same: absolute retention through undeniable craft. I work directly with creators and founders who understand that in a world of endless noise, the only way to be heard is to be unforgettable.
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pt-12 border-t border-border/50">
              {[
                { label: "Focus", value: "Strategy & Edit" },
                { label: "Based", value: "Remote / Global" },
                { label: "Style", value: "Cinematic" },
                { label: "Tools", value: "Premiere, After Effects" },
              ].map((stat, i) => (
                <div key={i}>
                  <div className="text-xs uppercase tracking-widest text-muted-foreground mb-2">{stat.label}</div>
                  <div className="text-foreground font-medium">{stat.value}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}