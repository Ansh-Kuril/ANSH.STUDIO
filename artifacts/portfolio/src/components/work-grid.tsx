import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";

const workItems = [
  {
    title: "Thumbnails",
    category: "Design",
    href: "https://drive.google.com/",
    image: "/images/work-thumbnails.png",
    colSpan: "md:col-span-2",
  },
  {
    title: "Long-form Video Editing",
    category: "Post-Production",
    href: "https://drive.google.com/",
    image: "/images/work-longform.png",
    colSpan: "md:col-span-1",
  },
  {
    title: "Short-form Content",
    category: "Reels / Shorts",
    href: "https://drive.google.com/",
    image: "/images/work-shortform.png",
    colSpan: "md:col-span-1",
  },
  {
    title: "Social Media Management",
    category: "Strategy",
    href: "https://youtube.com/",
    image: "/images/work-social.png",
    colSpan: "md:col-span-2",
  },
  {
    title: "Script Writing",
    category: "Copywriting",
    href: "https://instagram.com/",
    image: "/images/work-script.png",
    colSpan: "md:col-span-2",
  },
  {
    title: "Video Shooting",
    category: "Production",
    href: "#",
    image: "/images/work-longform.png", // Reusing image with an overlay
    colSpan: "md:col-span-1",
    comingSoon: true,
  },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } },
};

export function WorkGrid() {
  return (
    <section id="work" className="py-32 bg-background relative">
      <div className="container mx-auto px-6">
        <div className="mb-16 md:mb-24">
          <h2 className="text-3xl md:text-5xl font-serif italic font-light mb-4">Selected Works</h2>
          <p className="text-muted-foreground font-light max-w-md">
            A curated selection of projects spanning strategy, editing, and content creation.
          </p>
        </div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 auto-rows-[300px] md:auto-rows-[400px]"
        >
          {workItems.map((work, index) => {
            const isClickable = !work.comingSoon;
            const CardWrapper = isClickable ? 'a' : 'div';

            return (
              <motion.div key={index} variants={item} className={`${work.colSpan} relative group overflow-hidden rounded-sm bg-card border border-border/50`}>
                <CardWrapper
                  href={isClickable ? work.href : undefined}
                  target={isClickable ? "_blank" : undefined}
                  rel={isClickable ? "noopener noreferrer" : undefined}
                  className="block w-full h-full"
                >
                  <img
                    src={work.image}
                    alt={work.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 filter grayscale-[30%] group-hover:grayscale-0"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent opacity-80 group-hover:opacity-60 transition-opacity duration-500" />
                  
                  <div className="absolute inset-0 p-8 flex flex-col justify-end">
                    <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                      <span className="text-xs uppercase tracking-widest text-primary/80 mb-2 block">
                        {work.category}
                      </span>
                      <h3 className="text-2xl font-serif text-foreground flex items-center justify-between">
                        {work.title}
                        {isClickable && (
                          <ExternalLink className="w-5 h-5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-primary" />
                        )}
                      </h3>
                    </div>
                  </div>

                  {work.comingSoon && (
                    <div className="absolute inset-0 backdrop-blur-sm bg-background/50 flex items-center justify-center">
                      <span className="px-4 py-2 border border-primary/30 text-primary text-sm tracking-widest uppercase bg-background/80 rounded-full">
                        Coming Soon
                      </span>
                    </div>
                  )}
                </CardWrapper>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}