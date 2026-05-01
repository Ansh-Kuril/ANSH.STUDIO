import { motion } from "framer-motion";
import { MessageCircle, Instagram } from "lucide-react";

export function Contact() {
  return (
    <section
      id="contact"
      className="py-24 md:py-32 bg-card border-t border-border"
    >
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl mx-auto text-center"
        >
          <span className="text-xs uppercase tracking-widest text-primary mb-4 block">
            Contact
          </span>
          <h2 className="text-3xl md:text-5xl font-semibold tracking-tight mb-5">
            Let's Connect
          </h2>
          <p className="text-base md:text-lg text-muted-foreground font-light mb-10 max-w-md mx-auto">
            Got a project in mind? Send a message — I usually reply within a few hours.
          </p>

          <div className="flex flex-col items-center gap-3 max-w-sm mx-auto">
            <a
              href="https://wa.me/917039269881"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-center gap-3 w-full px-6 py-4 bg-primary text-primary-foreground rounded-full text-base font-medium transition-all duration-300 hover:scale-[1.05] hover:shadow-[0_0_32px_-6px_hsl(var(--primary)/0.7)] hover:brightness-110 active:scale-[0.97]"
            >
              <MessageCircle className="w-5 h-5" />
              Chat on WhatsApp
            </a>

            <a
              href="https://www.instagram.com/anshhh.kuril"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-center gap-3 w-full px-6 py-4 bg-background text-foreground border border-border rounded-full text-base font-medium transition-all duration-300 hover:scale-[1.05] hover:border-primary/50 active:scale-[0.97]"
            >
              <Instagram className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
              Instagram
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
