import { useState } from "react";
import { motion, type Variants } from "framer-motion";
import { ArrowUpRight, Youtube, MessageCircle, FileText } from "lucide-react";
import { SiGoogledrive } from "react-icons/si";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

type Platform = "drive" | "youtube" | "internal" | "whatsapp";

const PlatformIcon = ({ platform, className = "w-4 h-4" }: { platform: Platform; className?: string }) => {
  if (platform === "drive") return <SiGoogledrive className={className} />;
  if (platform === "youtube") return <Youtube className={className} />;
  if (platform === "whatsapp") return <MessageCircle className={className} />;
  return <FileText className={className} />;
};

type WorkItem = {
  title: string;
  category: string;
  subtitle: string;
  cta: string;
  href?: string;
  image: string;
  video: string;
  colSpan: string;
  platform: Platform;
  external?: boolean;
  internal?: boolean;
  modal?: boolean;
};

const workItems: WorkItem[] = [
  {
    title: "Thumbnails",
    category: "Design",
    subtitle: "Explore high-converting YouTube thumbnails",
    cta: "View Thumbnail Work",
    href: "https://drive.google.com/drive/folders/1tAxTBwNTk66qseNwzyAWQ15OVGHpZUB-?usp=sharing",
    image: "/images/work-thumbnails.png",
    video: "/videos/work-thumbnails.mp4",
    colSpan: "md:col-span-2",
    platform: "drive",
    external: true,
  },
  {
    title: "Long-form Video Editing",
    category: "Post-Production",
    subtitle: "Full-length edited videos with storytelling & retention focus",
    cta: "View Long Form Edits",
    href: "https://www.youtube.com/@TheOctoberCouple2010/videos",
    image: "/images/work-longform.png",
    video: "/videos/work-longform.mp4",
    colSpan: "md:col-span-1",
    platform: "youtube",
    external: true,
  },
  {
    title: "Short-form Content",
    category: "Reels / Shorts",
    subtitle: "Hook-driven shorts engineered for retention",
    cta: "View Short Form Content",
    image: "/images/work-shortform.png",
    video: "/videos/work-shortform.mp4",
    colSpan: "md:col-span-1",
    platform: "youtube",
    modal: true,
  },
  {
    title: "Social Media Management",
    category: "Client YouTube Channel",
    subtitle: "Client Channel – Content, Editing & Growth Strategy",
    cta: "Visit Client Channel",
    href: "https://www.youtube.com/@TheOctoberCouple2010",
    image: "/images/work-social.png",
    video: "/videos/work-social.mp4",
    colSpan: "md:col-span-2",
    platform: "youtube",
    external: true,
  },
  {
    title: "Script Writing",
    category: "Content Writing Samples",
    subtitle: "Captions, hooks and page copy for creators",
    cta: "View Writing Samples",
    href: "#writing-samples",
    image: "/images/work-script.png",
    video: "/videos/work-script.mp4",
    colSpan: "md:col-span-2",
    platform: "internal",
    internal: true,
  },
  {
    title: "Video Shooting",
    category: "Production",
    subtitle: "Handled via trusted collaborators",
    cta: "Get Samples on WhatsApp",
    href: "https://wa.me/917039269881?text=Hi%20I%20saw%20your%20portfolio%20and%20want%20to%20see%20sample%20work",
    image: "/images/work-longform.png",
    video: "/videos/work-shoot.mp4",
    colSpan: "md:col-span-1",
    platform: "whatsapp",
    external: true,
  },
];

const container: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.08 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

