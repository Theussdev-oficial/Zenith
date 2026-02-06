import { useAppContext } from "@/lib/app-context";
import { Habit } from "@/shared/types";
import { generateId } from "@/lib/utils";

export function useHabits() {
  const { state, dispatch } = useAppContext();

  const addHabit = (habit: Omit<Habit, "id" | "createdAt" | "updatedAt">) => {
    const newHabit: Habit = {
      ...habit,
      id: generateId(),
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };
    dispatch({ type: "SET_HABITS", payload: [...state.habits, newHabit] });
    return newHabit;
  };

  const updateHabit = (id: string, updates: Partial<Habit>) => {
    const updated = state.habits.map((h) =>
      h.id === id ? { ...h, ...updates, updatedAt: Date.now() } : h
    );
    dispatch({ type: "SET_HABITS", payload: updated });
  };

  const deleteHabit = (id: string) => {
    dispatch({ type: "SET_HABITS", payload: state.habits.filter((h) => h.id !== id) });
  };

  const toggleHabitActive = (id: string) => {
    const habit = state.habits.find((h) => h.id === id);
    if (habit) {
      updateHabit(id, { isActive: !habit.isActive });
    }
  };

  return {
    habits: state.habits,
    addHabit,
    updateHabit,
    deleteHabit,
    toggleHabitActive,
  };
}
