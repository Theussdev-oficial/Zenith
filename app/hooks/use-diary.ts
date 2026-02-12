import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { trpc } from "@/lib/trpc";

export function useDiary() {
  const queryClient = useQueryClient();

  const { data: items = [], isLoading } = useQuery({
    queryKey: ["diary"],
    queryFn: async () => {
      try {
        return await trpc.diary.list.query();
      } catch (error) {
        console.error("Error fetching diary:", error);
        return [];
      }
    },
  });

  const createMutation = useMutation({
    mutationFn: (data: any) => trpc.diary.create.mutate(data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["diary"] }),
  });

  const updateMutation = useMutation({
    mutationFn: (data: any) => trpc.diary.update.mutate(data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["diary"] }),
  });

  const deleteMutation = useMutation({
    mutationFn: (data: any) => trpc.diary.delete.mutate(data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["diary"] }),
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
