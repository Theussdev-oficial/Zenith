import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { trpc } from "@/lib/trpc";

export function useMemories() {
  const queryClient = useQueryClient();

  const { data: items = [], isLoading } = useQuery({
    queryKey: ["memories"],
    queryFn: async () => {
      try {
        return await trpc.memories.list.query();
      } catch (error) {
        console.error("Error fetching memories:", error);
        return [];
      }
    },
  });

  const createMutation = useMutation({
    mutationFn: (data: any) => trpc.memories.create.mutate(data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["memories"] }),
  });

  const updateMutation = useMutation({
    mutationFn: (data: any) => trpc.memories.update.mutate(data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["memories"] }),
  });

  const deleteMutation = useMutation({
    mutationFn: (data: any) => trpc.memories.delete.mutate(data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["memories"] }),
  });

  return {
    items,
    isLoading,
    create: createMutation.mutate,
    update: updateMutation.mutate,
    delete: deleteMutation.mutate,
    isCreating: createMutation.isPending,
    isUpdating: updateMutation.isPending,
    isDeleting: deleteMutation.isPending,
  };
}
