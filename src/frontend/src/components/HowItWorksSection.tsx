import { Cpu, Globe, MessageSquare } from "lucide-react";
import { motion } from "motion/react";

const STEPS = [
  {
    number: "01",
    icon: MessageSquare,
    title: "Describe your idea",
    description:
      "Write a plain-English description of the app you want to build. The more detail you provide, the better the result.",
    color: "oklch(0.82 0.18 195)",
  },
  {
    number: "02",
    icon: Cpu,
    title: "AI builds it",
    description:
      "Our AI agents analyze your requirements, design the architecture, write production code, and configure all integrations automatically.",
    color: "oklch(0.55 0.22 255)",
  },
  {
    number: "03",
    icon: Globe,
    title: "Deploy instantly",
    description:
      "Your app is deployed to a global edge network in seconds. Get a live URL, custom domain, and SSL certificate included.",
    color: "oklch(0.52 0.28 285)",
  },
];

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="py-24 px-4 relative">
      <div className="absolute inset-0 bg-[oklch(0.52_0.28_285/0.03)] pointer-events-none" />
      <div className="max-w-3xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <p className="text-sm font-semibold text-neon-cyan neon-label uppercase tracking-widest mb-3">
            How It Works
          </p>
          <h2 className="font-display font-bold text-4xl sm:text-5xl text-foreground mb-4">
            From idea to app in{" "}
            <span className="gradient-text">three steps</span>
          </h2>
        </motion.div>

        {/* Vertical timeline */}
        <div className="relative">
          {/* Animated vertical connector line */}
          <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-0.5 overflow-hidden">
            <motion.div
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 1.5, ease: "easeInOut" }}
              style={{
                transformOrigin: "top",
                height: "100%",
                width: "100%",
                background:
                  "linear-gradient(to bottom, oklch(0.55 0.22 255 / 0.6), oklch(0.52 0.28 285 / 0.4) 50%, transparent)",
              }}
            />
          </div>

          {/* Steps */}
          <div className="flex flex-col gap-16">
            {STEPS.map((step, i) => {
              const isRight = i % 2 === 0;
              return (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, x: isRight ? -40 : 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.55, delay: i * 0.12 }}
                  className="relative flex items-center"
                >
                  {/* Desktop alternating layout */}
                  <div
                    className={`hidden md:flex w-full items-center gap-8 ${
                      isRight ? "flex-row" : "flex-row-reverse"
                    }`}
                  >
                    {/* Content card */}
                    <div className="flex-1">
                      <div
                        className="glass-card rounded-2xl p-7 relative overflow-hidden"
                        style={{ borderColor: `${step.color}25` }}
                      >
                        {/* left accent */}
                        <div
                          className="absolute top-0 left-0 bottom-0 w-[2px] rounded-l-2xl"
                          style={{ background: step.color }}
                        />
                        <div className="pl-3">
                          <span
                            className="text-xs font-bold uppercase tracking-widest mb-2 block"
                            style={{ color: step.color }}
                          >
                            Step {i + 1}
                          </span>
                          <h3 className="font-display font-bold text-xl text-foreground mb-3">
                            {step.title}
                          </h3>
                          <p className="text-muted-foreground leading-relaxed">
                            {step.description}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Center node */}
                    <div className="shrink-0 relative z-10">
                      <div
                        className="w-16 h-16 rounded-full flex items-center justify-center relative"
                        style={{
                          background: `radial-gradient(circle, ${step.color}20, ${step.color}08)`,
                          border: `2px solid ${step.color}50`,
                          boxShadow: `0 0 30px ${step.color}30, 0 0 60px ${step.color}10`,
                        }}
                      >
                        {/* Pulsing ring */}
                        <div
                          className="absolute inset-0 rounded-full animate-energy-pulse"
                          style={{
                            border: `1px solid ${step.color}30`,
                            transform: "scale(1.3)",
                          }}
                        />
                        <step.icon
                          className="w-7 h-7"
                          style={{ color: step.color }}
                        />
                        <span
                          className="absolute -top-2 -right-2 w-6 h-6 rounded-full text-[10px] font-bold flex items-center justify-center text-white"
                          style={{ background: step.color }}
                        >
                          {i + 1}
                        </span>
                      </div>
                    </div>

                    {/* Empty spacer for alternating */}
                    <div className="flex-1" />
                  </div>

                  {/* Mobile layout: single column */}
                  <div className="md:hidden flex items-start gap-5 w-full">
                    <div className="shrink-0 relative z-10 mt-1">
                      <div
                        className="w-14 h-14 rounded-full flex items-center justify-center"
                        style={{
                          background: `radial-gradient(circle, ${step.color}20, ${step.color}08)`,
                          border: `2px solid ${step.color}40`,
                          boxShadow: `0 0 20px ${step.color}25`,
                        }}
                      >
                        <step.icon
                          className="w-6 h-6"
                          style={{ color: step.color }}
                        />
                        <span
                          className="absolute -top-1 -right-1 w-5 h-5 rounded-full text-[9px] font-bold flex items-center justify-center text-white"
                          style={{ background: step.color }}
                        >
                          {i + 1}
                        </span>
                      </div>
                    </div>
                    <div className="flex-1">
                      <h3 className="font-display font-bold text-lg text-foreground mb-2">
                        {step.title}
                      </h3>
                      <p className="text-muted-foreground text-sm leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
