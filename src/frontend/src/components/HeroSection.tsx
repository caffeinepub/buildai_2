import { Code2, Shield, Zap } from "lucide-react";
import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import { useProjects } from "../hooks/useProjects";
import { useAddBuildPrompt } from "../hooks/useQueries";

const PROMPTS = [
  "Build me a SaaS dashboard with auth and analytics...",
  "Create an e-commerce store for handmade jewelry...",
  "Make a portfolio site with dark theme and animations...",
  "Build a project management tool with kanban board...",
];

const SOCIAL_PROOF = [
  { icon: Zap, label: "Instant Deploy" },
  { icon: Shield, label: "ICP Powered" },
  { icon: Code2, label: "No Code Required" },
];

/* Energy particles config */
const PARTICLES = [
  { id: "p1", left: "15%", top: "20%", delay: "0s", size: 5, color: 0 },
  { id: "p2", left: "75%", top: "35%", delay: "0.8s", size: 4, color: 1 },
  { id: "p3", left: "55%", top: "65%", delay: "1.6s", size: 6, color: 2 },
  { id: "p4", left: "88%", top: "55%", delay: "0.4s", size: 3, color: 0 },
  { id: "p5", left: "30%", top: "78%", delay: "2.2s", size: 4, color: 1 },
  { id: "p6", left: "65%", top: "12%", delay: "1.2s", size: 5, color: 2 },
  { id: "p7", left: "42%", top: "45%", delay: "3s", size: 3, color: 0 },
  { id: "p8", left: "10%", top: "60%", delay: "2.8s", size: 4, color: 1 },
];

interface HeroSectionProps {
  onOpenBuilder: (projectName: string, initialPrompt: string) => void;
  onOpenAppBuilder: (projectName: string, initialPrompt: string) => void;
}

