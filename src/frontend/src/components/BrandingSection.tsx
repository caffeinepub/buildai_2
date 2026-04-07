import { motion } from "motion/react";

const COLOR_PALETTE = [
  {
    bg: "oklch(0.05 0.008 240)",
    hex: "#0A0A14",
    name: "Background",
  },
  {
    bg: "oklch(0.82 0.18 195)",
    hex: "#00E5D4",
    name: "Neon Cyan",
  },
  {
    bg: "oklch(0.62 0.22 255)",
    hex: "#4D7FFF",
    name: "Neon Blue",
  },
  {
    bg: "oklch(0.52 0.28 285)",
    hex: "#7C3AED",
    name: "Neon Purple",
  },
  {
    bg: "oklch(0.95 0.02 240)",
    hex: "#F0F0F8",
    name: "Foreground",
    dark: true,
  },
  {
    bg: "oklch(0.72 0.28 145)",
    hex: "#22C55E",
    name: "Success Green",
  },
];

const TYPE_SAMPLES = [
  {
    family: "BricolageGrotesque",
    sample: "Aa",
    size: "text-5xl",
    label: "Display / Headings — Bold, Modern",
    weight: "font-bold",
  },
  {
    family: "Satoshi",
    sample: "Aa",
    size: "text-4xl",
    label: "Body / UI — Clean, Readable",
    weight: "font-medium",
  },
  {
    family: "GeistMono",
    sample: "01{ }",
    size: "text-2xl",
    label: "Code / Terminal — Monospace",
    weight: "font-normal",
  },
];

const BRAND_CARDS = [
  { id: "logo", label: "Logo" },
  { id: "colors", label: "Color Palette" },
  { id: "typography", label: "Typography" },
  { id: "social", label: "Social Banner" },
];

export function BrandingSection() {
  return (
    <section id="branding" className="py-24 px-4 relative">
      {/* Section glow */}
      <div className="absolute inset-0 bg-[oklch(0.52_0.28_285/0.02)] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-sm font-semibold text-neon-cyan uppercase tracking-widest mb-3">
            Brand Identity
          </p>
          <h2 className="font-display font-bold text-4xl sm:text-5xl text-foreground mb-4">
            BuildAI <span className="gradient-text">Design System</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            Every pixel crafted for clarity, speed, and trust.
          </p>
        </motion.div>

        {/* 2x2 Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {BRAND_CARDS.map((card, i) => (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="card-surface rounded-2xl p-7 flex flex-col gap-5"
              data-ocid={`branding.item.${i + 1}`}
            >
              {/* Card label */}
              <p className="text-xs font-semibold text-neon-cyan uppercase tracking-widest">
                {card.label}
              </p>

              {/* Card 1: Logo */}
              {card.id === "logo" && (
                <div className="flex flex-col gap-6">
                  <div
                    className="rounded-xl flex items-center justify-center p-8"
                    style={{
                      background:
                        "linear-gradient(145deg, oklch(0.07 0.01 240) 0%, oklch(0.05 0.008 240) 100%)",
                      border: "1px solid oklch(0.22 0.03 240)",
                    }}
                  >
                    <img
                      src="/assets/generated/buildai-logo-transparent.dim_600x180.png"
                      alt="BuildAI Primary Logo"
                      className="h-12 w-auto object-contain"
                    />
                  </div>
                  <p className="text-xs text-muted-foreground text-center">
                    Primary Logo
                  </p>
                  <div className="flex items-center gap-4">
                    <div
                      className="rounded-xl flex items-center justify-center p-3"
                      style={{
                        background: "oklch(0.07 0.01 240)",
                        border: "1px solid oklch(0.22 0.03 240)",
                      }}
                    >
                      <img
                        src="/assets/generated/buildai-icon.dim_400x400.png"
                        alt="BuildAI App Icon"
                        className="w-16 h-16 object-contain rounded-lg"
                      />
                    </div>
                    <div className="flex flex-col gap-1">
                      <p className="text-sm font-medium text-foreground">
                        App Icon
                      </p>
                      <p className="text-xs text-muted-foreground">
                        64×64 — App stores, favicons,
                        <br />
                        shortcut icons
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Card 2: Color Palette */}
              {card.id === "colors" && (
                <div className="grid grid-cols-3 gap-3">
                  {COLOR_PALETTE.map((color) => (
                    <div
                      key={color.hex}
                      className="flex flex-col items-center gap-2"
                    >
                      <div
                        className="w-12 h-12 rounded-xl shadow-sm"
                        style={{
                          background: color.bg,
                          border: color.dark
                            ? "1px solid oklch(0.28 0.03 240)"
                            : "none",
                          boxShadow: !color.dark
                            ? `0 0 12px ${color.bg.replace(")", " / 0.5)")}`
                            : "none",
                        }}
                      />
                      <div className="text-center">
                        <p className="text-xs font-mono text-foreground">
                          {color.hex}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {color.name}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Card 3: Typography */}
              {card.id === "typography" && (
                <div className="flex flex-col gap-5">
                  {TYPE_SAMPLES.map((type) => (
                    <div
                      key={type.family}
                      className="flex items-center gap-4 pb-5 border-b border-border last:border-b-0 last:pb-0"
                    >
                      <span
                        className={`${type.size} ${type.weight} text-foreground leading-none shrink-0 gradient-text`}
                        style={{ fontFamily: type.family }}
                      >
                        {type.sample}
                      </span>
                      <div className="flex flex-col gap-1">
                        <p
                          className="text-sm font-semibold text-foreground"
                          style={{ fontFamily: type.family }}
                        >
                          {type.family}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {type.label}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Card 4: Social Banner */}
              {card.id === "social" && (
                <div className="flex flex-col gap-4">
                  <div className="rounded-xl overflow-hidden border border-border">
                    <img
                      src="/assets/generated/buildai-social-banner.dim_1200x630.png"
                      alt="BuildAI Social Media Banner"
                      className="w-full object-cover"
                      style={{ aspectRatio: "1200/630" }}
                    />
                  </div>
                  <div className="flex flex-col gap-1">
                    <p className="text-sm font-medium text-foreground">
                      Social Media Banner (1200×630)
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Twitter/X Header · OG Image · LinkedIn Banner
                    </p>
                  </div>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
