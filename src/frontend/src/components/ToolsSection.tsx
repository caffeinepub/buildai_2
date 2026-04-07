import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import {
  ArrowRight,
  Bug,
  Check,
  ChevronRight,
  Loader2,
  Sparkles,
  Wand2,
  Workflow,
  Zap,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

// ─── Local AI logic (no external API) ──────────────────────────────────

function debugCode(code: string): string {
  if (!code.trim()) return "";
  const issues: string[] = [];
  const fixes: string[] = [];
  if (/console\.log/.test(code)) {
    issues.push("Found console.log() statements — remove before production");
    fixes.push("Remove or replace console.log with a proper logging library");
  }
  if (/var /.test(code)) {
    issues.push("Using deprecated 'var' keyword");
    fixes.push("Replace var with const or let for block scoping");
  }
  if (/==(?!=)/.test(code)) {
    issues.push("Loose equality operator '==' detected");
    fixes.push("Use strict equality '===' to avoid type coercion bugs");
  }
  if (/catch\s*\(.*\)\s*\{\s*\}/.test(code)) {
    issues.push("Empty catch block — errors are silently swallowed");
    fixes.push("Add error logging or handling inside catch blocks");
  }
  if (/fetch\(/.test(code) && !/try/.test(code)) {
    issues.push("fetch() call without try/catch error handling");
    fixes.push("Wrap fetch() in try/catch or add .catch() handler");
  }
  if (issues.length === 0) {
    issues.push("No obvious issues detected");
    fixes.push(
      "Code looks clean! Consider adding type annotations for better safety",
    );
  }
  return `\uD83D\uDD0D CODE ANALYSIS REPORT\n${"-".repeat(40)}\n\n\uD83D\uDEA8 ISSUES FOUND (${issues.length}):\n${issues.map((x, i) => `  ${i + 1}. ${x}`).join("\n")}\n\n\u2705 SUGGESTED FIXES:\n${fixes.map((x, i) => `  ${i + 1}. ${x}`).join("\n")}\n\n\uD83D\uDCA1 PRO TIP: Run ESLint + TypeScript strict mode to catch 90% of bugs automatically.`;
}

function fixPrompt(prompt: string): string {
  if (!prompt.trim()) return "";
  const original = prompt.trim();
  const words = original.split(" ");
  const toneOptions = [
    "professional",
    "engaging",
    "persuasive",
    "clear and concise",
  ];
  const tone = toneOptions[words.length % toneOptions.length];
  const platforms = ["web app", "dashboard", "landing page", "SaaS product"];
  const platform = platforms[words.length % platforms.length];
  return `\u2728 IMPROVED PROMPT:\n${"-".repeat(40)}\n\nOriginal: "${original}"\n\nOptimized:\n"Create a ${tone} ${platform} that ${original.toLowerCase().replace(/create|build|make|write/gi, "implements")}. Include:\n  \u2022 Clean, modern UI with dark theme\n  \u2022 Responsive design for mobile and desktop\n  \u2022 Clear call-to-action elements\n  \u2022 Fast loading performance\n  \u2022 Accessible for all users"\n\n\uD83C\uDFAF Why this works better:\n  1. Specifies output type clearly\n  2. Defines tone and style\n  3. Lists concrete requirements\n  4. Sets quality standards`;
}

type PipelineStep = {
  id: string;
  label: string;
  icon: React.ReactNode;
  color: string;
  output: string;
};

function buildPipeline(idea: string): PipelineStep[] {
  if (!idea.trim()) return [];
  const clean = idea.trim();
  return [
    {
      id: "idea",
      label: "Refined Idea",
      icon: <Sparkles className="w-4 h-4" />,
      color: "oklch(0.82 0.18 195)",
      output: `Core Concept: ${clean}\nTarget audience: Early adopters & tech enthusiasts\nKey value prop: Save time, increase output quality`,
    },
    {
      id: "hook",
      label: "Hook",
      icon: <Zap className="w-4 h-4" />,
      color: "oklch(0.75 0.22 55)",
      output: `"\u203C\uFE0F Most people spend hours on this. We do it in seconds.\n\nHere's how ${clean} changes everything \u2193"`,
    },
    {
      id: "caption",
      label: "Caption",
      icon: <ChevronRight className="w-4 h-4" />,
      color: "oklch(0.55 0.22 255)",
      output: `Introducing ${clean} \u2014 the fastest way to build and ship.\n\nStop wasting hours. Start building in minutes.\n\nTap the link to try it free. \uD83D\uDE80`,
    },
    {
      id: "cta",
      label: "Call To Action",
      icon: <ArrowRight className="w-4 h-4" />,
      color: "oklch(0.72 0.20 160)",
      output: `Primary CTA: "Start Building Free \u2192"\nSecondary CTA: "See it in action"\nUrgency: "Limited early access \u2014 join now"`,
    },
  ];
}

// ─── Tool Tab types ─────────────────────────────────────────────────

type ToolId = "debugger" | "prompt-fixer" | "pipeline";

const TOOLS: {
  id: ToolId;
  label: string;
  icon: React.ReactNode;
  badge: string;
  color: string;
}[] = [
  {
    id: "debugger",
    label: "AI Code Debugger",
    icon: <Bug className="w-4 h-4" />,
    badge: "Popular",
    color: "oklch(0.55 0.22 255)",
  },
  {
    id: "prompt-fixer",
    label: "Fix My Prompt",
    icon: <Wand2 className="w-4 h-4" />,
    badge: "New",
    color: "oklch(0.82 0.18 195)",
  },
  {
    id: "pipeline",
    label: "Pipeline Builder",
    icon: <Workflow className="w-4 h-4" />,
    badge: "Pro",
    color: "oklch(0.72 0.20 160)",
  },
];

// ─── Main component ─────────────────────────────────────────────────────

export function ToolsSection() {
  const [activeTool, setActiveTool] = useState<ToolId>("debugger");
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [isRunning, setIsRunning] = useState(false);
  const [pipelineSteps, setPipelineSteps] = useState<PipelineStep[]>([]);
  const [activeStep, setActiveStep] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const placeholders: Record<ToolId, string> = {
    debugger: `Paste your broken code here...\n\nExample:\nfetch('/api/data')\n  .then(res => res.json())\n  .then(data => console.log(data))`,
    "prompt-fixer":
      "Type your rough prompt here...\n\nExample: make a dashboard",
    pipeline:
      "Describe your product or idea...\n\nExample: AI-powered resume builder that saves time",
  };

  const handleRun = () => {
    if (!input.trim()) return;
    setIsRunning(true);
    setOutput("");
    setPipelineSteps([]);
    setActiveStep(null);

    setTimeout(() => {
      if (activeTool === "debugger") {
        setOutput(debugCode(input));
      } else if (activeTool === "prompt-fixer") {
        setOutput(fixPrompt(input));
      } else if (activeTool === "pipeline") {
        const steps = buildPipeline(input);
        setPipelineSteps(steps);
        steps.forEach((step, i) => {
          setTimeout(() => {
            setActiveStep(step.id);
          }, i * 400);
        });
        setTimeout(() => setActiveStep("done"), steps.length * 400 + 200);
      }
      setIsRunning(false);
    }, 1200);
  };

  const handleCopy = () => {
    const text =
      activeTool === "pipeline"
        ? pipelineSteps
            .map((s) => `--- ${s.label} ---\n${s.output}`)
            .join("\n\n")
        : output;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleToolSwitch = (id: ToolId) => {
    setActiveTool(id);
    setInput("");
    setOutput("");
    setPipelineSteps([]);
    setActiveStep(null);
  };

  const currentTool = TOOLS.find((t) => t.id === activeTool)!;

  return (
    <section id="tools" className="py-24 px-4 relative">
      <div className="absolute inset-0 gradient-mesh-2 pointer-events-none" />
      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <p className="text-sm font-semibold text-neon-cyan neon-label uppercase tracking-widest mb-3">
            AI Toolkit
          </p>
          <h2 className="font-display font-bold text-4xl sm:text-5xl text-foreground mb-4">
            Powerful tools, <span className="gradient-text">zero setup</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            Production-grade AI tools built into BuildAI. Debug code, improve
            prompts, and build full content pipelines instantly.
          </p>
        </motion.div>

        {/* Tool switcher tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {TOOLS.map((tool) => (
            <button
              key={tool.id}
              type="button"
              onClick={() => handleToolSwitch(tool.id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all border ${
                activeTool === tool.id
                  ? "text-white border-transparent"
                  : "text-muted-foreground border-border hover:text-foreground hover:border-[oklch(0.52_0.28_285/0.4)]"
              }`}
              style={
                activeTool === tool.id
                  ? { background: `${tool.color}`, borderColor: "transparent" }
                  : {}
              }
            >
              {tool.icon}
              {tool.label}
              <Badge
                className="text-[10px] px-1.5 py-0 h-4"
                style={{
                  background:
                    activeTool === tool.id
                      ? "rgba(255,255,255,0.2)"
                      : "oklch(0.52 0.28 285 / 0.2)",
                  color:
                    activeTool === tool.id ? "white" : "oklch(0.82 0.18 195)",
                  border: "none",
                }}
              >
                {tool.badge}
              </Badge>
            </button>
          ))}
        </div>

        {/* Tool UI */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTool}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3 }}
            className="glass-card rounded-2xl overflow-hidden"
            style={{ borderColor: `${currentTool.color}25` }}
          >
            {/* macOS-style terminal titlebar */}
            <div
              className="flex items-center justify-between px-6 py-4 border-b border-border"
              style={{ background: `${currentTool.color}08` }}
            >
              <div className="flex items-center gap-3">
                {/* Traffic light dots */}
                <div className="flex items-center gap-1.5 mr-1">
                  <div
                    className="w-3 h-3 rounded-full"
                    style={{ background: "#FF5F57" }}
                  />
                  <div
                    className="w-3 h-3 rounded-full"
                    style={{ background: "#FEBC2E" }}
                  />
                  <div
                    className="w-3 h-3 rounded-full"
                    style={{ background: "#28C840" }}
                  />
                </div>
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center"
                  style={{
                    background: `${currentTool.color}20`,
                    color: currentTool.color,
                  }}
                >
                  {currentTool.icon}
                </div>
                <div>
                  <span className="font-semibold text-foreground text-sm">
                    {currentTool.label}
                  </span>
                  <p className="text-xs text-muted-foreground">
                    {activeTool === "debugger" &&
                      "Paste broken code \u2192 get instant analysis & fixes"}
                    {activeTool === "prompt-fixer" &&
                      "Rough prompt in \u2192 optimized AI prompt out"}
                    {activeTool === "pipeline" &&
                      "One idea \u2192 complete content pipeline in seconds"}
                  </p>
                </div>
              </div>
              {(output || pipelineSteps.length > 0) && (
                <button
                  type="button"
                  onClick={handleCopy}
                  className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors px-3 py-1.5 rounded-lg border border-border hover:border-[oklch(0.52_0.28_285/0.4)]"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[oklch(0.72_0.20_160)]" />{" "}
                      Copied!
                    </>
                  ) : (
                    <>Copy Output</>
                  )}
                </button>
              )}
            </div>

            {/* Body: 2-column on md+ */}
            <div className="grid grid-cols-1 md:grid-cols-2">
              {/* Input */}
              <div className="p-5 border-b md:border-b-0 md:border-r border-border">
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-2">
                  Input
                </p>
                <Textarea
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder={placeholders[activeTool]}
                  className="bg-[oklch(0.08_0.012_240)] border-[oklch(0.22_0.03_240)] font-mono resize-none text-sm min-h-[220px] focus-visible:ring-ring placeholder:text-muted-foreground/50"
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && (e.metaKey || e.ctrlKey))
                      handleRun();
                  }}
                />
                <button
                  type="button"
                  onClick={handleRun}
                  disabled={isRunning || !input.trim()}
                  className="mt-3 w-full py-2.5 rounded-xl text-sm font-semibold text-white flex items-center justify-center gap-2 transition-opacity hover:opacity-90 disabled:opacity-50"
                  style={{ background: currentTool.color }}
                >
                  {isRunning ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" /> Analyzing...
                    </>
                  ) : (
                    <>
                      {currentTool.icon} Run {currentTool.label}
                    </>
                  )}
                </button>
              </div>

              {/* Output */}
              <div className="p-5">
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-2">
                  Output
                </p>

                {activeTool === "pipeline" ? (
                  <div className="flex flex-col gap-3 min-h-[220px]">
                    {pipelineSteps.length === 0 && !isRunning && (
                      <div className="flex-1 flex items-center justify-center text-muted-foreground text-sm opacity-50">
                        Pipeline output will appear here
                      </div>
                    )}
                    {isRunning && (
                      <div className="flex items-center justify-center min-h-[220px] text-muted-foreground gap-2 text-sm">
                        <Loader2 className="w-4 h-4 animate-spin" /> Building
                        pipeline...
                      </div>
                    )}
                    {pipelineSteps.map((step, i) => (
                      <AnimatePresence key={step.id}>
                        {(activeStep === step.id ||
                          activeStep === "done" ||
                          pipelineSteps.indexOf(
                            pipelineSteps.find((s) => s.id === activeStep) ??
                              pipelineSteps[0],
                          ) > i) && (
                          <motion.div
                            initial={{ opacity: 0, x: 16 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.3 }}
                            className="rounded-xl p-3 border"
                            style={{
                              borderColor: `${step.color}25`,
                              background: `${step.color}08`,
                            }}
                          >
                            <div
                              className="flex items-center gap-2 text-xs font-semibold mb-1.5"
                              style={{ color: step.color }}
                            >
                              {step.icon} {step.label}
                            </div>
                            <p className="text-xs text-muted-foreground whitespace-pre-line leading-relaxed">
                              {step.output}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    ))}
                  </div>
                ) : (
                  <div
                    className="terminal-output min-h-[220px] rounded-xl p-4 text-sm leading-relaxed whitespace-pre-wrap"
                    style={{
                      color: output ? "oklch(0.85 0.03 240)" : undefined,
                    }}
                  >
                    {isRunning ? (
                      <div className="flex items-center justify-center h-full text-muted-foreground gap-2">
                        <Loader2 className="w-4 h-4 animate-spin" />{" "}
                        Processing...
                      </div>
                    ) : output ? (
                      output
                    ) : (
                      <span className="opacity-40 font-mono text-sm">
                        Output will appear here after you run the tool
                      </span>
                    )}
                  </div>
                )}

                {/* Make it better actions */}
                {(output || pipelineSteps.length > 0) && (
                  <div className="mt-3 flex flex-wrap gap-2">
                    {[
                      "Make it shorter",
                      "Make it more detailed",
                      "Regenerate",
                    ].map((action) => (
                      <button
                        key={action}
                        type="button"
                        onClick={() => {
                          setInput((prev) => `${prev}\n[${action}]`);
                          handleRun();
                        }}
                        className="text-xs px-2.5 py-1 rounded-full border border-border text-muted-foreground hover:text-foreground hover:border-[oklch(0.52_0.28_285/0.5)] transition-all"
                      >
                        {action}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
