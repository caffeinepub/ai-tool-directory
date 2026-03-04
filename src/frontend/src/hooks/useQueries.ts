import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { Category, NewToolInput, Tool } from "../backend.d";
import { useActor } from "./useActor";

export function useAllTools() {
  const { actor, isFetching } = useActor();
  return useQuery<Tool[]>({
    queryKey: ["tools", "all"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllTools();
    },
    enabled: !!actor && !isFetching,
    staleTime: 30 * 1000,
  });
}

export function useFeatureTools() {
  const { actor, isFetching } = useActor();
  return useQuery<Tool[]>({
    queryKey: ["tools", "featured"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getFeaturedTools();
    },
    enabled: !!actor && !isFetching,
    staleTime: 60 * 1000,
  });
}

export function useSearchTools(keyword: string) {
  const { actor, isFetching } = useActor();
  return useQuery<Tool[]>({
    queryKey: ["tools", "search", keyword],
    queryFn: async () => {
      if (!actor) return [];
      return actor.searchTools(keyword);
    },
    enabled: !!actor && !isFetching && keyword.length > 0,
    staleTime: 20 * 1000,
  });
}

export function useFilterByCategory(category: Category | null) {
  const { actor, isFetching } = useActor();
  return useQuery<Tool[]>({
    queryKey: ["tools", "category", category],
    queryFn: async () => {
      if (!actor || !category) return [];
      return actor.filterByCategory(category);
    },
    enabled: !!actor && !isFetching && category !== null,
    staleTime: 30 * 1000,
  });
}

export function useUpvoteTool() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error("No actor");
      await actor.upvoteTool(id);
    },
    onMutate: async (id: bigint) => {
      await queryClient.cancelQueries({ queryKey: ["tools"] });

      const previousData = new Map<string[], Tool[]>();

      const entries = queryClient.getQueriesData<Tool[]>({
        queryKey: ["tools"],
      });
      for (const [key, data] of entries) {
        if (data) {
          previousData.set(key as string[], data);
          queryClient.setQueryData<Tool[]>(key as string[], (old) =>
            old
              ? old.map((t) =>
                  t.id === id ? { ...t, upvotes: t.upvotes + BigInt(1) } : t,
                )
              : [],
          );
        }
      }

      return { previousData };
    },
    onError: (_err, _id, context) => {
      if (context?.previousData) {
        for (const [key, data] of context.previousData) {
          queryClient.setQueryData(key, data);
        }
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["tools"] });
    },
  });
}

export function useSubmitTool() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (newTool: NewToolInput) => {
      if (!actor) throw new Error("No actor");
      return actor.submitTool(newTool);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tools"] });
    },
  });
}
