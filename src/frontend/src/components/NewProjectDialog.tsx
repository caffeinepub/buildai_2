import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Loader2 } from "lucide-react";
import { useState } from "react";
import type { useProjects } from "../hooks/useProjects";

interface NewProjectDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  addProject: ReturnType<typeof useProjects>["addProject"];
}

export function NewProjectDialog({
  open,
  onOpenChange,
  addProject,
}: NewProjectDialogProps) {
  const [name, setName] = useState("");
  const [prompt, setPrompt] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [nameError, setNameError] = useState("");

  const handleSubmit = async () => {
    if (!name.trim()) {
      setNameError("Project name is required");
      return;
    }
    setNameError("");
    setSubmitting(true);
    try {
      await addProject(name.trim(), prompt.trim());
      setName("");
      setPrompt("");
      onOpenChange(false);
    } catch (err) {
      setNameError(
        err instanceof Error ? err.message : "Failed to create project",
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleClose = () => {
    if (submitting) return;
    setName("");
    setPrompt("");
    setNameError("");
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent
        className="card-surface border-border max-w-md"
        data-ocid="new_project.dialog"
      >
        <DialogHeader>
          <DialogTitle className="font-display text-xl text-foreground">
            Create New Project
          </DialogTitle>
          <DialogDescription className="text-muted-foreground">
            Give your project a name and describe what you want to build.
          </DialogDescription>
        </DialogHeader>

        <div className="flex flex-col gap-5 py-2">
          <div className="flex flex-col gap-2">
            <Label htmlFor="project-name" className="text-sm text-foreground">
              Project Name
            </Label>
            <Input
              id="project-name"
              placeholder="My Awesome App"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (nameError) setNameError("");
              }}
              className="bg-input border-border focus-visible:ring-ring"
              data-ocid="new_project.input"
              disabled={submitting}
            />
            {nameError && (
              <p
                className="text-xs text-destructive"
                data-ocid="new_project.error_state"
              >
                {nameError}
              </p>
            )}
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="project-prompt" className="text-sm text-foreground">
              Describe what to build{" "}
              <span className="text-muted-foreground">(optional)</span>
            </Label>
            <Textarea
              id="project-prompt"
              placeholder="Build a portfolio website with dark theme, hero section, projects grid, and contact form..."
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              className="bg-input border-border focus-visible:ring-ring resize-none min-h-[100px]"
              data-ocid="new_project.textarea"
              disabled={submitting}
            />
          </div>
        </div>

        <DialogFooter className="gap-2">
          <Button
            type="button"
            variant="ghost"
            onClick={handleClose}
            disabled={submitting}
            className="text-muted-foreground hover:text-foreground"
            data-ocid="new_project.cancel_button"
          >
            Cancel
          </Button>
          <Button
            type="button"
            onClick={handleSubmit}
            disabled={submitting || !name.trim()}
            className="gradient-btn text-white border-0 hover:opacity-90 transition-opacity"
            data-ocid="new_project.submit_button"
          >
            {submitting ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Creating...
              </>
            ) : (
              "Create Project"
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
