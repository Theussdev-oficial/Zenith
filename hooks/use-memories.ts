import { useAppContext } from "@/lib/app-context";
import { generateId } from "@/lib/utils";

export type MemoryType = "filme" | "música" | "livro" | "série" | "jogo" | "lugar" | "pessoa" | "momento" | "outro";

export interface Memory {
  id: string;
  title: string;
  description: string;
  type: MemoryType;
  rating: number; // 1-5
  date: string; // YYYY-MM-DD
  tags: string[];
  createdAt: number;
  updatedAt: number;
}

export function useMemories() {
  const { state, dispatch } = useAppContext();

  const addMemory = (memory: Omit<Memory, "id" | "createdAt" | "updatedAt">) => {
    const newMemory: Memory = {
      ...memory,
      id: generateId(),
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };
    dispatch({ type: "SET_MEMORIES", payload: [...(state.memories || []), newMemory] });
    return newMemory;
  };

  const updateMemory = (id: string, updates: Partial<Memory>) => {
    const updated = (state.memories || []).map((m) =>
      m.id === id ? { ...m, ...updates, updatedAt: Date.now() } : m
    );
    dispatch({ type: "SET_MEMORIES", payload: updated });
  };

  const deleteMemory = (id: string) => {
    dispatch({ type: "SET_MEMORIES", payload: (state.memories || []).filter((m) => m.id !== id) });
  };

  return {
    memories: state.memories || [],
    addMemory,
    updateMemory,
    deleteMemory,
  };
}
