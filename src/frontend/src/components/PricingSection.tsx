import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Check, Sparkles } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";

interface PricingTier {
  name: string;
  monthlyPrice: number;
  yearlyPrice: number;
  description: string;
  features: string[];
  cta: string;
  recommended?: boolean;
}

const TIERS: PricingTier[] = [
  {
    name: "Free",
    monthlyPrice: 0,
    yearlyPrice: 0,
    description:
      "Perfect for exploring BuildAI and building personal projects.",
    features: [
      "10 free monthly credits",
      "Core AI generation features",
      "Web experiences & static sites",
      "Community support",
      "BuildAI subdomain hosting",
    ],
    cta: "Get started free",
  },
  {
    name: "Standard",
    monthlyPrice: 20,
    yearlyPrice: 16,
    description: "For professionals and small teams building real products.",
    features: [
      "100 credits per month",
      "Private project hosting",
      "GitHub integration & export",
      "Custom domains",
      "Priority email support",
      "All core features",
    ],
    cta: "Start building",
    recommended: true,
  },
  {
    name: "Pro",
    monthlyPrice: 200,
    yearlyPrice: 167,
    description: "For power users, agencies, and enterprise teams.",
    features: [
      "750 credits per month",
      "1M context window",
      "Custom AI agents",
      "Priority support & SLA",
      "Team collaboration",
      "Advanced analytics",
      "SSO & custom security",
    ],
    cta: "Contact sales",
  },
];

/* Starfield dot pattern */
const STARFIELD_BG = [
  [12, 45],
  [78, 23],
  [34, 67],
  [56, 12],
  [90, 78],
  [23, 90],
  [45, 34],
  [67, 56],
  [10, 10],
  [88, 44],
  [50, 80],
  [30, 60],
  [70, 30],
  [15, 75],
  [85, 15],
  [40, 50],
  [60, 20],
  [25, 85],
  [75, 65],
  [5, 50],
  [95, 35],
  [50, 5],
  [50, 95],
  [18, 38],
  [82, 62],
]
  .map(
    ([x, y]) =>
      `radial-gradient(1px 1px at ${x}% ${y}%, rgba(255,255,255,0.18), transparent)`,
  )
  .join(",");

export function PricingSection() {
  const [yearly, setYearly] = useState(false);

  return (
    <section id="pricing" className="py-24 px-4 relative overflow-hidden">
      {/* Starfield background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: STARFIELD_BG }}
      />
      {/* Deep glow orbs */}
      <div
        className="absolute pointer-events-none"
        style={{
          top: "-20%",
          left: "-10%",
          width: "60%",
          height: "60%",
          borderRadius: "50%",
          background:
            "radial-gradient(circle, oklch(0.52 0.28 285 / 0.08) 0%, transparent 70%)",
          filter: "blur(60px)",
        }}
      />
      <div
        className="absolute pointer-events-none"
        style={{
          bottom: "-20%",
          right: "-10%",
          width: "60%",
          height: "60%",
          borderRadius: "50%",
          background:
            "radial-gradient(circle, oklch(0.55 0.22 255 / 0.08) 0%, transparent 70%)",
          filter: "blur(60px)",
        }}
      />

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="text-sm font-semibold text-neon-cyan neon-label uppercase tracking-widest mb-3">
            Pricing
          </p>
          <h2 className="font-display font-bold text-4xl sm:text-5xl text-foreground mb-4">
            Transparent Pricing for{" "}
            <span className="gradient-text">Every Builder</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto mb-8">
            Start for free. Scale as you grow. No hidden fees.
          </p>
          <div className="flex items-center justify-center gap-3">
            <Label
              htmlFor="billing-toggle"
              className="text-sm text-muted-foreground"
            >
              Monthly
            </Label>
            <Switch
              id="billing-toggle"
              checked={yearly}
              onCheckedChange={setYearly}
              data-ocid="pricing.toggle"
            />
            <Label
              htmlFor="billing-toggle"
              className="text-sm text-muted-foreground flex items-center gap-1.5"
            >
              Yearly
              <span
                className="text-xs px-2 py-0.5 rounded-full text-white"
                style={{ background: "oklch(0.52 0.28 285 / 0.6)" }}
              >
                Save 20%
              </span>
            </Label>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TIERS.map((tier, i) => (
            <motion.div
              key={tier.name}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`relative glass-card rounded-2xl p-7 flex flex-col gap-6 overflow-hidden ${
                tier.recommended ? "pricing-recommended" : "card-hover"
              }`}
              data-ocid={`pricing.item.${i + 1}`}
            >
              {/* Top gradient line for recommended */}
              {tier.recommended && (
                <div
                  className="absolute top-0 left-0 right-0 h-[2px]"
                  style={{
                    background:
                      "linear-gradient(90deg, oklch(0.82 0.18 195), oklch(0.52 0.28 285))",
                  }}
                />
              )}

              {tier.recommended && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                  <span className="gradient-btn text-white text-xs font-semibold px-4 py-1.5 rounded-full flex items-center gap-1">
                    <Sparkles className="w-3 h-3" /> Recommended
                  </span>
                </div>
              )}

              <div>
                <h3 className="font-display font-bold text-lg text-foreground mb-1">
                  {tier.name}
                </h3>
                <div className="flex items-end gap-1 mb-2">
                  <span
                    className={`font-display font-bold text-foreground ${
                      tier.recommended ? "text-5xl" : "text-4xl"
                    }`}
                  >
                    ${yearly ? tier.yearlyPrice : tier.monthlyPrice}
                  </span>
                  <span className="text-muted-foreground text-sm mb-1.5">
                    /mo
                  </span>
                </div>
                {yearly && tier.monthlyPrice > 0 && (
                  <p className="text-xs text-muted-foreground">
                    Billed annually (${tier.yearlyPrice * 12}/yr)
                  </p>
                )}
                <p className="text-sm text-muted-foreground mt-2">
                  {tier.description}
                </p>
              </div>

              <button
                type="button"
                className={`w-full py-2.5 rounded-xl text-sm font-semibold transition-all ${
                  tier.recommended
                    ? "gradient-btn text-white neon-cyan-glow hover:opacity-90"
                    : "border border-border text-foreground hover:border-[oklch(0.52_0.28_285/0.5)] hover:bg-[oklch(0.52_0.28_285/0.05)]"
                }`}
                data-ocid={`pricing.primary_button.${i + 1}`}
              >
                {tier.cta}
              </button>

              <ul className="flex flex-col gap-2.5">
                {tier.features.map((feat) => (
                  <li
                    key={feat}
                    className="flex items-start gap-2.5 text-sm text-muted-foreground"
                  >
                    <Check
                      className="w-4 h-4 shrink-0 mt-0.5"
                      style={{
                        color: tier.recommended
                          ? "oklch(0.82 0.18 195)"
                          : "oklch(0.52 0.28 285)",
                      }}
                    />
                    {feat}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
