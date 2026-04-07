import {
  BarChart2,
  BookOpen,
  Briefcase,
  CheckSquare,
  Layout,
  MessageCircle,
  Music,
  ShoppingBag,
  TrendingUp,
  User,
  Users,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";

type BuilderType = "website" | "app";

interface Template {
  name: string;
  description: string;
  gradient: string;
  glowColor: string;
  icon: LucideIcon;
  prompt: string;
  type: BuilderType;
}

const WEBSITE_TEMPLATES: Template[] = [
  {
    name: "Portfolio",
    description: "Showcase your work, skills, and contact info.",
    gradient:
      "linear-gradient(135deg, oklch(0.75 0.18 196) 0%, oklch(0.55 0.22 255) 100%)",
    glowColor: "oklch(0.75 0.18 196 / 0.35)",
    icon: User,
    prompt:
      "Build me a modern portfolio website with project showcase, skills section, and contact form",
    type: "website",
  },
  {
    name: "SaaS Landing",
    description: "Hero, features, pricing, and waitlist for your product.",
    gradient:
      "linear-gradient(135deg, oklch(0.55 0.22 255) 0%, oklch(0.52 0.28 285) 100%)",
    glowColor: "oklch(0.52 0.28 285 / 0.35)",
    icon: Layout,
    prompt:
      "Create a SaaS landing page with hero, features, pricing, and waitlist signup",
    type: "website",
  },
  {
    name: "Blog",
    description: "Article listing, categories, and reading progress.",
    gradient:
      "linear-gradient(135deg, oklch(0.52 0.28 285) 0%, oklch(0.60 0.24 345) 100%)",
    glowColor: "oklch(0.60 0.24 345 / 0.35)",
    icon: BookOpen,
    prompt:
      "Build a blog platform with article listing, categories, and reading progress",
    type: "website",
  },
  {
    name: "E-commerce",
    description: "Product grid, cart, and smooth checkout flow.",
    gradient:
      "linear-gradient(135deg, oklch(0.72 0.20 160) 0%, oklch(0.72 0.18 196) 100%)",
    glowColor: "oklch(0.72 0.20 160 / 0.35)",
    icon: ShoppingBag,
    prompt:
      "Create an e-commerce store with product grid, cart, and checkout flow",
    type: "website",
  },
  {
    name: "Dashboard",
    description: "Charts, stats cards, and interactive data tables.",
    gradient:
      "linear-gradient(135deg, oklch(0.55 0.22 255) 0%, oklch(0.45 0.24 275) 100%)",
    glowColor: "oklch(0.45 0.24 275 / 0.35)",
    icon: BarChart2,
    prompt:
      "Build an analytics dashboard with charts, stats cards, and data tables",
    type: "website",
  },
  {
    name: "Agency",
    description: "Services, portfolio, team section, and contact.",
    gradient:
      "linear-gradient(135deg, oklch(0.75 0.22 55) 0%, oklch(0.58 0.26 28) 100%)",
    glowColor: "oklch(0.75 0.22 55 / 0.35)",
    icon: Briefcase,
    prompt:
      "Create a digital agency website with services, portfolio, team, and contact",
    type: "website",
  },
];

const APP_TEMPLATES: Template[] = [
  {
    name: "Chat App",
    description: "Messenger UI with dark theme and message bubbles.",
    gradient:
      "linear-gradient(135deg, oklch(0.62 0.26 310) 0%, oklch(0.48 0.28 285) 100%)",
    glowColor: "oklch(0.62 0.26 310 / 0.35)",
    icon: MessageCircle,
    prompt:
      "Build a chat messenger app with dark theme, message bubbles and contacts list",
    type: "app",
  },
  {
    name: "Todo App",
    description: "Task manager with add, complete, delete and priority.",
    gradient:
      "linear-gradient(135deg, oklch(0.70 0.22 145) 0%, oklch(0.55 0.26 175) 100%)",
    glowColor: "oklch(0.70 0.22 145 / 0.35)",
    icon: CheckSquare,
    prompt:
      "Create a todo task manager with add, complete, delete and priority features",
    type: "app",
  },
  {
    name: "Shopping App",
    description: "Mobile store with product grid and cart system.",
    gradient:
      "linear-gradient(135deg, oklch(0.68 0.24 330) 0%, oklch(0.52 0.28 300) 100%)",
    glowColor: "oklch(0.68 0.24 330 / 0.35)",
    icon: ShoppingBag,
    prompt:
      "Create a mobile shopping store app with product grid and cart system",
    type: "app",
  },
  {
    name: "Social Feed",
    description: "Social media feed with posts, likes, and profiles.",
    gradient:
      "linear-gradient(135deg, oklch(0.60 0.28 265) 0%, oklch(0.48 0.30 295) 100%)",
    glowColor: "oklch(0.60 0.28 265 / 0.35)",
    icon: Users,
    prompt:
      "Build a social media feed app with posts, likes, and user profiles",
    type: "app",
  },
  {
    name: "Analytics",
    description: "Charts, KPIs, and real-time data visualization.",
    gradient:
      "linear-gradient(135deg, oklch(0.72 0.20 240) 0%, oklch(0.55 0.24 215) 100%)",
    glowColor: "oklch(0.72 0.20 240 / 0.35)",
    icon: TrendingUp,
    prompt:
      "Create an analytics dashboard with charts, KPIs, and data visualization",
    type: "app",
  },
  {
    name: "Music Player",
    description: "Now playing, queue, and playback controls.",
    gradient:
      "linear-gradient(135deg, oklch(0.65 0.26 340) 0%, oklch(0.50 0.28 310) 100%)",
    glowColor: "oklch(0.65 0.26 340 / 0.35)",
    icon: Music,
    prompt:
      "Build a music player app with now playing, queue, and playback controls",
    type: "app",
  },
];

function TemplateCard({
  template,
  index,
  accentColor,
}: {
  template: Template;
  index: number;
  accentColor: string;
}) {
  const handleUseTemplate = () => {
    const eventName =
      template.type === "website"
        ? "buildai:open-builder-with-template"
        : "buildai:open-app-builder-with-template";
    const event = new CustomEvent(eventName, {
      detail: {
        prompt: template.prompt,
        projectName: `${template.name} ${template.type === "website" ? "Website" : "App"}`,
      },
    });
    window.dispatchEvent(event);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.45, delay: index * 0.08 }}
      className="template-card card-surface rounded-2xl overflow-hidden cursor-pointer group"
      style={{
        transition: "transform 0.25s ease, box-shadow 0.25s ease",
      }}
      whileHover={{
        y: -4,
        boxShadow: `0 12px 40px ${template.glowColor}`,
      }}
      onClick={handleUseTemplate}
      data-ocid={`templates.item.${index + 1}`}
    >
      {/* Gradient top */}
      <div
        className="h-[120px] flex flex-col items-center justify-center gap-2 relative overflow-hidden"
        style={{ background: template.gradient }}
      >
        {/* Subtle mesh overlay */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "radial-gradient(circle at 30% 40%, white 0%, transparent 50%)",
          }}
        />
        <template.icon className="w-8 h-8 text-white drop-shadow-lg relative z-10" />
        <span className="text-white font-display font-bold text-base relative z-10 tracking-wide drop-shadow">
          {template.name}
        </span>
      </div>

      {/* Card body */}
      <div className="p-5 flex flex-col gap-3">
        <p className="text-muted-foreground text-sm leading-relaxed">
          {template.description}
        </p>
        <button
          type="button"
          className="self-start text-sm font-semibold transition-colors flex items-center gap-1 group-hover:gap-2"
          style={{ color: accentColor }}
          onClick={(e) => {
            e.stopPropagation();
            handleUseTemplate();
          }}
          data-ocid={`templates.primary_button.${index + 1}`}
        >
          Open in Builder <span aria-hidden>→</span>
        </button>
      </div>
    </motion.div>
  );
}

