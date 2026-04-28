import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

type WorkItem = {
  title: string;
  category: string;
  href: string;
  image: string;
  colSpan: string;
  description?: string;
  external?: boolean;
  internal?: boolean;
};

const workItems: WorkItem[] = [
  {
    title: "Thumbnails",
    category: "Design",
    href: "https://drive.google.com/",
    image: "/images/work-thumbnails.png",
    colSpan: "md:col-span-2",
    external: true,
  },
  {
    title: "Long-form Video Editing",
    category: "Post-Production",
    href: "https://drive.google.com/",
    image: "/images/work-longform.png",
    colSpan: "md:col-span-1",
    external: true,
  },
  {
    title: "Short-form Content",
    category: "Reels / Shorts",
    href: "https://drive.google.com/",
    image: "/images/work-shortform.png",
    colSpan: "md:col-span-1",
    external: true,
  },
  {
    title: "Social Media Management",
    category: "Client YouTube Channel",
    description: "Client Channel – Content, Editing & Growth Strategy",
    href: "https://www.youtube.com/@TheOctoberCouple2010",
    image: "/images/work-social.png",
    colSpan: "md:col-span-2",
    external: true,
  },
  {
    title: "Script Writing",
    category: "Content Writing Samples",
    href: "#writing-samples",
    image: "/images/work-script.png",
    colSpan: "md:col-span-2",
    internal: true,
  },
  {
    title: "Video Shooting",
    category: "Production",
    description: "Handled via trusted collaborators",
    href: "https://wa.me/917039269881?text=Hey%20I%20need%20video%20shoot%20samples",
    image: "/images/work-longform.png",
    colSpan: "md:col-span-1",
    external: true,
  },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
  },
};

export function WorkGrid() {
  return (
    <section id="work" className="py-24 md:py-32 bg-background relative">
      <div className="container mx-auto px-6">
        <div className="mb-12 md:mb-16 text-center">
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight mb-3">
            Selected Work
          </h2>
          <p className="text-muted-foreground font-light max-w-md mx-auto">
            A look at what I do. Click any tile to view samples.
          </p>
        </div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-5 auto-rows-[280px] md:auto-rows-[340px]"
        >
          {workItems.map((work, index) => {
            const isExternal = !!work.external;

            return (
              <motion.div
                key={index}
                variants={item}
                className={`${work.colSpan} group relative overflow-hidden rounded-lg bg-card border border-border transition-all duration-300 hover:border-primary/50 hover:shadow-[0_0_0_1px_hsl(var(--primary)/0.25),0_20px_40px_-20px_hsl(var(--primary)/0.25)] hover:-translate-y-0.5`}
              >
                <a
                  href={work.href}
                  {...(isExternal
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  className="block w-full h-full"
                  aria-label={work.title}
                >
                  <img
                    src={work.image}
                    alt={work.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/95 via-background/40 to-transparent" />

                  <div className="absolute inset-0 p-6 md:p-7 flex flex-col justify-end">
                    <span className="text-xs uppercase tracking-widest text-primary mb-1.5">
                      {work.category}
                    </span>
                    <h3 className="text-xl md:text-2xl font-semibold text-foreground flex items-center justify-between gap-3">
                      {work.title}
                      <ArrowUpRight className="w-5 h-5 text-foreground opacity-0 group-hover:opacity-100 -translate-x-1 group-hover:translate-x-0 transition-all duration-300 shrink-0" />
                    </h3>
                    {work.description && (
                      <p className="mt-2 text-sm text-muted-foreground font-light max-w-md">
                        {work.description}
                      </p>
                    )}
                  </div>
                </a>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
