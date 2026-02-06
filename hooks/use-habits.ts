import { useAppContext } from "@/lib/app-context";
import { Habit, HabitCompletion } from "@/shared/types";
import { generateId } from "@/lib/utils";

export function useHabits() {
  const { state } = useAppContext();

  const habits = state.habits;
  const completions = state.habits; // Simplified for now

  const addHabit = (habit: Omit<Habit, "id" | "createdAt" | "updatedAt">) => {
    const newHabit: Habit = {
      ...habit,
      id: generateId(),
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };
    // Dispatch action to add habit
    return newHabit;
  };

  const updateHabit = (id: string, updates: Partial<Habit>) => {
    // Dispatch action to update habit
  };

  const deleteHabit = (id: string) => {
    // Dispatch action to delete habit
  };

  const checkInHabit = (habitId: string) => {
    const completion: HabitCompletion = {
      id: generateId(),
      habitId,
      completedDate: new Date().toISOString().split("T")[0],
      createdAt: Date.now(),
    };
    // Dispatch action to add completion
    return completion;
  };

  const getHabitStreak = (habitId: string): number => {
    // Calculate streak based on completions
    return 0;
  };

  return {
    habits,
    addHabit,
    updateHabit,
    deleteHabit,
    checkInHabit,
    getHabitStreak,
  };
}
