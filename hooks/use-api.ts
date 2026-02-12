import { trpc } from "@/lib/trpc";

export function useHabits() {
  const query = trpc.habits.list.useQuery();
  const createMutation = trpc.habits.create.useMutation();
  const updateMutation = trpc.habits.update.useMutation();
  const deleteMutation = trpc.habits.delete.useMutation();
  const logMutation = trpc.habits.logCompletion.useMutation();

  return {
    habits: query.data || [],
    isLoading: query.isLoading,
    error: query.error,
    refetch: query.refetch,
    create: createMutation.mutateAsync,
    update: updateMutation.mutateAsync,
    delete: deleteMutation.mutateAsync,
    log: logMutation.mutateAsync,
  };
}

export function useTasks() {
  const query = trpc.tasks.list.useQuery();
  const createMutation = trpc.tasks.create.useMutation();
  const updateMutation = trpc.tasks.update.useMutation();
  const deleteMutation = trpc.tasks.delete.useMutation();

  return {
    tasks: query.data || [],
    isLoading: query.isLoading,
    error: query.error,
    refetch: query.refetch,
    create: createMutation.mutateAsync,
    update: updateMutation.mutateAsync,
    delete: deleteMutation.mutateAsync,
  };
}

export function useGoals() {
  const query = trpc.goals.list.useQuery();
  const createMutation = trpc.goals.create.useMutation();
  const updateMutation = trpc.goals.update.useMutation();
  const deleteMutation = trpc.goals.delete.useMutation();

  return {
    goals: query.data || [],
    isLoading: query.isLoading,
    error: query.error,
    refetch: query.refetch,
    create: createMutation.mutateAsync,
    update: updateMutation.mutateAsync,
    delete: deleteMutation.mutateAsync,
  };
}

export function useTransactions() {
  const query = trpc.transactions.list.useQuery();
  const createMutation = trpc.transactions.create.useMutation();
  const updateMutation = trpc.transactions.update.useMutation();
  const deleteMutation = trpc.transactions.delete.useMutation();

  return {
    transactions: query.data || [],
    isLoading: query.isLoading,
    error: query.error,
    refetch: query.refetch,
    create: createMutation.mutateAsync,
    update: updateMutation.mutateAsync,
    delete: deleteMutation.mutateAsync,
  };
}

export function useDiary() {
  const query = trpc.diary.list.useQuery();
  const createMutation = trpc.diary.create.useMutation();
  const updateMutation = trpc.diary.update.useMutation();
  const deleteMutation = trpc.diary.delete.useMutation();

  return {
    entries: query.data || [],
    isLoading: query.isLoading,
    error: query.error,
    refetch: query.refetch,
    create: createMutation.mutateAsync,
    update: updateMutation.mutateAsync,
    delete: deleteMutation.mutateAsync,
  };
}

export function useNotes() {
  const query = trpc.notes.list.useQuery();
  const createMutation = trpc.notes.create.useMutation();
  const updateMutation = trpc.notes.update.useMutation();
  const deleteMutation = trpc.notes.delete.useMutation();

  return {
    notes: query.data || [],
    isLoading: query.isLoading,
    error: query.error,
    refetch: query.refetch,
    create: createMutation.mutateAsync,
    update: updateMutation.mutateAsync,
    delete: deleteMutation.mutateAsync,
  };
}

export function usePomodoro() {
  const query = trpc.pomodoro.list.useQuery();
  const createMutation = trpc.pomodoro.create.useMutation();

  return {
    sessions: query.data || [],
    isLoading: query.isLoading,
    error: query.error,
    refetch: query.refetch,
    create: createMutation.mutateAsync,
  };
}

export function useMemories() {
  const query = trpc.memories.list.useQuery();
  const createMutation = trpc.memories.create.useMutation();
  const updateMutation = trpc.memories.update.useMutation();
  const deleteMutation = trpc.memories.delete.useMutation();

  return {
    memories: query.data || [],
    isLoading: query.isLoading,
    error: query.error,
    refetch: query.refetch,
    create: createMutation.mutateAsync,
    update: updateMutation.mutateAsync,
    delete: deleteMutation.mutateAsync,
  };
}
