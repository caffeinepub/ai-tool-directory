import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { SearchResult, Tool } from "../backend.d";
import { useActor } from "./useActor";

export function useInitialize() {
  const { actor, isFetching } = useActor();
  return useQuery({
    queryKey: ["initialize"],
    queryFn: async () => {
      if (!actor) return null;
      await actor.initialize();
      return true;
    },
    enabled: !!actor && !isFetching,
    staleTime: Number.POSITIVE_INFINITY,
    retry: 1,
  });
}

export function useAllCategories() {
  const { actor, isFetching } = useActor();
  return useQuery<string[]>({
    queryKey: ["categories"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllCategories();
    },
    enabled: !!actor && !isFetching,
    staleTime: 5 * 60 * 1000,
  });
}

export function useListAllTools(
  searchText: string | null,
  categoryFilter: string | null,
) {
  const { actor, isFetching } = useActor();
  return useQuery<SearchResult>({
    queryKey: ["tools", searchText, categoryFilter],
    queryFn: async () => {
      if (!actor) return { tools: [], totalResults: BigInt(0) };
      return actor.listAllTools(searchText, categoryFilter);
    },
    enabled: !!actor && !isFetching,
    staleTime: 30 * 1000,
  });
}

export function useFeaturedTools() {
  const { actor, isFetching } = useActor();
  return useQuery<Tool[]>({
    queryKey: ["featured-tools"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getFeaturedTools();
    },
    enabled: !!actor && !isFetching,
    staleTime: 60 * 1000,
  });
}

export function useTotalToolCount() {
  const { actor, isFetching } = useActor();
  return useQuery<bigint>({
    queryKey: ["total-count"],
    queryFn: async () => {
      if (!actor) return BigInt(0);
      return actor.getTotalToolCount();
    },
    enabled: !!actor && !isFetching,
    staleTime: 60 * 1000,
  });
}

export function useToolById(id: bigint | null) {
  const { actor, isFetching } = useActor();
  return useQuery<Tool | null>({
    queryKey: ["tool", id?.toString()],
    queryFn: async () => {
      if (!actor || id === null) return null;
      return actor.getToolById(id);
    },
    enabled: !!actor && !isFetching && id !== null,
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
      // Cancel any outgoing refetches
      await queryClient.cancelQueries({ queryKey: ["tools"] });

      // Optimistic update: increment upvote count for all cached tool lists
      const previousData = new Map();

      const entries = queryClient.getQueriesData<SearchResult>({
        queryKey: ["tools"],
      });
      for (const [key, data] of entries) {
        if (data) {
          previousData.set(key, data);
          queryClient.setQueryData<SearchResult>(key as string[], {
            ...data,
            tools: data.tools.map((t) =>
              t.id === id ? { ...t, upvotes: t.upvotes + BigInt(1) } : t,
            ),
          });
        }
      }

      return { previousData };
    },
    onError: (_err, _id, context) => {
      // Rollback on error
      if (context?.previousData) {
        for (const [key, data] of context.previousData) {
          queryClient.setQueryData(key as string[], data);
        }
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["tools"] });
      queryClient.invalidateQueries({ queryKey: ["featured-tools"] });
    },
  });
}

export function useAddTool() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: {
      name: string;
      description: string;
      longDescription: string;
      category: string;
      tags: string[];
      websiteUrl: string;
      pricingModel: string;
      featured: boolean;
    }) => {
      if (!actor) throw new Error("No actor");
      return actor.addTool(
        params.name,
        params.description,
        params.longDescription,
        params.category,
        params.tags,
        params.websiteUrl,
        params.pricingModel,
        params.featured,
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tools"] });
      queryClient.invalidateQueries({ queryKey: ["categories"] });
      queryClient.invalidateQueries({ queryKey: ["total-count"] });
      queryClient.invalidateQueries({ queryKey: ["featured-tools"] });
    },
  });
}
