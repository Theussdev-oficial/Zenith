import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { trpc } from "@/lib/trpc";

export function useGoals() {
  const queryClient = useQueryClient();

  const { data: items = [], isLoading } = useQuery({
    queryKey: ["goals"],
    queryFn: async () => {
      try {
        return await trpc.goals.list.query();
      } catch (error) {
        console.error("Error fetching goals:", error);
        return [];
      }
    },
  });

  const createMutation = useMutation({
    mutationFn: (data: any) => trpc.goals.create.mutate(data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["goals"] }),
  });

  const updateMutation = useMutation({
    mutationFn: (data: any) => trpc.goals.update.mutate(data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["goals"] }),
  });

  const deleteMutation = useMutation({
    mutationFn: (data: any) => trpc.goals.delete.mutate(data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["goals"] }),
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