export function WorkGrid() {
  const [shortFormOpen, setShortFormOpen] = useState(false);

  return (
    <section id="work" className="py-24 md:py-32 bg-background relative">
      <div className="container mx-auto px-6">
        <div className="mb-12 md:mb-16 text-center">
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight mb-3">
            Selected Work
          </h2>
          <p className="text-muted-foreground font-light max-w-lg mx-auto">
            Selected work from our creative workflow. Explore the tiles to view editing, strategy, and content samples.
          </p>
        </div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-5 auto-rows-[360px] md:auto-rows-[420px]"
        >
          {workItems.map((work, index) => {
            const isExternal = !!work.external;
            const isModal = !!work.modal;

            const cardClasses = `${work.colSpan} group relative overflow-hidden rounded-lg bg-card border border-border transition-all duration-300 hover:border-primary/50 hover:shadow-[0_0_0_1px_hsl(var(--primary)/0.25),0_20px_40px_-20px_hsl(var(--primary)/0.3)] hover:-translate-y-0.5 cursor-pointer`;

            const inner = (
              <>
                <video
                  src={work.video}
                  poster={work.image}
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  aria-hidden="true"
                  className="absolute inset-0 w-full h-full object-cover transition-all duration-500 group-hover:scale-[1.05] group-hover:brightness-110"
                />
                <div className="absolute inset-0 bg-black/55" />
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/40 to-transparent" />

                <div className="absolute inset-0 p-6 md:p-7 flex flex-col justify-end gap-3 z-10">
                  <div>
                    <span className="text-xs uppercase tracking-widest text-primary mb-1.5 block">
                      {work.category}
                    </span>
                    <h3 className="text-xl md:text-2xl font-semibold text-foreground flex items-center justify-between gap-3">
                      {work.title}
                      <ArrowUpRight className="w-5 h-5 text-foreground opacity-0 group-hover:opacity-100 -translate-x-1 group-hover:translate-x-0 transition-all duration-300 shrink-0" />
                    </h3>
                    <p className="mt-2 text-sm text-muted-foreground font-light max-w-md leading-relaxed">
                      {work.subtitle}
                    </p>
                  </div>

                  <div className="inline-flex w-fit items-center gap-2 px-4 py-2 rounded-full bg-primary text-primary-foreground text-sm font-medium transition-all duration-300 group-hover:scale-[1.03] group-hover:shadow-[0_0_24px_-4px_hsl(var(--primary)/0.7)]">
                    <PlatformIcon platform={work.platform} />
                    <span>{work.cta}</span>
                  </div>
                </div>
              </>
            );

            return (
              <motion.div key={index} variants={item} className={cardClasses}>
                {isModal ? (
                  <button
                    type="button"
                    onClick={() => setShortFormOpen(true)}
                    className="block w-full h-full text-left"
                    aria-label={work.cta}
                  >
                    {inner}
                  </button>
                ) : (
                  <a
                    href={work.href}
                    {...(isExternal
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                    className="block w-full h-full"
                    aria-label={work.cta}
                  >
                    {inner}
                  </a>
                )}
              </motion.div>
            );
          })}
        </motion.div>
      </div>

      <Dialog open={shortFormOpen} onOpenChange={setShortFormOpen}>
        <DialogContent className="sm:max-w-lg bg-card border-border">
          <DialogHeader>
            <DialogTitle className="text-2xl font-semibold tracking-tight">
              Short Form Content
            </DialogTitle>
            <DialogDescription className="text-muted-foreground">
              Choose where you'd like to view the work.
            </DialogDescription>
          </DialogHeader>

          <div className="grid gap-3 mt-4">
            <a
              href="https://www.youtube.com/@TheOctoberCouple2010/shorts"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-start gap-4 p-4 rounded-lg border border-border bg-background hover:border-primary/50 hover:bg-background/60 transition-all duration-300"
            >
              <div className="flex items-center justify-center w-11 h-11 rounded-full bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300 shrink-0">
                <Youtube className="w-5 h-5" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <div className="text-base font-medium text-foreground">
                    Watch on YouTube
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                </div>
                <div className="text-sm text-muted-foreground font-light mt-0.5">
                  See real published Shorts performance
                </div>
              </div>
            </a>

            <a
              href="https://drive.google.com/drive/folders/1aZ0k9F_kiMvIiHjscSD3S23pGRF8YTkP?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-start gap-4 p-4 rounded-lg border border-border bg-background hover:border-primary/50 hover:bg-background/60 transition-all duration-300"
            >
              <div className="flex items-center justify-center w-11 h-11 rounded-full bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300 shrink-0">
                <SiGoogledrive className="w-5 h-5" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <div className="text-base font-medium text-foreground">
                    View Raw Work (Drive)
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                </div>
                <div className="text-sm text-muted-foreground font-light mt-0.5">
                  Browse edited samples & variations
                </div>
              </div>
            </a>
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
}