export function HeroSection({
  onOpenBuilder,
  onOpenAppBuilder,
}: HeroSectionProps) {
  const [promptIndex, setPromptIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isTyping, setIsTyping] = useState(true);
  const [inputValue, setInputValue] = useState("");
  const [isStarting, setIsStarting] = useState(false);
  const [isStartingApp, setIsStartingApp] = useState(false);
  const typingRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const addBuildPrompt = useAddBuildPrompt();
  const { identity } = useInternetIdentity();
  const isAuthenticated = !!identity;
  const { addProject } = useProjects();

  useEffect(() => {
    let charIdx = 0;
    const current = PROMPTS[promptIndex];
    setDisplayText("");
    setIsTyping(true);

    const typeChar = () => {
      if (charIdx < current.length) {
        setDisplayText(current.slice(0, charIdx + 1));
        charIdx++;
        typingRef.current = setTimeout(typeChar, 38);
      } else {
        setIsTyping(false);
        typingRef.current = setTimeout(() => {
          setPromptIndex((prev) => (prev + 1) % PROMPTS.length);
        }, 2400);
      }
    };

    typingRef.current = setTimeout(typeChar, 200);
    return () => {
      if (typingRef.current) clearTimeout(typingRef.current);
    };
  }, [promptIndex]);

  useEffect(() => {
    const handler = (e: CustomEvent) => {
      setInputValue(e.detail.prompt);
      const heroEl = document.getElementById("hero");
      if (heroEl) heroEl.scrollIntoView({ behavior: "smooth" });
    };
    window.addEventListener("buildai:fill-prompt", handler as EventListener);
    return () =>
      window.removeEventListener(
        "buildai:fill-prompt",
        handler as EventListener,
      );
  }, []);

  const handleSubmit = useCallback(
    async (e?: React.FormEvent | React.MouseEvent) => {
      e?.preventDefault();
      const prompt = inputValue.trim() || displayText;
      if (!prompt) return;

      if (!isAuthenticated) {
        const el = document.querySelector("#dashboard");
        if (el) el.scrollIntoView({ behavior: "smooth" });
        toast.info("Login to save and build your project");
        return;
      }

      setIsStarting(true);
      try {
        const projectName =
          prompt
            .slice(0, 30)
            .trim()
            .replace(/[^a-zA-Z0-9 ]/g, "") || "My Project";
        await addProject(projectName, prompt);
        try {
          await addBuildPrompt.mutateAsync(prompt);
        } catch {
          /* non-critical */
        }
        onOpenBuilder(projectName, prompt);
      } catch (err) {
        toast.error(
          err instanceof Error ? err.message : "Failed to create project",
        );
      } finally {
        setIsStarting(false);
      }
    },
    [
      inputValue,
      displayText,
      isAuthenticated,
      addProject,
      addBuildPrompt,
      onOpenBuilder,
    ],
  );

  const handleSubmitApp = useCallback(
    async (e?: React.FormEvent | React.MouseEvent) => {
      e?.preventDefault();
      const prompt = inputValue.trim() || displayText;
      if (!prompt) return;

      if (!isAuthenticated) {
        const el = document.querySelector("#dashboard");
        if (el) el.scrollIntoView({ behavior: "smooth" });
        toast.info("Login to save and build your app");
        return;
      }

      setIsStartingApp(true);
      try {
        const projectName =
          prompt
            .slice(0, 30)
            .trim()
            .replace(/[^a-zA-Z0-9 ]/g, "") || "My App";
        await addProject(projectName, prompt);
        try {
          await addBuildPrompt.mutateAsync(prompt);
        } catch {
          /* non-critical */
        }
        onOpenAppBuilder(projectName, prompt);
      } catch (err) {
        toast.error(
          err instanceof Error ? err.message : "Failed to create app",
        );
      } finally {
        setIsStartingApp(false);
      }
    },
    [
      inputValue,
      displayText,
      isAuthenticated,
      addProject,
      addBuildPrompt,
      onOpenAppBuilder,
    ],
  );

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-center pt-20 pb-16 px-4 overflow-hidden"
      style={{
        background:
          "linear-gradient(180deg, #000005 0%, #050816 40%, #070920 100%)",
      }}
    >
      {/* ── Web/Circuit SVG pattern ── */}
      <div
        className="absolute inset-0 pointer-events-none animate-web-line-pulse"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='120' height='120' viewBox='0 0 120 120' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' stroke='%2300e5ff' stroke-width='0.4' stroke-opacity='1'%3E%3Cline x1='0' y1='0' x2='120' y2='120'/%3E%3Cline x1='120' y1='0' x2='0' y2='120'/%3E%3Cline x1='60' y1='0' x2='60' y2='120'/%3E%3Cline x1='0' y1='60' x2='120' y2='60'/%3E%3Ccircle cx='60' cy='60' r='4'/%3E%3Ccircle cx='0' cy='0' r='2.5'/%3E%3Ccircle cx='120' cy='0' r='2.5'/%3E%3Ccircle cx='0' cy='120' r='2.5'/%3E%3Ccircle cx='120' cy='120' r='2.5'/%3E%3C/g%3E%3C/svg%3E")`,
          backgroundSize: "120px 120px",
          opacity: 0.04,
        }}
      />

      {/* ── Colored orbs ── */}
      {/* Cyan top-left */}
      <div
        className="absolute pointer-events-none animate-hero-orb-drift"
        style={{
          top: "-8%",
          left: "-5%",
          width: "600px",
          height: "600px",
          borderRadius: "50%",
          background:
            "radial-gradient(circle, oklch(0.82 0.18 195 / 0.18) 0%, transparent 70%)",
          filter: "blur(40px)",
        }}
      />
      {/* Purple bottom-right */}
      <div
        className="absolute pointer-events-none"
        style={{
          bottom: "-10%",
          right: "-5%",
          width: "700px",
          height: "700px",
          borderRadius: "50%",
          background:
            "radial-gradient(circle, oklch(0.52 0.28 285 / 0.22) 0%, transparent 70%)",
          filter: "blur(60px)",
          animation: "hero-orb-drift 15s ease-in-out infinite reverse",
        }}
      />
      {/* Blue center */}
      <div
        className="absolute pointer-events-none"
        style={{
          top: "30%",
          left: "40%",
          width: "500px",
          height: "300px",
          borderRadius: "50%",
          background:
            "radial-gradient(circle, oklch(0.55 0.22 255 / 0.10) 0%, transparent 70%)",
          filter: "blur(50px)",
          animation: "hero-orb-drift 20s ease-in-out infinite",
        }}
      />
      {/* Warm cyan right (behind robot) */}
      <div
        className="absolute hidden lg:block pointer-events-none"
        style={{
          top: "10%",
          right: "2%",
          width: "550px",
          height: "550px",
          borderRadius: "50%",
          background:
            "radial-gradient(circle, oklch(0.82 0.18 195 / 0.12) 0%, oklch(0.55 0.22 255 / 0.08) 40%, transparent 70%)",
          filter: "blur(55px)",
        }}
      />

      {/* ── Floating energy particles ── */}
      {PARTICLES.map((p, idx) => (
        <div
          key={p.id}
          className="absolute rounded-full pointer-events-none animate-particle-float"
          style={{
            left: p.left,
            top: p.top,
            width: `${p.size}px`,
            height: `${p.size}px`,
            background:
              p.color === 0
                ? "oklch(0.82 0.18 195)"
                : p.color === 1
                  ? "oklch(0.55 0.22 255)"
                  : "oklch(0.52 0.28 285)",
            boxShadow:
              p.color === 0
                ? "0 0 8px 2px oklch(0.82 0.18 195 / 0.7)"
                : p.color === 1
                  ? "0 0 8px 2px oklch(0.55 0.22 255 / 0.7)"
                  : "0 0 8px 2px oklch(0.52 0.28 285 / 0.7)",
            animationDelay: p.delay,
            animationDuration: `${3.5 + idx * 0.4}s`,
          }}
        />
      ))}

      {/* ── Main content grid (split layout) ── */}
      <div className="relative z-10 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center px-4">
        {/* LEFT — text + form */}
        <div className="flex flex-col">
          {/* Tagline bar */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-border bg-card/40 backdrop-blur-sm text-xs font-bold tracking-widest text-muted-foreground mb-5 w-fit"
            style={{
              borderColor: "oklch(0.82 0.18 195 / 0.25)",
              color: "oklch(0.82 0.18 195)",
              textShadow: "0 0 12px oklch(0.82 0.18 195 / 0.6)",
            }}
          >
            <span
              className="w-2 h-2 rounded-full animate-pulse"
              style={{ background: "oklch(0.82 0.18 195)" }}
            />
            ⚡ AI-POWERED &bull; ALWAYS ON &bull; ICP NATIVE
          </motion.div>

          {/* H1 */}
          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="font-bold text-5xl sm:text-6xl lg:text-7xl text-foreground leading-[1.02] tracking-tight mb-5"
            style={{
              fontFamily: '"BricolageGrotesque", "Satoshi", sans-serif',
            }}
          >
            Build Real Apps.
            <br />
            <span className="gradient-text">Ship in Minutes.</span>
          </motion.h1>

          {/* Subheading */}
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg sm:text-xl text-muted-foreground max-w-lg mb-9 leading-relaxed"
          >
            Describe your idea, and BuildAI&apos;s AI agents design, build, and
            deploy your full-stack app — instantly. No code, no DevOps.
          </motion.p>

          {/* Prompt Input */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <div className="relative max-w-xl">
              <div className="flex items-center gap-2 card-surface rounded-2xl p-2 input-glow border">
                <Code2 className="w-5 h-5 text-muted-foreground ml-3 shrink-0" />
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder={displayText + (isTyping ? "|" : "")}
                  className="flex-1 bg-transparent text-foreground placeholder:text-muted-foreground/70 text-base outline-none px-2 py-2 min-w-0"
                  data-ocid="hero.input"
                />
              </div>
              <div className="flex gap-2 mt-3">
                <button
                  type="button"
                  onClick={handleSubmit}
                  disabled={isStarting || isStartingApp}
                  className="flex-1 gradient-btn text-white rounded-xl px-4 py-2.5 text-sm font-semibold flex items-center justify-center gap-2 transition-opacity hover:opacity-90 disabled:opacity-60"
                  data-ocid="hero.primary_button"
                >
                  {isStarting ? (
                    <span className="flex items-center gap-1.5">
                      <span className="w-3.5 h-3.5 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                      Building...
                    </span>
                  ) : (
                    <>
                      🌐 Build Website <ArrowRight className="w-3.5 h-3.5" />
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={handleSubmitApp}
                  disabled={isStarting || isStartingApp}
                  className="flex-1 text-white rounded-xl px-4 py-2.5 text-sm font-semibold flex items-center justify-center gap-2 transition-opacity hover:opacity-90 disabled:opacity-60"
                  style={{
                    background: "linear-gradient(135deg, #818cf8, #c084fc)",
                  }}
                  data-ocid="hero.secondary_button"
                >
                  {isStartingApp ? (
                    <span className="flex items-center gap-1.5">
                      <span className="w-3.5 h-3.5 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                      Building...
                    </span>
                  ) : (
                    <>
                      📱 Build App <ArrowRight className="w-3.5 h-3.5" />
                    </>
                  )}
                </button>
              </div>
            </div>
          </motion.div>

          {/* Feature badges */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            {SOCIAL_PROOF.map((item) => (
              <div
                key={item.label}
                className="flex items-center gap-2 text-muted-foreground text-sm px-4 py-2 rounded-full border border-border bg-card/50 backdrop-blur-sm"
              >
                <item.icon className="w-3.5 h-3.5 text-neon-cyan" />
                <span>{item.label}</span>
              </div>
            ))}
          </motion.div>
        </div>

        {/* RIGHT — AI Robot character */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.85, delay: 0.25, ease: "easeOut" }}
          className="relative hidden lg:flex items-center justify-center"
          style={{ minHeight: "500px" }}
        >
          {/* Dramatic radial glow behind robot */}
          <div
            className="absolute inset-0 pointer-events-none animate-energy-pulse"
            style={{
              background:
                "radial-gradient(ellipse 70% 80% at 50% 55%, oklch(0.52 0.28 285 / 0.35) 0%, oklch(0.55 0.22 255 / 0.18) 35%, transparent 70%)",
              filter: "blur(20px)",
            }}
          />

          {/* Energy beam lines radiating outward */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            {/* Top beam */}
            <div
              className="absolute animate-energy-pulse"
              style={{
                left: "50%",
                top: "5%",
                width: "2px",
                height: "40%",
                background:
                  "linear-gradient(to top, oklch(0.82 0.18 195 / 0.5), transparent)",
                transform: "translateX(-50%)",
                filter: "blur(1px)",
                animationDelay: "0s",
              }}
            />
            {/* Bottom beam */}
            <div
              className="absolute animate-energy-pulse"
              style={{
                left: "50%",
                bottom: "5%",
                width: "2px",
                height: "35%",
                background:
                  "linear-gradient(to bottom, oklch(0.55 0.22 255 / 0.5), transparent)",
                transform: "translateX(-50%)",
                filter: "blur(1px)",
                animationDelay: "0.5s",
              }}
            />
            {/* Left diagonal beam */}
            <div
              className="absolute animate-energy-pulse"
              style={{
                left: "10%",
                top: "30%",
                width: "38%",
                height: "2px",
                background:
                  "linear-gradient(to left, oklch(0.82 0.18 195 / 0.4), transparent)",
                filter: "blur(1px)",
                transform: "rotate(-20deg)",
                animationDelay: "1s",
              }}
            />
            {/* Right diagonal beam */}
            <div
              className="absolute animate-energy-pulse"
              style={{
                right: "8%",
                top: "35%",
                width: "35%",
                height: "2px",
                background:
                  "linear-gradient(to right, oklch(0.52 0.28 285 / 0.45), transparent)",
                filter: "blur(1px)",
                transform: "rotate(15deg)",
                animationDelay: "1.5s",
              }}
            />
            {/* Top-left diagonal */}
            <div
              className="absolute animate-energy-pulse"
              style={{
                left: "5%",
                top: "10%",
                width: "30%",
                height: "1.5px",
                background:
                  "linear-gradient(to left, oklch(0.55 0.22 255 / 0.3), transparent)",
                filter: "blur(0.5px)",
                transform: "rotate(-45deg)",
                animationDelay: "2s",
              }}
            />
            {/* Bottom-right diagonal */}
            <div
              className="absolute animate-energy-pulse"
              style={{
                right: "5%",
                bottom: "15%",
                width: "28%",
                height: "1.5px",
                background:
                  "linear-gradient(to right, oklch(0.82 0.18 195 / 0.3), transparent)",
                filter: "blur(0.5px)",
                transform: "rotate(35deg)",
                animationDelay: "2.5s",
              }}
            />
          </div>

          {/* Robot image with float animation */}
          <motion.div
            animate={{ y: [0, -14, 0] }}
            transition={{
              duration: 4.5,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut",
            }}
            className="relative z-10"
          >
            <img
              src="/assets/generated/ai-robot-hero-transparent.dim_800x900.png"
              alt="AI Robot Character"
              className="w-auto object-contain drop-shadow-2xl"
              style={{
                maxHeight: "480px",
                filter:
                  "drop-shadow(0 0 40px oklch(0.55 0.22 255 / 0.55)) drop-shadow(0 0 80px oklch(0.52 0.28 285 / 0.30))",
              }}
            />
          </motion.div>

          {/* Corner accent glow dots */}
          <div
            className="absolute top-8 right-12 w-3 h-3 rounded-full animate-pulse"
            style={{
              background: "oklch(0.82 0.18 195)",
              boxShadow: "0 0 12px 4px oklch(0.82 0.18 195 / 0.6)",
            }}
          />
          <div
            className="absolute bottom-16 left-10 w-2 h-2 rounded-full animate-pulse"
            style={{
              background: "oklch(0.52 0.28 285)",
              boxShadow: "0 0 10px 3px oklch(0.52 0.28 285 / 0.6)",
              animationDelay: "0.7s",
            }}
          />
          <div
            className="absolute top-1/2 right-4 w-2 h-2 rounded-full animate-pulse"
            style={{
              background: "oklch(0.55 0.22 255)",
              boxShadow: "0 0 10px 3px oklch(0.55 0.22 255 / 0.6)",
              animationDelay: "1.4s",
            }}
          />
        </motion.div>
      </div>

      {/* Mobile: robot image shown above fold on small screens */}
      <motion.div
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, delay: 0.4 }}
        className="relative z-10 flex lg:hidden justify-center mt-10 mb-4"
      >
        <div className="relative">
          <div
            className="absolute inset-0 rounded-full pointer-events-none animate-energy-pulse"
            style={{
              background:
                "radial-gradient(circle, oklch(0.52 0.28 285 / 0.35) 0%, transparent 70%)",
              filter: "blur(20px)",
            }}
          />
          <img
            src="/assets/generated/ai-robot-hero-transparent.dim_800x900.png"
            alt="AI Robot Character"
            className="relative z-10 w-auto object-contain"
            style={{
              maxHeight: "300px",
              filter:
                "drop-shadow(0 0 24px oklch(0.55 0.22 255 / 0.5)) drop-shadow(0 0 48px oklch(0.52 0.28 285 / 0.25))",
            }}
          />
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 z-10"
      >
        <span className="text-xs text-muted-foreground">Scroll to explore</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Number.POSITIVE_INFINITY, duration: 1.5 }}
          className="w-4 h-4 flex items-center justify-center text-muted-foreground"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="w-4 h-4"
            aria-label="Scroll down"
            role="img"
          >
            <title>Scroll down</title>
            <path d="M12 5v14M5 12l7 7 7-7" />
          </svg>
        </motion.div>
      </motion.div>
    </section>
  );
}
