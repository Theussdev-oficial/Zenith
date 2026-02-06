import { useAppContext } from "@/lib/app-context";
import { Note } from "@/shared/types";
import { generateId } from "@/lib/utils";

export function useNotes() {
  const { state, dispatch } = useAppContext();

  const addNote = (note: Omit<Note, "id" | "createdAt" | "updatedAt">) => {
    const newNote: Note = {
      ...note,
      id: generateId(),
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };
    dispatch({ type: "SET_NOTES", payload: [...(state.notes || []), newNote] });
    return newNote;
  };

  const updateNote = (id: string, updates: Partial<Note>) => {
    const updated = (state.notes || []).map((n) =>
      n.id === id ? { ...n, ...updates, updatedAt: Date.now() } : n
    );
    dispatch({ type: "SET_NOTES", payload: updated });
  };

  const deleteNote = (id: string) => {
    dispatch({ type: "SET_NOTES", payload: (state.notes || []).filter((n) => n.id !== id) });
  };

  const togglePin = (id: string) => {
    const updated = (state.notes || []).map((n) =>
      n.id === id ? { ...n, isPinned: !n.isPinned, updatedAt: Date.now() } : n
    );
    dispatch({ type: "SET_NOTES", payload: updated });
  };

  return {
    notes: state.notes || [],
    addNote,
    updateNote,
    deleteNote,
    togglePin,
  };
}
