import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { trpc } from "@/lib/trpc";

export function useHabits() {
  const queryClient = useQueryClient();

  const { data: habits = [], isLoading } = useQuery({
    queryKey: ["habits"],
    queryFn: async () => {
      try {
        return await trpc.habits.list.query();
      } catch (error) {
        console.error("Error fetching habits:", error);
        return [];
      }
    },
  });

  const createMutation = useMutation({
    mutationFn: (data: any) =>
      trpc.habits.create.mutate(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["habits"] });
    },
  });

  const updateMutation = useMutation({
    mutationFn: (data: any) =>
      trpc.habits.update.mutate(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["habits"] });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (data: any) =>
      trpc.habits.delete.mutate(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["habits"] });
    },
  });

  const logCompletionMutation = useMutation({
    mutationFn: (data: any) =>
      trpc.habits.logCompletion.mutate(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["habits"] });
    },
  });

  return {
    habits,
    isLoading,
    createHabit: createMutation.mutate,
    updateHabit: updateMutation.mutate,
    deleteHabit: deleteMutation.mutate,
    logCompletion: logCompletionMutation.mutate,
    isCreating: createMutation.isPending,
    isUpdating: updateMutation.isPending,
    isDeleting: deleteMutation.isPending,
  };
}
