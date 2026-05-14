import { MessageCircle } from "lucide-react";
import { useRef } from "react";
import { useScroll, useTransform, motion } from "framer-motion";

const WHATSAPP_URL =
  "https://wa.me/917039269881?text=Hi%20I%20saw%20your%20portfolio%20and%20want%20to%20discuss%20a%20project";

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "8%"]);

  return (
    <section
      ref={ref}
      id="home"
      className="hero-section relative min-h-[100dvh] flex items-center justify-center px-6 pt-24 pb-16 overflow-hidden"
    >
      <motion.div className="hero-bg" aria-hidden="true" style={{ y: bgY }} />
      <div className="hero-grain" aria-hidden="true" />

      <div className="hero-float relative z-10 max-w-3xl text-center flex flex-col items-center gap-8">
        <h1 className="hero-headline text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight leading-[1.1] text-foreground">
          Where strategy meets execution.
        </h1>
        <p className="hero-subtext text-base sm:text-lg md:text-xl text-muted-foreground font-light max-w-2xl leading-relaxed">
          We help brands and creators grow through high-performing content, video editing, and social media strategy.
        </p>

        <div className="hero-cta opacity-0 animate-[heroFadeUp_1.1s_cubic-bezier(0.16,1,0.3,1)_1s_forwards]">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-primary text-primary-foreground text-base font-semibold shadow-[0_0_32px_-6px_hsl(var(--primary)/0.6)] transition-all duration-300 hover:scale-[1.05] hover:shadow-[0_0_48px_-6px_hsl(var(--primary)/0.85)] hover:brightness-110 active:scale-[0.97]"
          >
            <MessageCircle className="w-5 h-5" />
            Start a Conversation
          </a>
        </div>
      </div>
    </section>
  );
}
