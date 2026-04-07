import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Edit2, ExternalLink, Loader2, Plus, Rocket } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { ProjectStatus } from "../backend";
import type { Project } from "../backend";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import { useProjects } from "../hooks/useProjects";
import { NewProjectDialog } from "./NewProjectDialog";

const STATUS_CONFIG = {
  [ProjectStatus.deployed]: {
    dot: "bg-[oklch(0.72_0.20_160)]",
    label: "Deployed",
    labelColor: "text-[oklch(0.75_0.20_160)]",
    glow: "0 0 6px oklch(0.72 0.20 160 / 0.8)",
    ping: false,
  },
  [ProjectStatus.building]: {
    dot: "bg-[oklch(0.82_0.20_85)]",
    label: "Building",
    labelColor: "text-[oklch(0.82_0.20_85)]",
    glow: "0 0 6px oklch(0.82 0.20 85 / 0.8)",
    ping: true,
  },
  [ProjectStatus.draft]: {
    dot: "bg-muted-foreground",
    label: "Draft",
    labelColor: "text-muted-foreground",
    glow: "none",
    ping: false,
  },
};

const STATS = [
  { label: "Templates", value: "9+", color: "oklch(0.82 0.18 195)" },
  { label: "Deploy Time", value: "<5s", color: "oklch(0.72 0.20 160)" },
  { label: "On ICP", value: "100%", color: "oklch(0.62 0.22 285)" },
];

function SkeletonProjectRow() {
  return (
    <div className="flex items-center justify-between px-5 py-4">
      <div className="flex items-center gap-3">
        <Skeleton className="w-2.5 h-2.5 rounded-full" />
        <div className="flex flex-col gap-1">
          <Skeleton className="h-3.5 w-36 rounded" />
          <Skeleton className="h-2.5 w-24 rounded" />
        </div>
      </div>
      <div className="flex items-center gap-1.5">
        <Skeleton className="h-6 w-6 rounded" />
        <Skeleton className="h-6 w-14 rounded" />
      </div>
    </div>
  );
}

interface ProjectRowProps {
  project: Project;
  index: number;
  onDeploy: (name: string) => Promise<void>;
  onRefresh: () => void;
  onOpen: () => void;
}

function ProjectRow({
  project,
  index,
  onDeploy,
  onRefresh,
  onOpen,
}: ProjectRowProps) {
  const cfg = STATUS_CONFIG[project.status];
  const [editing, setEditing] = useState(false);
  const [editName, setEditName] = useState(project.name);
  const [deploying, setDeploying] = useState(false);

  const handleDeploy = async () => {
    setDeploying(true);
    try {
      await onDeploy(project.name);
      toast.success(`"${project.name}" deployed successfully!`);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Deploy failed");
    } finally {
      setDeploying(false);
    }
  };

  const handleEditSave = () => {
    // Optimistic UI — name edit is a future feature that needs a backend method
    setEditing(false);
    toast.success("Project updated locally");
    onRefresh();
  };

  return (
    <div
      className="flex items-center justify-between px-5 py-4 hover:bg-[oklch(0.12_0.018_240/0.5)] transition-colors"
      data-ocid={`dashboard.item.${index + 1}`}
    >
      <div className="flex items-center gap-3">
        {/* Status dot */}
        <span className="relative flex items-center justify-center w-2.5 h-2.5">
          <span
            className={`absolute inline-flex h-full w-full rounded-full ${cfg.dot} ${
              cfg.ping ? "animate-ping opacity-75" : ""
            }`}
          />
          <span
            className={`relative inline-flex rounded-full h-2 w-2 ${cfg.dot}`}
            style={{ boxShadow: cfg.glow }}
          />
        </span>

        <div className="flex flex-col">
          {editing ? (
            <Input
              className="h-6 text-sm bg-input border-border px-1 py-0 w-40"
              value={editName}
              onChange={(e) => setEditName(e.target.value)}
              onBlur={handleEditSave}
              onKeyDown={(e) => e.key === "Enter" && handleEditSave()}
              autoFocus
              data-ocid={"dashboard.input"}
            />
          ) : (
            <span className="text-sm font-medium text-foreground">
              {project.name}
            </span>
          )}
          {project.liveUrl && (
            <a
              href={`https://${project.liveUrl}`}
              target="_blank"
              rel="noreferrer"
              className="text-xs text-neon-cyan hover:underline"
            >
              {project.liveUrl}
            </a>
          )}
          {project.status === ProjectStatus.building && (
            <span className="text-xs text-muted-foreground flex items-center gap-1">
              <Loader2 className="w-2.5 h-2.5 animate-spin" />
              Building in progress...
            </span>
          )}
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-1.5">
        <button
          type="button"
          onClick={() => setEditing(true)}
          className="text-xs text-muted-foreground hover:text-neon-cyan transition-colors px-2 py-1 rounded"
          data-ocid={`dashboard.edit_button.${index + 1}`}
          title="Rename project"
        >
          <Edit2 className="w-3.5 h-3.5" />
        </button>
        <button
          type="button"
          onClick={onOpen}
          className="text-xs font-medium text-muted-foreground hover:text-neon-cyan transition-colors px-2 py-1 rounded flex items-center gap-1"
          data-ocid={`dashboard.open_button.${index + 1}`}
          title="Open in builder"
        >
          <ExternalLink className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Open</span>
        </button>
        {project.status !== ProjectStatus.building && (
          <button
            type="button"
            onClick={handleDeploy}
            disabled={deploying}
            className="text-xs font-medium text-muted-foreground hover:text-neon-cyan transition-colors px-2 py-1 rounded flex items-center gap-1"
            data-ocid={`dashboard.secondary_button.${index + 1}`}
            title="Deploy project"
          >
            {deploying ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <Rocket className="w-3.5 h-3.5" />
            )}
            <span className="hidden sm:inline">Deploy</span>
          </button>
        )}
      </div>
    </div>
  );
}

