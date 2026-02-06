import { useAppContext } from "@/lib/app-context";
import { DiaryEntry } from "@/shared/types";
import { generateId } from "@/lib/utils";

export function useDiary() {
  const { state, dispatch } = useAppContext();

  const addEntry = (entry: Omit<DiaryEntry, "id" | "createdAt" | "updatedAt">) => {
    const newEntry: DiaryEntry = {
      ...entry,
      id: generateId(),
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };
    dispatch({ type: "SET_DIARY_ENTRIES", payload: [...(state.diaryEntries || []), newEntry] });
    return newEntry;
  };

  const updateEntry = (id: string, updates: Partial<DiaryEntry>) => {
    const updated = (state.diaryEntries || []).map((e) =>
      e.id === id ? { ...e, ...updates, updatedAt: Date.now() } : e
    );
    dispatch({ type: "SET_DIARY_ENTRIES", payload: updated });
  };

  const deleteEntry = (id: string) => {
    dispatch({
      type: "SET_DIARY_ENTRIES",
      payload: (state.diaryEntries || []).filter((e) => e.id !== id),
    });
  };

  return {
    entries: state.diaryEntries || [],
    addEntry,
    updateEntry,
    deleteEntry,
  };
}
