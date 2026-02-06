import { useAppContext } from "@/lib/app-context";
import { Goal } from "@/shared/types";
import { generateId } from "@/lib/utils";

export function useGoals() {
  const { state, dispatch } = useAppContext();

  const addGoal = (goal: Omit<Goal, "id" | "createdAt" | "updatedAt">) => {
    const newGoal: Goal = {
      ...goal,
      id: generateId(),
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };
    dispatch({ type: "SET_GOALS", payload: [...state.goals, newGoal] });
    return newGoal;
  };

  const updateGoal = (id: string, updates: Partial<Goal>) => {
    const updated = state.goals.map((g) =>
      g.id === id ? { ...g, ...updates, updatedAt: Date.now() } : g
    );
    dispatch({ type: "SET_GOALS", payload: updated });
  };

  const deleteGoal = (id: string) => {
    dispatch({ type: "SET_GOALS", payload: state.goals.filter((g) => g.id !== id) });
  };

  const updateProgress = (id: string, progress: number) => {
    updateGoal(id, { progress: Math.min(100, Math.max(0, progress)) });
  };

  return {
    goals: state.goals,
    addGoal,
    updateGoal,
    deleteGoal,
    updateProgress,
  };
}
