import { useAppContext } from "@/lib/app-context";
import { Task } from "@/shared/types";
import { generateId } from "@/lib/utils";

export function useTasks() {
  const { state, dispatch } = useAppContext();

  const addTask = (task: Omit<Task, "id" | "createdAt" | "updatedAt">) => {
    const newTask: Task = {
      ...task,
      id: generateId(),
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };
    dispatch({ type: "SET_TASKS", payload: [...state.tasks, newTask] });
    return newTask;
  };

  const updateTask = (id: string, updates: Partial<Task>) => {
    const updated = state.tasks.map((t) =>
      t.id === id ? { ...t, ...updates, updatedAt: Date.now() } : t
    );
    dispatch({ type: "SET_TASKS", payload: updated });
  };

  const deleteTask = (id: string) => {
    dispatch({ type: "SET_TASKS", payload: state.tasks.filter((t) => t.id !== id) });
  };

  const toggleTaskStatus = (id: string) => {
    const task = state.tasks.find((t) => t.id === id);
    if (task) {
      const newStatus = task.status === "completed" ? "pending" : "completed";
      updateTask(id, { status: newStatus });
    }
  };

  return {
    tasks: state.tasks,
    addTask,
    updateTask,
    deleteTask,
    toggleTaskStatus,
  };
}
