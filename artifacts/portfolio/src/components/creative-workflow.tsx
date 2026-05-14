import { motion, type Variants } from "framer-motion";
import { SiNotion, SiGoogledrive } from "react-icons/si";

type ToolBadge = { kind: "badge"; text: string; color: string };
type ToolIcon = { kind: "icon"; color: string };

type Tool = {
  name: string;
  category: string;
  display: ToolBadge | ToolIcon;
};

const tools: Tool[] = [
  { name: "Premiere Pro",  category: "Video",      display: { kind: "badge", text: "Pr", color: "#9999FF" } },
  { name: "After Effects", category: "Motion",     display: { kind: "badge", text: "Ae", color: "#9999FF" } },
  { name: "CapCut Pro",    category: "Short-form", display: { kind: "badge", text: "CC", color: "#e0e0e0" } },
  { name: "Notion",        category: "Strategy",   display: { kind: "icon",  color: "#ffffff" } },
  { name: "Google Drive",  category: "Workflow",   display: { kind: "icon",  color: "#4285F4" } },
];

function ToolIcon({ tool }: { tool: Tool }) {
  const { display } = tool;
  const color = display.color;
  const bg = `${color}12`;
  const ring = `0 0 0 1px ${color}20`;

  return (
    <div
      className="w-12 h-12 flex items-center justify-center rounded-lg transition-all duration-300 group-hover:scale-110"
      style={{ background: bg, boxShadow: ring }}
    >
      {display.kind === "badge" ? (
        <span className="text-sm font-bold tracking-tight" style={{ color }}>
          {display.text}
        </span>
      ) : tool.name === "Notion" ? (
        <SiNotion className="w-6 h-6" style={{ color }} />
      ) : (
        <SiGoogledrive className="w-6 h-6" style={{ color }} />
      )}
    </div>
  );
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
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="mb-12 md:mb-16 text-center"
        >
          <span className="text-xs uppercase tracking-widest text-primary mb-4 block">
            Workflow
          </span>
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight mb-3">
            Creative Workflow
          </h2>
          <p className="text-muted-foreground font-light max-w-md mx-auto">
            Professional tools powering our editing and content systems.
          </p>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          className="flex flex-wrap justify-center gap-4 md:gap-5 max-w-3xl mx-auto"
        >
          {tools.map((tool) => (
            <motion.div
              key={tool.name}
              variants={card}
              className="group flex flex-col items-center gap-3 w-[136px] md:w-[152px] p-5 md:p-6 rounded-xl border border-border bg-card/60 backdrop-blur-sm transition-all duration-300 hover:-translate-y-[5px] hover:scale-[1.03] hover:border-primary/40 hover:shadow-[0_8px_32px_-8px_hsl(var(--primary)/0.28)] cursor-default"
            >
              <ToolIcon tool={tool} />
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
