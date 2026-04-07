import { Bug, FileText, MessageSquare, Palette, Rocket } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { motion } from "motion/react";

interface Differentiator {
  number: string;
  icon: LucideIcon;
  title: string;
  description: string;
  badge: "Available Now" | "Coming Soon";
  iconColor: string;
  iconBg: string;
}

const DIFFERENTIATORS: Differentiator[] = [
  {
    number: "01",
    icon: Rocket,
    title: "1-Click Deploy to Live URL",
    description:
      "Every app you build gets instantly deployed to a live URL with SSL, CDN, and global edge delivery. No DevOps. No config. Just click.",
    badge: "Available Now",
    iconColor: "oklch(0.82 0.18 195)",
    iconBg: "oklch(0.82 0.18 195 / 0.12)",
  },
  {
    number: "02",
    icon: Bug,
    title: "AI Debugging Assistant",
    description:
      "When something breaks, our AI doesn't just show you the error \u2014 it explains what went wrong, why it happened, and fixes it automatically.",
    badge: "Available Now",
    iconColor: "oklch(0.55 0.22 255)",
    iconBg: "oklch(0.55 0.22 255 / 0.12)",
  },
  {
    number: "03",
    icon: FileText,
    title: "Auto Documentation Generator",
    description:
      "BuildAI automatically writes API docs, README files, and inline code comments so your project is always documented without any extra effort.",
    badge: "Coming Soon",
    iconColor: "oklch(0.52 0.28 285)",
    iconBg: "oklch(0.52 0.28 285 / 0.12)",
  },
  {
    number: "04",
    icon: MessageSquare,
    title: "Chat-to-Code Builder",
    description:
      "Like ChatGPT but for building apps. Have a conversation, iterate on your design, and watch your app evolve in real-time through natural dialogue.",
    badge: "Available Now",
    iconColor: "oklch(0.82 0.18 195)",
    iconBg: "oklch(0.82 0.18 195 / 0.12)",
  },
  {
    number: "05",
    icon: Palette,
    title: "Design \u2192 Code (Figma-style)",
    description:
      "Upload a screenshot or sketch of your design, and BuildAI converts it into pixel-perfect, production-ready React components instantly.",
    badge: "Coming Soon",
    iconColor: "oklch(0.72 0.18 165)",
    iconBg: "oklch(0.72 0.18 165 / 0.12)",
  },
];

export function DifferentiatorsSection() {
  return (
    <section id="differentiators" className="py-24 px-4 relative">
      <div className="absolute inset-0 gradient-mesh-1 pointer-events-none" />
      <div className="max-w-5xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-sm font-semibold text-neon-cyan neon-label uppercase tracking-widest mb-3">
            Differentiated
          </p>
          <h2 className="font-display font-bold text-4xl sm:text-5xl text-foreground mb-4">
            Not just <span className="gradient-text">another AI builder</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            BuildAI goes beyond generating code \u2014 it&apos;s a full
            development platform built for real-world apps.
          </p>
        </motion.div>

        {/* Differentiators: vertical premium cards */}
        <div className="flex flex-col gap-4">
          {DIFFERENTIATORS.map((item, i) => (
            <motion.div
              key={item.number}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="premium-card glass-card rounded-2xl p-7 relative overflow-hidden"
              style={{
                borderColor: `${item.iconColor}18`,
                background: `radial-gradient(ellipse 40% 100% at 0% 50%, ${item.iconColor}08, transparent), oklch(0.11 0.016 240 / 0.65)`,
              }}
              data-ocid={`differentiators.item.${i + 1}`}
            >
              {/* Left accent bar */}
              <div
                className="absolute top-0 left-0 bottom-0 w-[3px] rounded-l-2xl"
                style={{ background: item.iconColor }}
              />
              <div className="flex items-start gap-6 pl-3">
                {/* Number + icon */}
                <div className="flex flex-col items-center gap-3 shrink-0">
                  <span
                    className="font-display font-black text-5xl leading-none select-none"
                    style={{ color: item.iconColor, opacity: 0.15 }}
                  >
                    {item.number}
                  </span>
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center"
                    style={{
                      background: item.iconBg,
                      border: `1px solid ${item.iconColor}30`,
                      boxShadow: `0 0 16px ${item.iconBg}`,
                    }}
                  >
                    <item.icon
                      className="w-5 h-5"
                      style={{ color: item.iconColor }}
                    />
                  </div>
                </div>
                {/* Content */}
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3 flex-wrap">
                    <h3 className="font-display font-bold text-xl text-foreground">
                      {item.title}
                    </h3>
                    <span
                      className={`text-xs font-semibold px-3 py-1 rounded-full ${
                        item.badge === "Available Now"
                          ? "bg-[oklch(0.72_0.20_160/0.15)] text-[oklch(0.75_0.20_160)] border border-[oklch(0.72_0.20_160/0.3)]"
                          : "bg-[oklch(0.75_0.22_55/0.12)] text-[oklch(0.75_0.22_55)] border border-[oklch(0.75_0.22_55/0.3)]"
                      }`}
                    >
                      {item.badge}
                    </span>
                  </div>
                  <p className="text-muted-foreground leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
