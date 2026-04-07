import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Code2,
  Eye,
  Loader2,
  RefreshCw,
  Rocket,
  Save,
  Smartphone,
} from "lucide-react";
import { motion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { ProjectStatus } from "../backend";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import { useProjects } from "../hooks/useProjects";
import { generateApp } from "../utils/appGenerator";

interface AppBuilderPageProps {
  projectName: string;
  initialPrompt: string;
  onBack: () => void;
}

const APP_TEMPLATES = [
  {
    label: "Chat App",
    icon: "💬",
    prompt:
      "Build a chat messenger app with conversations, message bubbles, and contacts",
  },
  {
    label: "Todo App",
    icon: "✅",
    prompt:
      "Create a todo task manager app with add, complete, and delete features",
  },
  {
    label: "Calculator",
    icon: "🔢",
    prompt: "Build a sleek calculator app with all basic math operations",
  },
  {
    label: "Shopping App",
    icon: "🛍️",
    prompt:
      "Create a mobile shopping store app with product grid and cart system",
  },
  {
    label: "Social Feed",
    icon: "📱",
    prompt:
      "Build a social media feed app with posts, likes, and user profiles",
  },
  {
    label: "Analytics Dashboard",
    icon: "📊",
    prompt:
      "Create an analytics dashboard with charts, KPIs, and data visualization",
  },
  {
    label: "Music Player",
    icon: "🎵",
    prompt:
      "Build a music player app with now playing, queue, and playback controls",
  },
  {
    label: "Fitness Tracker",
    icon: "💪",
    prompt:
      "Create a fitness health tracker app with steps, workouts, and goals",
  },
];

const QUICK_ACTIONS = [
  "Add dark theme",
  "Make it minimal",
  "Add animations",
  "Add more features",
  "Make it colorful",
];

function isDashboardType(prompt: string): boolean {
  const p = prompt.toLowerCase();
  return /dashboard|analytics|admin|panel|chart|stat|metric/.test(p);
}

// Silence unused import warning — ProjectStatus is used in deployProject call via useProjects
void ProjectStatus;

export function AppBuilderPage({
  projectName,
  initialPrompt,
  onBack,
}: AppBuilderPageProps) {
  const { identity } = useInternetIdentity();
  const isAuthenticated = !!identity;
  const { saveHtml, loadHtml, deployProject } = useProjects();

  const [prompt, setPrompt] = useState(initialPrompt || "");
  const [html, setHtml] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [isDeploying, setIsDeploying] = useState(false);
  const [savedOnce, setSavedOnce] = useState(false);
  const [panelOpen, setPanelOpen] = useState(true);
  const [activeTab, setActiveTab] = useState<"preview" | "code">("preview");
  const [showFullWidth, setShowFullWidth] = useState(false);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  const runGenerate = useCallback(
    (p: string) => {
      setIsGenerating(true);
      setShowFullWidth(isDashboardType(p));
      setTimeout(() => {
        const generated = generateApp(p || projectName, projectName);
        setHtml(generated);
        setIsGenerating(false);
      }, 1200);
    },
    [projectName],
  );

  const initDoneRef = useRef(false);
  const initialPromptRef = useRef(initialPrompt);
  const projectNameRef = useRef(projectName);
  const isAuthRef = useRef(isAuthenticated);
  const loadHtmlRef = useRef(loadHtml);
  const runGenerateRef = useRef(runGenerate);

  useEffect(() => {
    if (initDoneRef.current) return;
    initDoneRef.current = true;
    let cancelled = false;
    const pName = projectNameRef.current;
    const iPrompt = initialPromptRef.current;
    const isAuth = isAuthRef.current;
    const load = loadHtmlRef.current;
    const generate = runGenerateRef.current;
    async function init() {
      if (isAuth) {
        const saved = await load(`${pName}_app`);
        if (!cancelled) {
          if (saved) {
            setHtml(saved);
            setShowFullWidth(isDashboardType(iPrompt));
          } else {
            generate(iPrompt || pName);
          }
        }
      } else {
        if (!cancelled) generate(iPrompt || pName);
      }
    }
    init();
    return () => {
      cancelled = true;
    };
  }, []);

  const handleRegenerate = () => {
    if (!prompt.trim() && !projectName) return;
    runGenerate(prompt || projectName);
  };

  const handleSave = async () => {
    if (!isAuthenticated) {
      toast.error("Please login to save your project");
      return;
    }
    if (!html) return;
    setIsSaving(true);
    try {
      await saveHtml(`${projectName}_app`, html);
      setSavedOnce(true);
      toast.success("App saved successfully!");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Save failed");
    } finally {
      setIsSaving(false);
    }
  };

  const handleDeploy = async () => {
    if (!isAuthenticated) {
      toast.error("Please login to deploy your project");
      return;
    }
    setIsDeploying(true);
    try {
      if (!savedOnce && html) {
        await saveHtml(`${projectName}_app`, html);
      }
      await deployProject(`${projectName}_app`);
      toast.success(`"${projectName}" deployed successfully! 🚀`);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Deploy failed");
    } finally {
      setIsDeploying(false);
    }
  };

  const handleQuickAction = (action: string) => {
    const newPrompt = prompt ? `${prompt}. ${action}` : action;
    setPrompt(newPrompt);
    runGenerate(newPrompt);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col"
      style={{ background: "oklch(0.07 0.012 285)" }}
    >
      {/* Top bar */}
      <div
        className="flex items-center justify-between px-4 h-14 border-b shrink-0"
        style={{
          background: "oklch(0.09 0.015 285)",
          borderColor: "oklch(0.22 0.03 285)",
        }}
      >
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onBack}
            className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
            data-ocid="app_builder.link"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="hidden sm:inline">Back</span>
          </button>
          <span
            className="hidden sm:block w-px h-5"
            style={{ background: "oklch(0.25 0.03 285)" }}
          />
          <div className="flex items-center gap-2">
            <Smartphone
              className="w-3.5 h-3.5"
              style={{ color: "oklch(0.72 0.2 285)" }}
            />
            <span
              className="text-xs font-bold px-2 py-0.5 rounded-full"
              style={{
                background: "oklch(0.52 0.28 285 / 0.18)",
                color: "oklch(0.72 0.2 285)",
                border: "1px solid oklch(0.52 0.28 285 / 0.3)",
              }}
            >
              App Builder
            </span>
          </div>
          <span
            className="hidden sm:block w-px h-5"
            style={{ background: "oklch(0.25 0.03 285)" }}
          />
          <span className="font-semibold text-sm text-foreground truncate max-w-[180px]">
            {projectName}
          </span>
        </div>

        <div className="flex items-center gap-2">
          {/* Preview / Code tabs */}
          <div
            className="hidden sm:flex items-center rounded-lg p-0.5 gap-0.5"
            style={{ background: "oklch(0.12 0.018 285)" }}
          >
            <button
              type="button"
              onClick={() => setActiveTab("preview")}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-all ${
                activeTab === "preview"
                  ? "text-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
              style={
                activeTab === "preview"
                  ? { background: "oklch(0.17 0.025 285)" }
                  : {}
              }
            >
              <Eye className="w-3.5 h-3.5" /> Preview
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("code")}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-all ${
                activeTab === "code"
                  ? "text-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
              style={
                activeTab === "code"
                  ? { background: "oklch(0.17 0.025 285)" }
                  : {}
              }
            >
              <Code2 className="w-3.5 h-3.5" /> Code
            </button>
          </div>

          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={handleSave}
            disabled={isSaving || !html}
            className="text-xs text-muted-foreground hover:text-foreground gap-1.5"
            data-ocid="app_builder.save_button"
          >
            {isSaving ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <Save className="w-3.5 h-3.5" />
            )}
            <span className="hidden sm:inline">
              {isSaving ? "Saving..." : "Save"}
            </span>
          </Button>

          <Button
            type="button"
            size="sm"
            onClick={handleDeploy}
            disabled={isDeploying || !html}
            className="text-white border-0 text-xs font-semibold gap-1.5 hover:opacity-90 transition-opacity"
            style={{
              background:
                "linear-gradient(135deg, oklch(0.52 0.28 285), oklch(0.65 0.2 310))",
            }}
            data-ocid="app_builder.primary_button"
          >
            {isDeploying ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <Rocket className="w-3.5 h-3.5" />
            )}
            {isDeploying ? "Deploying..." : "Deploy"}
          </Button>
        </div>
      </div>

      {/* Body */}
      <div className="flex flex-1 overflow-hidden">
        {/* Left Panel */}
        <motion.div
          animate={{ width: panelOpen ? "320px" : "0px" }}
          transition={{ duration: 0.25 }}
          className="shrink-0 overflow-hidden border-r"
          style={{
            background: "oklch(0.09 0.015 285)",
            borderColor: "oklch(0.22 0.03 285)",
          }}
        >
          <div className="w-[320px] h-full flex flex-col overflow-y-auto">
            <div className="p-4 flex flex-col gap-4">
              {/* Prompt */}
              <div>
                <label
                  htmlFor="app-builder-prompt"
                  className="text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-2 block"
                >
                  Describe your app
                </label>
                <Textarea
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder="A chat messenger app with dark theme, message bubbles, contacts list and emoji support..."
                  id="app-builder-prompt"
                  className="bg-input border-border resize-none text-sm min-h-[100px] focus-visible:ring-ring"
                  data-ocid="app_builder.textarea"
                />
              </div>

              <Button
                type="button"
                onClick={handleRegenerate}
                disabled={isGenerating}
                className="text-white border-0 w-full font-semibold gap-2 hover:opacity-90 transition-opacity"
                style={{
                  background:
                    "linear-gradient(135deg, oklch(0.52 0.28 285), oklch(0.65 0.2 310))",
                }}
                data-ocid="app_builder.primary_button"
              >
                {isGenerating ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" /> Generating...
                  </>
                ) : (
                  <>
                    <RefreshCw className="w-4 h-4" /> Regenerate App
                  </>
                )}
              </Button>

              {/* Quick Actions */}
              <div>
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-2">
                  Quick Actions
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {QUICK_ACTIONS.map((action) => (
                    <button
                      key={action}
                      type="button"
                      onClick={() => handleQuickAction(action)}
                      disabled={isGenerating}
                      className="text-xs px-2.5 py-1 rounded-full border border-border text-muted-foreground hover:text-foreground transition-all disabled:opacity-50"
                      data-ocid="app_builder.toggle"
                    >
                      {action}
                    </button>
                  ))}
                </div>
              </div>

              {/* App Templates */}
              <div>
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-2">
                  App Templates
                </p>
                <div className="flex flex-col gap-1.5">
                  {APP_TEMPLATES.map((t) => (
                    <button
                      key={t.label}
                      type="button"
                      onClick={() => {
                        setPrompt(t.prompt);
                        runGenerate(t.prompt);
                      }}
                      disabled={isGenerating}
                      className="text-left px-3 py-2 rounded-lg border border-border text-sm text-muted-foreground hover:text-foreground hover:bg-[oklch(0.12_0.018_285/0.5)] hover:border-[oklch(0.52_0.28_285/0.4)] transition-all disabled:opacity-50 flex items-center gap-2"
                      data-ocid="app_builder.toggle"
                    >
                      <span className="text-base">{t.icon}</span>
                      <span>{t.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Auth notice */}
              {!isAuthenticated && (
                <div
                  className="rounded-lg p-3 text-xs text-muted-foreground"
                  style={{
                    background: "oklch(0.52 0.28 285 / 0.07)",
                    border: "1px solid oklch(0.52 0.28 285 / 0.2)",
                  }}
                >
                  Login to save and deploy your app.
                </div>
              )}
            </div>
          </div>
        </motion.div>

        {/* Panel toggle */}
        <button
          type="button"
          onClick={() => setPanelOpen((v) => !v)}
          className="absolute top-1/2 -translate-y-1/2 z-10 w-5 h-10 flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors rounded-r-md"
          style={{
            background: "oklch(0.14 0.02 285)",
            border: "1px solid oklch(0.22 0.03 285)",
            borderLeft: "none",
            left: panelOpen ? "320px" : "0",
            transition: "left 0.25s",
          }}
          aria-label="Toggle panel"
        >
          {panelOpen ? (
            <ChevronLeft className="w-3 h-3" />
          ) : (
            <ChevronRight className="w-3 h-3" />
          )}
        </button>

        {/* Right: Preview / Code */}
        <div className="flex-1 overflow-hidden flex flex-col">
          {isGenerating ? (
            <div className="flex-1 p-6 flex flex-col items-center gap-6 justify-center">
              {/* Phone frame skeleton */}
              <div
                style={{
                  width: "280px",
                  height: "560px",
                  border: "8px solid oklch(0.22 0.03 285)",
                  borderRadius: "2.5rem",
                  background: "oklch(0.09 0.015 285)",
                  overflow: "hidden",
                  padding: "16px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "12px",
                }}
              >
                <Skeleton className="h-10 w-full rounded-xl" />
                <Skeleton className="h-6 w-2/3 rounded-lg" />
                <Skeleton className="h-32 w-full rounded-xl" />
                <div className="grid grid-cols-2 gap-3">
                  <Skeleton className="h-20 rounded-xl" />
                  <Skeleton className="h-20 rounded-xl" />
                </div>
                <Skeleton className="h-16 w-full rounded-xl" />
                <Skeleton className="h-16 w-full rounded-xl" />
              </div>
              <div className="flex items-center gap-2 text-muted-foreground text-sm">
                <Loader2 className="w-4 h-4 animate-spin" />
                Generating your app...
              </div>
            </div>
          ) : html ? (
            activeTab === "preview" ? (
              <div
                className="flex-1 overflow-auto flex items-center justify-center p-6"
                style={{ background: "oklch(0.07 0.012 285)" }}
              >
                {showFullWidth ? (
                  /* Dashboard: full-width iframe */
                  <iframe
                    ref={iframeRef}
                    srcDoc={html}
                    title="App Preview"
                    className="w-full h-full border-0 rounded-xl"
                    sandbox="allow-scripts allow-forms allow-same-origin"
                    data-ocid="app_builder.canvas_target"
                  />
                ) : (
                  /* Mobile app: phone frame */
                  <div className="flex items-center justify-center h-full">
                    <div
                      style={{
                        width: "min(390px, calc(100vw - 100px))",
                        height: "min(844px, calc(100vh - 120px))",
                        border: "8px solid oklch(0.25 0.04 285)",
                        borderRadius: "2.5rem",
                        overflow: "hidden",
                        boxShadow:
                          "0 0 0 1px oklch(0.35 0.08 285 / 0.5), 0 24px 60px rgba(0,0,0,0.7), 0 0 80px oklch(0.52 0.28 285 / 0.15)",
                        background: "#000",
                        position: "relative",
                      }}
                    >
                      {/* Notch */}
                      <div
                        style={{
                          position: "absolute",
                          top: 0,
                          left: "50%",
                          transform: "translateX(-50%)",
                          width: "120px",
                          height: "28px",
                          background: "#000",
                          borderRadius: "0 0 18px 18px",
                          zIndex: 10,
                          pointerEvents: "none",
                        }}
                      />
                      {/* Screen */}
                      <iframe
                        ref={iframeRef}
                        srcDoc={html}
                        title="App Preview"
                        className="w-full h-full border-0"
                        sandbox="allow-scripts allow-forms allow-same-origin"
                        data-ocid="app_builder.canvas_target"
                      />
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex-1 overflow-auto p-4">
                <pre
                  className="text-xs font-mono text-green-400 whitespace-pre-wrap break-all leading-relaxed"
                  style={{ fontFamily: "GeistMono, JetBrains Mono, monospace" }}
                >
                  {html}
                </pre>
              </div>
            )
          ) : (
            <div className="flex-1 flex items-center justify-center flex-col gap-3 text-muted-foreground">
              <Smartphone className="w-10 h-10 opacity-30" />
              <p className="text-sm">Your app preview will appear here</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
