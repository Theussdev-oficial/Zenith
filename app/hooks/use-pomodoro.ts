import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { trpc } from "@/lib/trpc";

export function usePomodoro() {
  const queryClient = useQueryClient();

  const { data: items = [], isLoading } = useQuery({
    queryKey: ["pomodoro"],
    queryFn: async () => {
      try {
        return await trpc.pomodoro.list.query();
      } catch (error) {
        console.error("Error fetching pomodoro:", error);
        return [];
      }
    },
  });

  const createMutation = useMutation({
    mutationFn: (data: any) => trpc.pomodoro.create.mutate(data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["pomodoro"] }),
  });

  const updateMutation = useMutation({
    mutationFn: (data: any) => trpc.pomodoro.update.mutate(data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["pomodoro"] }),
  });

  const deleteMutation = useMutation({
    mutationFn: (data: any) => trpc.pomodoro.delete.mutate(data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["pomodoro"] }),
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
