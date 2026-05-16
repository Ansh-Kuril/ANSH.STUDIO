import { motion, type Variants } from "framer-motion";
import { SiNotion, SiGoogledrive } from "react-icons/si";

type ToolBadge = { kind: "badge"; text: string };
type ToolSi = { kind: "notion" | "drive" };

type Tool = {
  name: string;
  category: string;
  display: ToolBadge | ToolSi;
};

const tools: Tool[] = [
  { name: "Premiere Pro",  category: "Video",      display: { kind: "badge", text: "Pr" } },
  { name: "After Effects", category: "Motion",     display: { kind: "badge", text: "Ae" } },
  { name: "CapCut Pro",    category: "Short-form", display: { kind: "badge", text: "CC" } },
  { name: "Notion",        category: "Strategy",   display: { kind: "notion" } },
  { name: "Google Drive",  category: "Workflow",   display: { kind: "drive" } },
];

function ToolVisual({ display }: { display: Tool["display"] }) {
  if (display.kind === "badge") {
    return (
      <span className="text-sm font-bold tracking-tight text-foreground/80">
        {display.text}
      </span>
    );
  }
  if (display.kind === "notion") {
    return <SiNotion className="w-6 h-6 text-foreground/70" />;
  }
  return <SiGoogledrive className="w-6 h-6 text-foreground/70" />;
}

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const card: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } },
};

export function CreativeWorkflow() {
  return (
    <section className="py-24 md:py-32 bg-card/30 border-t border-border">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "0px" }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="mb-12 md:mb-16 text-center"
        >
          <span className="text-xs uppercase tracking-widest text-primary mb-4 block">
            Workflow
          </span>
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight mb-3">
            Creative Workflow
          </h2>
          <p className="text-muted-foreground font-light max-w-lg mx-auto">
            Professional workflows combining creative direction with modern AI-assisted systems.
          </p>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-5 max-w-4xl mx-auto [&>*:last-child]:col-span-2 sm:[&>*:last-child]:col-span-1 [&>*:last-child]:max-w-[50%] [&>*:last-child]:mx-auto [&>*:last-child]:w-full sm:[&>*:last-child]:max-w-none sm:[&>*:last-child]:mx-0"
        >
          {tools.map((tool) => (
            <motion.div
              key={tool.name}
              variants={card}
              className="group flex flex-col items-center gap-3 p-5 md:p-6 rounded-xl border border-border bg-card/60 backdrop-blur-sm transition-all duration-300 hover:-translate-y-[5px] hover:scale-[1.03] hover:border-primary/40 hover:shadow-[0_8px_32px_-8px_hsl(var(--primary)/0.28)] cursor-default"
            >
              <div className="w-12 h-12 flex items-center justify-center rounded-lg bg-white/5 border border-white/8 transition-all duration-300 group-hover:bg-white/8 group-hover:scale-110">
                <ToolVisual display={tool.display} />
              </div>
              <div className="text-center">
                <p className="text-sm font-medium text-foreground leading-tight">
                  {tool.name}
                </p>
                <p className="text-[11px] text-muted-foreground/50 mt-0.5 tracking-wide">
                  {tool.category}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          className="mt-16 text-center text-xs text-muted-foreground/35 font-light tracking-wider max-w-sm mx-auto leading-relaxed"
        >
          Supported by a trusted creative network for scalable production and execution.
        </motion.p>
      </div>
    </section>
  );
}
