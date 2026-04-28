import { motion } from "framer-motion";
import { MessageCircle, Mail, Instagram, ArrowUpRight } from "lucide-react";

export function Contact() {
  return (
    <section id="contact" className="py-32 bg-card relative border-t border-border">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-4xl mx-auto text-center"
        >
          <h2 className="text-4xl md:text-7xl font-serif italic font-light mb-8">
            Ready to roll?
          </h2>
          <p className="text-xl text-muted-foreground font-light mb-16 max-w-2xl mx-auto">
            I take on a limited number of projects per quarter to ensure every frame gets the attention it deserves. Let's discuss your next move.
          </p>

          <div className="flex flex-col md:flex-row items-center justify-center gap-6">
            <a
              href="https://wa.me/"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-center gap-3 w-full md:w-auto px-8 py-4 bg-primary text-primary-foreground rounded-full text-lg font-medium hover:bg-primary/90 transition-all duration-300"
            >
              <MessageCircle className="w-5 h-5" />
              Chat on WhatsApp
            </a>
            
            <a
              href="mailto:hello@example.com"
              className="group flex items-center justify-center gap-2 w-full md:w-auto px-8 py-4 bg-background text-foreground border border-border rounded-full text-lg font-medium hover:border-primary/50 transition-all duration-300"
            >
              <Mail className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
              Email Me
            </a>
            
            <a
              href="https://instagram.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-center w-full md:w-auto p-4 bg-background text-foreground border border-border rounded-full hover:border-primary/50 transition-all duration-300"
              aria-label="Instagram"
            >
              <Instagram className="w-6 h-6 text-muted-foreground group-hover:text-primary transition-colors" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}