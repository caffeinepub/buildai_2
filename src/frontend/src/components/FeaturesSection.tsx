import { Bot, Globe, Plug, Users } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";

const FEATURES = [
  {
    icon: Globe,
    title: "Build Websites & Apps",
    description:
      "From marketing sites to full-stack SaaS apps, BuildAI generates production-ready code with modern frameworks instantly.",
    color: "oklch(0.82 0.18 195)",
    glow: "oklch(0.82 0.18 195 / 0.15)",
  },
  {
    icon: Bot,
    title: "Custom AI Agents",
    description:
      "Deploy AI-powered agents tailored to your business logic. Automate workflows, handle support, and process data at scale.",
    color: "oklch(0.55 0.22 255)",
    glow: "oklch(0.55 0.22 255 / 0.15)",
  },
  {
    icon: Plug,
    title: "Powerful Integrations",
    description:
      "Connect to 200+ third-party services, APIs, and databases. Stripe, Slack, GitHub, and more work out of the box.",
    color: "oklch(0.52 0.28 285)",
    glow: "oklch(0.52 0.28 285 / 0.15)",
  },
  {
    icon: Users,
    title: "Team Collaboration",
    description:
      "Invite your entire team to collaborate on projects in real-time. Manage roles, review changes, and ship together.",
    color: "oklch(0.72 0.18 165)",
    glow: "oklch(0.72 0.18 165 / 0.15)",
  },
];

export function FeaturesSection() {
  const [tilts, setTilts] = useState<Record<number, { x: number; y: number }>>(
    {},
  );

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>, i: number) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 12;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * -12;
    setTilts((prev) => ({ ...prev, [i]: { x, y } }));
  };

  const handleMouseLeave = (i: number) => {
    setTilts((prev) => ({ ...prev, [i]: { x: 0, y: 0 } }));
  };

  return (
    <section
      id="features"
      className="py-24 px-4 relative"
      style={{
        background:
          "radial-gradient(ellipse 70% 50% at 90% 0%, oklch(0.82 0.18 195 / 0.06) 0%, transparent 60%), radial-gradient(ellipse 60% 40% at 10% 80%, oklch(0.52 0.28 285 / 0.08) 0%, transparent 60%)",
      }}
    >
      <div className="absolute inset-0 gradient-mesh-2 pointer-events-none" />
      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-sm font-semibold text-neon-cyan neon-label uppercase tracking-widest mb-3">
            Capabilities
          </p>
          <h2 className="font-display font-bold text-4xl sm:text-5xl text-foreground mb-4">
            What can <span className="gradient-text">BuildAI</span> do for you?
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            Everything you need to go from idea to live application, powered by
            state-of-the-art AI.
          </p>
        </motion.div>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {FEATURES.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`glass-card rounded-2xl p-8 flex flex-col gap-5 relative overflow-hidden${
                i === 0 ? " lg:col-span-2" : ""
              }`}
              onMouseMove={(e) => handleMouseMove(e, i)}
              onMouseLeave={() => handleMouseLeave(i)}
              style={{
                borderColor: `${feature.color}20`,
                transform: `perspective(800px) rotateX(${tilts[i]?.y ?? 0}deg) rotateY(${tilts[i]?.x ?? 0}deg)`,
                transition: "transform 0.15s ease",
                boxShadow:
                  tilts[i] && (tilts[i].x !== 0 || tilts[i].y !== 0)
                    ? `inset 0 0 40px ${feature.color}10, 0 0 40px ${feature.color}08`
                    : undefined,
              }}
              data-ocid={`features.item.${i + 1}`}
            >
              {/* Top accent line */}
              <div
                className="absolute top-0 left-0 right-0 h-[2px] rounded-t-2xl"
                style={{
                  background: `linear-gradient(90deg, transparent, ${feature.color}, transparent)`,
                }}
              />
              {/* Icon */}
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center"
                style={{
                  background: feature.glow,
                  border: `1px solid ${feature.color}30`,
                  boxShadow: `0 0 20px ${feature.glow}`,
                }}
              >
                <feature.icon
                  className="w-6 h-6"
                  style={{ color: feature.color }}
                />
              </div>
              <div>
                <h3 className="font-display font-bold text-lg text-foreground mb-2">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
