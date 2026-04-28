import { motion } from "framer-motion";
import { ArrowDownRight } from "lucide-react";

export function Hero() {
  return (
    <section className="relative min-h-[100dvh] flex items-center justify-center pt-20 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px] opacity-50 mix-blend-screen" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-primary/5 rounded-full blur-[100px] opacity-30 mix-blend-screen" />
      </div>

      <div className="container relative z-10 px-6 grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col gap-6"
        >
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="flex items-center gap-3"
          >
            <div className="w-12 h-[1px] bg-primary" />
            <span className="text-sm uppercase tracking-[0.2em] text-primary font-medium">Creative Director</span>
          </motion.div>

          <h1 className="text-5xl md:text-7xl font-serif font-light leading-[1.1] tracking-tight">
            Where strategy <br />
            <span className="italic text-primary">meets execution.</span>
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground max-w-lg leading-relaxed font-light">
            I help brands and creators grow through high-performing content, video editing, and social media strategy.
          </p>

          <div className="flex items-center gap-4 mt-4">
            <a
              href="#work"
              className="group flex items-center gap-2 bg-foreground text-background px-6 py-3 rounded-full font-medium hover:bg-primary transition-colors duration-300"
            >
              View My Work
              <ArrowDownRight className="w-4 h-4 group-hover:translate-x-1 group-hover:translate-y-1 transition-transform" />
            </a>
            <a
              href="#contact"
              className="px-6 py-3 rounded-full font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Contact Me
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="relative h-[600px] w-full max-w-md mx-auto hidden md:block"
        >
          <div className="absolute inset-0 bg-gradient-to-tr from-background via-transparent to-transparent z-10" />
          <img
            src="/images/portrait.png"
            alt="Portrait"
            className="w-full h-full object-cover rounded-sm filter contrast-125 saturate-50"
          />
          <div className="absolute -inset-1 border border-primary/20 rounded-sm translate-x-4 translate-y-4 -z-10" />
        </motion.div>
      </div>
    </section>
  );
}