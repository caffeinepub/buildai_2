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
} from "lucide-react";
import { motion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { ProjectStatus } from "../backend";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import { useProjects } from "../hooks/useProjects";
import { generateWebsite } from "../utils/websiteGenerator";

interface BuilderPageProps {
  projectName: string;
  initialPrompt: string;
  onBack: () => void;
}

const QUICK_TEMPLATES = [
  {
    label: "Portfolio",
    prompt:
      "Build a personal portfolio website for a developer with hero, projects grid, skills, and contact section",
  },
  {
    label: "SaaS",
    prompt:
      "Create a SaaS product landing page with features, pricing tiers, and signup CTA",
  },
  {
    label: "E-commerce",
    prompt:
      "Build an online shop with product grid, categories, and cart functionality",
  },
  {
    label: "Blog",
    prompt:
      "Create a blog website with featured posts, categories, and newsletter signup",
  },
  {
    label: "Agency",
    prompt:
      "Build a creative agency website with services, testimonials, and contact form",
  },
  {
    label: "Restaurant",
    prompt:
      "Create a restaurant website with menu, gallery, and reservation form",
  },
  {
    label: "Fitness",
    prompt:
      "Build a gym and fitness website with classes, trainers, and pricing",
  },
  {
    label: "Anime Store",
    prompt:
      "Create an anime merchandise store with product listing, future drops, and cart",
  },
];

const QUICK_ACTIONS = [
  "Make it more professional",
  "Add dark theme",
  "Make it minimal",
  "Add more sections",
  "Make it bold and colorful",
];

export function BuilderPage({
  projectName,
  initialPrompt,
  onBack,
}: BuilderPageProps) {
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
  const iframeRef = useRef<HTMLIFrameElement>(null);

  const runGenerate = useCallback(
    (p: string) => {
      setIsGenerating(true);
      // Simulate a short build delay for UX
      setTimeout(() => {
        const generated = generateWebsite(p || projectName, projectName);
        setHtml(generated);
        setIsGenerating(false);
      }, 1200);
    },
    [projectName],
  );

  // Capture stable initial values via refs to avoid exhaustive-deps
  const initDoneRef = useRef(false);
  const initialPromptRef = useRef(initialPrompt);
  const projectNameRef = useRef(projectName);
  const isAuthRef = useRef(isAuthenticated);
  const loadHtmlRef = useRef(loadHtml);
  const runGenerateRef = useRef(runGenerate);

  // On mount only: load saved HTML or generate fresh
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
        const saved = await load(pName);
        if (!cancelled) {
          if (saved) {
            setHtml(saved);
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
      await saveHtml(projectName, html);
      setSavedOnce(true);
      toast.success("Project saved successfully!");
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
      // Save first if not saved
      if (!savedOnce && html) {
        await saveHtml(projectName, html);
      }
      await deployProject(projectName);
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
      style={{ background: "oklch(0.07 0.012 240)" }}
    >
      {/* Top bar */}
      <div
        className="flex items-center justify-between px-4 h-14 border-b shrink-0"
        style={{
          background: "oklch(0.09 0.015 240)",
          borderColor: "oklch(0.22 0.03 240)",
        }}
      >
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onBack}
            className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="hidden sm:inline">Back</span>
          </button>
          <span
            className="hidden sm:block w-px h-5"
            style={{ background: "oklch(0.25 0.03 240)" }}
          />
          <span className="font-semibold text-sm text-foreground truncate max-w-[180px]">
            {projectName}
          </span>
        </div>

        <div className="flex items-center gap-2">
          {/* Preview / Code tabs */}
          <div
            className="hidden sm:flex items-center rounded-lg p-0.5 gap-0.5"
            style={{ background: "oklch(0.12 0.018 240)" }}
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
                  ? { background: "oklch(0.17 0.025 240)" }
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
                  ? { background: "oklch(0.17 0.025 240)" }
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
            className="gradient-btn text-white border-0 text-xs font-semibold gap-1.5 hover:opacity-90 transition-opacity"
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
            background: "oklch(0.09 0.015 240)",
            borderColor: "oklch(0.22 0.03 240)",
          }}
        >
          <div className="w-[320px] h-full flex flex-col overflow-y-auto">
            <div className="p-4 flex flex-col gap-4">
              {/* Prompt */}
              <div>
                <label
                  htmlFor="builder-prompt"
                  className="text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-2 block"
                >
                  Describe your website
                </label>
                <Textarea
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder="A portfolio website for a UI designer with dark theme, hero section, project grid and contact form..."
                  id="builder-prompt"
                  className="bg-input border-border resize-none text-sm min-h-[100px] focus-visible:ring-ring"
                  data-ocid="builder.textarea"
                />
              </div>

              <Button
                type="button"
                onClick={handleRegenerate}
                disabled={isGenerating}
                className="gradient-btn text-white border-0 w-full font-semibold gap-2 hover:opacity-90 transition-opacity"
                data-ocid="builder.generate_button"
              >
                {isGenerating ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" /> Generating...
                  </>
                ) : (
                  <>
                    <RefreshCw className="w-4 h-4" /> Regenerate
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
                      className="text-xs px-2.5 py-1 rounded-full border border-border text-muted-foreground hover:text-foreground hover:border-[oklch(0.55_0.22_255/0.5)] transition-all disabled:opacity-50"
                      data-ocid="builder.quick_action"
                    >
                      {action}
                    </button>
                  ))}
                </div>
              </div>

              {/* Templates */}
              <div>
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-2">
                  Templates
                </p>
                <div className="flex flex-col gap-1.5">
                  {QUICK_TEMPLATES.map((t) => (
                    <button
                      key={t.label}
                      type="button"
                      onClick={() => {
                        setPrompt(t.prompt);
                        runGenerate(t.prompt);
                      }}
                      disabled={isGenerating}
                      className="text-left px-3 py-2 rounded-lg border border-border text-sm text-muted-foreground hover:text-foreground hover:border-[oklch(0.55_0.22_255/0.4)] hover:bg-[oklch(0.12_0.018_240/0.5)] transition-all disabled:opacity-50"
                      data-ocid="builder.template_button"
                    >
                      {t.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Auth notice */}
              {!isAuthenticated && (
                <div
                  className="rounded-lg p-3 text-xs text-muted-foreground"
                  style={{
                    background: "oklch(0.55 0.22 255 / 0.07)",
                    border: "1px solid oklch(0.55 0.22 255 / 0.2)",
                  }}
                >
                  Login to save and deploy your website.
                </div>
              )}
            </div>
          </div>
        </motion.div>

        {/* Panel toggle */}
        <button
          type="button"
          onClick={() => setPanelOpen((v) => !v)}
          className="absolute left-0 top-1/2 -translate-y-1/2 z-10 w-5 h-10 flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors rounded-r-md"
          style={{
            background: "oklch(0.14 0.02 240)",
            border: "1px solid oklch(0.22 0.03 240)",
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
            <div className="flex-1 p-6 flex flex-col gap-4">
              <Skeleton className="h-12 w-2/3 rounded-lg" />
              <Skeleton className="h-6 w-1/2 rounded-lg" />
              <Skeleton className="h-40 w-full rounded-xl" />
              <div className="grid grid-cols-3 gap-4">
                <Skeleton className="h-28 rounded-xl" />
                <Skeleton className="h-28 rounded-xl" />
                <Skeleton className="h-28 rounded-xl" />
              </div>
              <Skeleton className="h-24 w-full rounded-xl" />
              <div className="flex items-center gap-2 text-muted-foreground text-sm mt-2">
                <Loader2 className="w-4 h-4 animate-spin" />
                Generating your website...
              </div>
            </div>
          ) : html ? (
            activeTab === "preview" ? (
              <iframe
                ref={iframeRef}
                srcDoc={html}
                title="Website Preview"
                className="flex-1 w-full border-0"
                sandbox="allow-scripts allow-forms allow-same-origin"
                data-ocid="builder.preview_iframe"
              />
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
              <Eye className="w-10 h-10 opacity-30" />
              <p className="text-sm">Your website preview will appear here</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