export function TemplatesSection() {
  const [activeTab, setActiveTab] = useState<BuilderType>("website");

  const currentTemplates =
    activeTab === "website" ? WEBSITE_TEMPLATES : APP_TEMPLATES;
  const accentColor =
    activeTab === "website" ? "oklch(0.75 0.18 196)" : "oklch(0.72 0.22 310)";

  return (
    <section id="templates" className="py-24 px-4 relative">
      {/* Section background accent */}
      <div className="absolute inset-0 bg-[oklch(0.55_0.22_255/0.025)] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <p className="text-sm font-semibold text-neon-cyan uppercase tracking-widest mb-3">
            Starter Templates
          </p>
          <h2 className="font-display font-bold text-4xl sm:text-5xl text-foreground mb-4">
            Start from a template,{" "}
            <span className="gradient-text">not a blank screen</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            Pick a ready-made template and open it directly in the builder.
          </p>
        </motion.div>

        {/* Tab Switcher */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="flex justify-center mb-10"
        >
          <div
            className="inline-flex rounded-xl p-1 gap-1"
            style={{
              background: "oklch(0.18 0.02 255 / 0.8)",
              border: "1px solid oklch(0.35 0.04 255 / 0.5)",
            }}
          >
            <button
              type="button"
              onClick={() => setActiveTab("website")}
              data-ocid="templates.tab"
              className="relative px-6 py-2.5 rounded-lg text-sm font-semibold transition-all duration-300 flex items-center gap-2"
              style={{
                background:
                  activeTab === "website"
                    ? "linear-gradient(135deg, oklch(0.55 0.22 255), oklch(0.75 0.18 196))"
                    : "transparent",
                color:
                  activeTab === "website" ? "white" : "oklch(0.65 0.04 255)",
                boxShadow:
                  activeTab === "website"
                    ? "0 4px 20px oklch(0.55 0.22 255 / 0.4)"
                    : "none",
              }}
            >
              🌐 Websites
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("app")}
              data-ocid="templates.tab"
              className="relative px-6 py-2.5 rounded-lg text-sm font-semibold transition-all duration-300 flex items-center gap-2"
              style={{
                background:
                  activeTab === "app"
                    ? "linear-gradient(135deg, oklch(0.52 0.28 300), oklch(0.62 0.26 330))"
                    : "transparent",
                color: activeTab === "app" ? "white" : "oklch(0.65 0.04 255)",
                boxShadow:
                  activeTab === "app"
                    ? "0 4px 20px oklch(0.52 0.28 300 / 0.4)"
                    : "none",
              }}
            >
              📱 Apps
            </button>
          </div>
        </motion.div>

        {/* Templates Grid */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {currentTemplates.map((template, i) => (
            <TemplateCard
              key={template.name}
              template={template}
              index={i}
              accentColor={accentColor}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
