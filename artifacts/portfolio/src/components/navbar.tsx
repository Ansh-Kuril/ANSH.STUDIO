import { useState } from "react";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";

const links = [
  { name: "Work", href: "#work" },
  { name: "About", href: "#about" },
  { name: "Contact", href: "#contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 50);
  });

  return (
    <motion.header
      className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-300 ${
        scrolled
          ? "bg-background/80 backdrop-blur-md border-b border-border"
          : "bg-transparent"
      }`}
      initial={{ y: -60 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div className="container mx-auto px-6 h-16 flex items-center justify-between">
        <a
          href="#home"
          className="group flex flex-col leading-none transition-opacity duration-300 hover:opacity-70"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
        >
          <motion.span
            className="font-semibold text-foreground text-sm tracking-[0.28em] uppercase"
            initial={{ letterSpacing: "0.44em" }}
            animate={{ letterSpacing: "0.28em" }}
            transition={{ duration: 0.55, ease: "easeOut", delay: 0.65 }}
          >
            ANSH<span className="text-primary mx-[0.12em]">·</span>STUDIO
          </motion.span>
          <span className="text-[9px] font-light text-muted-foreground tracking-[0.14em] mt-0.5 hidden sm:block">
            Built into your growth.
          </span>
        </a>

        <nav className="flex items-center gap-6 sm:gap-8">
          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              {link.name}
            </a>
          ))}
        </nav>
      </div>
    </motion.header>
  );
}
