import { useCallback, useState } from "react";
import { ProjectStatus } from "../backend";
import type { Project } from "../backend";
import { useActor } from "./useActor";

export function useProjects() {
  const { actor } = useActor();
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchProjects = useCallback(async () => {
    if (!actor) return;
    setLoading(true);
    setError(null);
    try {
      const result = await actor.getOwnProjects();
      setProjects(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load projects");
    } finally {
      setLoading(false);
    }
  }, [actor]);

  const addProject = useCallback(
    async (name: string, prompt: string) => {
      if (!actor) throw new Error("Not authenticated");
      await actor.createProject(name, prompt);
      await fetchProjects();
    },
    [actor, fetchProjects],
  );

  const deployProject = useCallback(
    async (name: string) => {
      if (!actor) throw new Error("Not authenticated");
      await actor.updateProjectStatus(name, ProjectStatus.deployed);
      await fetchProjects();
    },
    [actor, fetchProjects],
  );

  const archiveProject = useCallback(
    async (name: string) => {
      if (!actor) throw new Error("Not authenticated");
      await actor.updateProjectStatus(name, ProjectStatus.draft);
      await fetchProjects();
    },
    [actor, fetchProjects],
  );

  const saveHtml = useCallback(
    async (projectName: string, html: string) => {
      if (!actor) throw new Error("Not authenticated");
      await actor.saveProjectHtml(projectName, html);
    },
    [actor],
  );

  const loadHtml = useCallback(
    async (projectName: string): Promise<string | null> => {
      if (!actor) return null;
      try {
        const result = await actor.getProjectHtml(projectName);
        return result;
      } catch {
        // Project has no HTML yet
        return null;
      }
    },
    [actor],
  );

  return {
    projects,
    loading,
    error,
    fetchProjects,
    addProject,
    deployProject,
    archiveProject,
    saveHtml,
    loadHtml,
  };
}
