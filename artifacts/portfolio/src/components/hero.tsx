import { motion } from "framer-motion";

export function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-[100dvh] flex items-center justify-center px-6 pt-24 pb-16"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-3xl text-center flex flex-col items-center gap-6"
      >
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight leading-[1.1] text-foreground">
          Where strategy meets execution.
        </h1>
        <p className="text-base sm:text-lg md:text-xl text-muted-foreground font-light max-w-2xl leading-relaxed">
          I help brands and creators grow through high-performing content, video editing, and social media strategy.
        </p>
      </motion.div>
    </section>
  );
}