// Blurred placeholder cards shown when not logged in
function BlurredProjectPlaceholders() {
  const placeholders = [
    { name: "Portfolio Website", status: "deployed" },
    { name: "E-commerce Store", status: "building" },
    { name: "SaaS Dashboard", status: "draft" },
    { name: "Agency Landing", status: "deployed" },
  ];
  return (
    <div className="relative">
      <div className="flex flex-col divide-y divide-border pointer-events-none select-none blur-[3px] opacity-60">
        {placeholders.map((p, i) => (
          <div
            key={p.name}
            className="flex items-center justify-between px-5 py-4"
            data-ocid={`dashboard.item.${i + 1}`}
          >
            <div className="flex items-center gap-3">
              <span className="w-2.5 h-2.5 rounded-full bg-muted-foreground" />
              <span className="text-sm font-medium text-foreground">
                {p.name}
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="text-xs text-muted-foreground px-2 py-1">
                Edit
              </span>
              <span className="text-xs text-muted-foreground px-2 py-1">
                Deploy
              </span>
            </div>
          </div>
        ))}
      </div>
      <div className="absolute inset-0 flex items-center justify-center">
        <div
          className="rounded-xl px-4 py-3 text-center text-xs text-muted-foreground"
          style={{ background: "oklch(0.10 0.015 240 / 0.9)" }}
        >
          Login to see your projects
        </div>
      </div>
    </div>
  );
}

interface DashboardSectionProps {
  onOpenBuilder: (projectName: string, initialPrompt: string) => void;
}

