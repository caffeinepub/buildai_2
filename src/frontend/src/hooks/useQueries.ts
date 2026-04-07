import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { FAQItem } from "../backend.d";
import { useActor } from "./useActor";

export function useGetAllFAQs() {
  const { actor, isFetching } = useActor();
  return useQuery<FAQItem[]>({
    queryKey: ["faqs"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllFAQs();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAddBuildPrompt() {
  const { actor } = useActor();
  return useMutation({
    mutationFn: async (prompt: string) => {
      if (!actor) throw new Error("Actor not available");
      return actor.addBuildPrompt(prompt);
    },
  });
}

export function useAddSignup() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ name, email }: { name: string; email: string }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.addSignup(name, email);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["signups"] });
    },
  });
}
