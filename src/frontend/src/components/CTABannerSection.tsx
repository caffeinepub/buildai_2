import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import { useInternetIdentity } from "../hooks/useInternetIdentity";

const CTA_PARTICLES = [
  {
    left: "10%",
    top: "20%",
    delay: "0s",
    size: 4,
    color: "oklch(0.82 0.18 195)",
  },
  {
    left: "80%",
    top: "30%",
    delay: "1.2s",
    size: 3,
    color: "oklch(0.55 0.22 255)",
  },
  {
    left: "25%",
    top: "75%",
    delay: "0.6s",
    size: 5,
    color: "oklch(0.52 0.28 285)",
  },
  {
    left: "70%",
    top: "65%",
    delay: "1.8s",
    size: 3,
    color: "oklch(0.82 0.18 195)",
  },
];

export function CTABannerSection() {
  const { login, isLoggingIn } = useInternetIdentity();

  return (
    <section className="py-20 px-4 relative overflow-hidden">
      {/* Full-bleed multi-layer background */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 80% 60% at 20% 50%, oklch(0.52 0.28 285 / 0.15) 0%, transparent 60%)",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 70% 50% at 80% 50%, oklch(0.55 0.22 255 / 0.12) 0%, transparent 60%)",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 50% 40% at 50% 100%, oklch(0.82 0.18 195 / 0.07) 0%, transparent 60%)",
          }}
        />
      </div>

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass-card animate-border-glow-cycle rounded-3xl p-12 relative overflow-hidden"
          style={{
            borderColor: "oklch(0.55 0.22 255 / 0.2)",
          }}
        >
          {/* Floating particles inside card */}
          {CTA_PARTICLES.map((p, idx) => (
            <div
              key={idx.toString()}
              className="absolute rounded-full pointer-events-none animate-particle-float"
              style={{
                left: p.left,
                top: p.top,
                width: `${p.size}px`,
                height: `${p.size}px`,
                background: p.color,
                boxShadow: `0 0 8px 2px ${p.color.replace(")", " / 0.7)")}`,
                animationDelay: p.delay,
              }}
            />
          ))}

          {/* Inner radial glow */}
          <div
            className="absolute inset-0 pointer-events-none rounded-3xl"
            style={{
              background:
                "radial-gradient(ellipse 60% 50% at 50% 0%, oklch(0.55 0.22 255 / 0.08), transparent)",
            }}
          />

          <p className="text-sm font-semibold text-neon-cyan neon-label uppercase tracking-widest mb-4 relative z-10">
            Start Building Today
          </p>
          <h2 className="font-display font-bold text-4xl sm:text-5xl text-foreground mb-4 relative z-10">
            Your next app is
            <br />
            <span className="gradient-text">one prompt away.</span>
          </h2>
          <p className="text-muted-foreground text-lg mb-8 max-w-xl mx-auto relative z-10">
            No setup. No DevOps. Just describe what you want and BuildAI does
            the rest.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center relative z-10">
            <button
              type="button"
              onClick={() => {
                const el = document.getElementById("hero");
                if (el) el.scrollIntoView({ behavior: "smooth" });
              }}
              className="gradient-btn neon-cyan-glow text-white rounded-xl px-8 py-3.5 text-base font-semibold flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
            >
              Start Building Free <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={login}
              disabled={isLoggingIn}
              className="border border-border text-foreground rounded-xl px-8 py-3.5 text-base font-semibold hover:border-[oklch(0.55_0.22_255/0.5)] hover:bg-[oklch(0.55_0.22_255/0.05)] transition-all disabled:opacity-60"
            >
              {isLoggingIn ? "Connecting..." : "Sign In"}
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