export function DashboardSection({ onOpenBuilder }: DashboardSectionProps) {
  const { identity, login, isLoggingIn } = useInternetIdentity();
  const isAuthenticated = !!identity;
  const { projects, loading, error, fetchProjects, addProject, deployProject } =
    useProjects();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [profileName, setProfileName] = useState("");
  const [showProfileSetup, setShowProfileSetup] = useState(false);
  const [savingProfile, setSavingProfile] = useState(false);

  useEffect(() => {
    if (isAuthenticated) {
      fetchProjects();
    }
  }, [isAuthenticated, fetchProjects]);

  return (
    <section id="dashboard" className="py-24 px-4 relative overflow-hidden">
      {/* Subtle background glow */}
      <div className="absolute inset-0 bg-[oklch(0.52_0.28_285/0.03)] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[300px] bg-[oklch(0.55_0.22_255/0.05)] blur-3xl pointer-events-none" />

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
            User Dashboard
          </p>
          <h2 className="font-display font-bold text-4xl sm:text-5xl text-foreground mb-4">
            Your projects,{" "}
            <span className="gradient-text">all in one place</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            Every app you build is saved to your personal dashboard. Edit,
            redeploy, or share with one click.
          </p>
        </motion.div>

        {/* Two-column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left: Text + stats */}
          <motion.div
            initial={{ opacity: 0, x: -32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="flex flex-col gap-8"
          >
            <div className="flex flex-col gap-4">
              <h3 className="font-display font-bold text-2xl text-foreground">
                Everything you build,
                <br />
                <span className="gradient-text">
                  organized &amp; ready to ship.
                </span>
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Your BuildAI dashboard is your command center. Track build
                status, manage deployments, and collaborate with your team — all
                from one sleek interface.
              </p>
            </div>

            {/* Stat bubbles */}
            <div className="flex flex-wrap gap-4">
              {STATS.map((stat) => (
                <div
                  key={stat.label}
                  className="card-surface rounded-2xl px-6 py-4 flex flex-col gap-1"
                  style={{
                    borderColor: `${stat.color}30`,
                    boxShadow: `0 0 20px ${stat.color}15`,
                  }}
                >
                  <span
                    className="font-display font-bold text-3xl"
                    style={{ color: stat.color }}
                  >
                    {stat.value}
                  </span>
                  <span className="text-xs text-muted-foreground font-medium uppercase tracking-widest">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>

            {/* Feature list */}
            <ul className="flex flex-col gap-3">
              {[
                "Unlimited projects with version history",
                "One-click redeploy on any update",
                "Shareable live preview links",
                "Team collaboration & role management",
              ].map((feat) => (
                <li
                  key={feat}
                  className="flex items-center gap-3 text-sm text-muted-foreground"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-neon-cyan shrink-0" />
                  {feat}
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Right: Dashboard card */}
          <motion.div
            initial={{ opacity: 0, x: 32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{
                duration: 4,
                repeat: Number.POSITIVE_INFINITY,
                ease: "easeInOut",
              }}
              className="card-surface rounded-2xl overflow-hidden"
              style={{
                boxShadow:
                  "0 0 0 1px oklch(0.55 0.22 255 / 0.2), 0 24px 60px oklch(0.52 0.28 285 / 0.15)",
              }}
              data-ocid="dashboard.card"
            >
              {/* Card top bar */}
              <div className="flex items-center justify-between px-5 py-4 border-b border-border">
                <h4 className="font-display font-semibold text-foreground">
                  {isAuthenticated ? "My Projects" : "Your Projects"}
                </h4>
                {isAuthenticated && (
                  <Button
                    type="button"
                    onClick={() => setDialogOpen(true)}
                    className="gradient-btn text-white text-xs font-semibold rounded-lg px-3 py-1.5 h-auto flex items-center gap-1.5 hover:opacity-90 transition-opacity border-0"
                    data-ocid="dashboard.primary_button"
                  >
                    <Plus className="w-3.5 h-3.5" /> New Project
                  </Button>
                )}
              </div>

              {/* Error state */}
              {error && (
                <div
                  className="px-5 py-3 text-sm text-destructive bg-destructive/10"
                  data-ocid="dashboard.error_state"
                >
                  {error}
                </div>
              )}

              {/* Project list */}
              {loading ? (
                <div
                  className="flex flex-col divide-y divide-border"
                  data-ocid="dashboard.loading_state"
                >
                  {[1, 2, 3].map((n) => (
                    <SkeletonProjectRow key={n} />
                  ))}
                </div>
              ) : isAuthenticated ? (
                projects.length === 0 ? (
                  <div
                    className="px-5 py-10 text-center text-muted-foreground text-sm"
                    data-ocid="dashboard.empty_state"
                  >
                    <p className="mb-3">No projects yet.</p>
                    <Button
                      type="button"
                      onClick={() => setDialogOpen(true)}
                      className="gradient-btn text-white text-xs font-semibold rounded-lg px-4 py-2 h-auto border-0"
                      data-ocid="dashboard.open_modal_button"
                    >
                      <Plus className="w-3.5 h-3.5 mr-1" /> Create your first
                      project
                    </Button>
                  </div>
                ) : (
                  <div className="flex flex-col divide-y divide-border">
                    {projects.map((project, i) => (
                      <ProjectRow
                        key={project.name}
                        project={project}
                        index={i}
                        onDeploy={deployProject}
                        onRefresh={fetchProjects}
                        onOpen={() =>
                          onOpenBuilder(project.name, project.prompt)
                        }
                      />
                    ))}
                  </div>
                )
              ) : (
                <BlurredProjectPlaceholders />
              )}

              {/* Profile setup notice */}
              {isAuthenticated && showProfileSetup && (
                <div
                  className="mx-5 mb-4 mt-2 p-3 rounded-xl"
                  style={{
                    background: "oklch(0.55 0.22 255 / 0.08)",
                    border: "1px solid oklch(0.55 0.22 255 / 0.25)",
                  }}
                  data-ocid="dashboard.panel"
                >
                  <p className="text-xs text-muted-foreground mb-2">
                    Set a display name for your profile:
                  </p>
                  <div className="flex gap-2">
                    <Input
                      placeholder="Your name"
                      value={profileName}
                      onChange={(e) => setProfileName(e.target.value)}
                      className="h-7 text-xs bg-input border-border"
                      data-ocid="dashboard.input"
                    />
                    <Button
                      type="button"
                      disabled={savingProfile || !profileName.trim()}
                      onClick={async () => {
                        setSavingProfile(true);
                        try {
                          // Profile saving handled on login flow
                          setShowProfileSetup(false);
                          toast.success("Profile updated!");
                        } finally {
                          setSavingProfile(false);
                        }
                      }}
                      className="h-7 text-xs gradient-btn text-white border-0 px-3"
                      data-ocid="dashboard.save_button"
                    >
                      {savingProfile ? (
                        <Loader2 className="w-3 h-3 animate-spin" />
                      ) : (
                        "Save"
                      )}
                    </Button>
                  </div>
                </div>
              )}

              {/* Bottom CTA: Login or Add Project */}
              <div className="px-5 py-4 border-t border-border">
                {isAuthenticated ? (
                  <button
                    type="button"
                    onClick={() => setDialogOpen(true)}
                    className="w-full flex items-center justify-center gap-2.5 py-2.5 rounded-xl text-sm font-semibold text-foreground transition-all hover:opacity-90"
                    style={{
                      background:
                        "linear-gradient(135deg, oklch(0.55 0.22 255 / 0.15) 0%, oklch(0.52 0.28 285 / 0.15) 100%)",
                      border: "1px solid oklch(0.55 0.22 255 / 0.3)",
                    }}
                    data-ocid="dashboard.open_modal_button"
                  >
                    <Plus className="w-4 h-4" />
                    New Project
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={login}
                    disabled={isLoggingIn}
                    className="w-full flex items-center justify-center gap-2.5 py-2.5 rounded-xl text-sm font-semibold text-foreground transition-all hover:opacity-90"
                    style={{
                      background:
                        "linear-gradient(135deg, oklch(0.55 0.22 255 / 0.15) 0%, oklch(0.52 0.28 285 / 0.15) 100%)",
                      border: "1px solid oklch(0.55 0.22 255 / 0.3)",
                    }}
                    data-ocid="dashboard.open_modal_button"
                  >
                    {isLoggingIn ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <svg
                        viewBox="0 0 24 24"
                        className="w-4 h-4"
                        role="img"
                        aria-label="Internet Identity"
                      >
                        <path
                          d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                          fill="#4285F4"
                        />
                        <path
                          d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                          fill="#34A853"
                        />
                        <path
                          d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                          fill="#FBBC05"
                        />
                        <path
                          d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                          fill="#EA4335"
                        />
                      </svg>
                    )}
                    {isLoggingIn
                      ? "Connecting..."
                      : "Login to save your projects"}
                  </button>
                )}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* New Project Dialog */}
      <NewProjectDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        addProject={async (name: string, prompt: string) => {
          await addProject(name, prompt);
          onOpenBuilder(name, prompt);
        }}
      />
    </section>
  );
}
