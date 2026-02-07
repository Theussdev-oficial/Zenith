import React, { createContext, useContext, useReducer, useEffect, ReactNode, useRef } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Habit, Task, Goal, DiaryEntry, Note, Transaction, Budget, ProductivitySession, AppSettings } from "@/shared/types";

interface AppState {
  habits: Habit[];
  tasks: Task[];
  goals: Goal[];
  diaryEntries: DiaryEntry[];
  notes: Note[];
  transactions: Transaction[];
  budgets: Budget[];
  productivitySessions: ProductivitySession[];
  pomodoroSessions: any[];
  memories: any[];
  settings: AppSettings;
  isLoading: boolean;
}

const defaultSettings: AppSettings = {
  theme: "auto",
  currency: "BRL",
  language: "pt-BR",
  notificationsEnabled: true,
  dailyReminder: true,
  reminderTime: "09:00",
  autoBackup: true,
  backupFrequency: "weekly",
};

const initialState: AppState = {
  habits: [],
  tasks: [],
  goals: [],
  diaryEntries: [],
  notes: [],
  transactions: [],
  budgets: [],
  productivitySessions: [],
  pomodoroSessions: [],
  memories: [],
  settings: defaultSettings,
  isLoading: true,
};

interface AppContextType {
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
  saveData: () => Promise<void>;
  loadData: () => Promise<void>;
}

type AppAction =
  | { type: "SET_HABITS"; payload: Habit[] }
  | { type: "SET_POMODORO_SESSIONS"; payload: any[] }
  | { type: "SET_MEMORIES"; payload: any[] }
  | { type: "SET_TASKS"; payload: Task[] }
  | { type: "SET_GOALS"; payload: Goal[] }
  | { type: "SET_DIARY_ENTRIES"; payload: DiaryEntry[] }
  | { type: "SET_NOTES"; payload: Note[] }
  | { type: "SET_TRANSACTIONS"; payload: Transaction[] }
  | { type: "SET_BUDGETS"; payload: Budget[] }
  | { type: "SET_PRODUCTIVITY_SESSIONS"; payload: ProductivitySession[] }
  | { type: "SET_SETTINGS"; payload: AppSettings }
  | { type: "SET_LOADING"; payload: boolean }
  | { type: "LOAD_ALL_DATA"; payload: Partial<AppState> };

function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case "SET_HABITS":
      return { ...state, habits: action.payload };
    case "SET_TASKS":
      return { ...state, tasks: action.payload };
    case "SET_GOALS":
      return { ...state, goals: action.payload };
    case "SET_DIARY_ENTRIES":
      return { ...state, diaryEntries: action.payload };
    case "SET_NOTES":
      return { ...state, notes: action.payload };
    case "SET_TRANSACTIONS":
      return { ...state, transactions: action.payload };
    case "SET_BUDGETS":
      return { ...state, budgets: action.payload };
    case "SET_PRODUCTIVITY_SESSIONS":
      return { ...state, productivitySessions: action.payload };
    case "SET_POMODORO_SESSIONS":
      return { ...state, pomodoroSessions: action.payload };
    case "SET_MEMORIES":
      return { ...state, memories: action.payload };
    case "SET_SETTINGS":
      return { ...state, settings: action.payload };
    case "SET_LOADING":
      return { ...state, isLoading: action.payload };
    case "LOAD_ALL_DATA":
      return { ...state, ...action.payload };
    default:
      return state;
  }
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(appReducer, initialState);
  const saveTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isInitialLoadRef = useRef(true);

  const saveData = async () => {
    try {
      const dataToSave = {
        habits: state.habits,
        tasks: state.tasks,
        goals: state.goals,
        diaryEntries: state.diaryEntries,
        notes: state.notes,
        transactions: state.transactions,
        budgets: state.budgets,
        productivitySessions: state.productivitySessions,
        pomodoroSessions: state.pomodoroSessions,
        memories: state.memories,
        settings: state.settings,
      };

      await AsyncStorage.setItem("@life_manager:app_data", JSON.stringify(dataToSave));
    } catch (error) {
      console.error("Error saving data:", error);
    }
  };

  const loadData = async () => {
    try {
      const savedData = await AsyncStorage.getItem("@life_manager:app_data");

      if (savedData) {
        const parsedData = JSON.parse(savedData);
        dispatch({
          type: "LOAD_ALL_DATA",
          payload: {
            habits: parsedData.habits || [],
            tasks: parsedData.tasks || [],
            goals: parsedData.goals || [],
            diaryEntries: parsedData.diaryEntries || [],
            notes: parsedData.notes || [],
            transactions: parsedData.transactions || [],
            budgets: parsedData.budgets || [],
            productivitySessions: parsedData.productivitySessions || [],
            pomodoroSessions: parsedData.pomodoroSessions || [],
            memories: parsedData.memories || [],
            settings: parsedData.settings || defaultSettings,
            isLoading: false,
          },
        });
      } else {
        dispatch({ type: "SET_LOADING", payload: false });
      }
    } catch (error) {
      console.error("Error loading data:", error);
      dispatch({ type: "SET_LOADING", payload: false });
    }
  };

  // Load data on mount
  useEffect(() => {
    if (isInitialLoadRef.current) {
      isInitialLoadRef.current = false;
      loadData();
    }
  }, []);

  // Debounced save on state change (skip initial load)
  useEffect(() => {
    if (state.isLoading) return; // Don't save while loading

    if (saveTimeoutRef.current) {
      clearTimeout(saveTimeoutRef.current);
    }

    saveTimeoutRef.current = setTimeout(() => {
      saveData();
    }, 500); // Debounce 500ms

    return () => {
      if (saveTimeoutRef.current) {
        clearTimeout(saveTimeoutRef.current);
      }
    };
  }, [state.habits, state.tasks, state.goals, state.diaryEntries, state.notes, state.transactions, state.budgets, state.productivitySessions, state.pomodoroSessions, state.memories, state.settings]);

  return (
    <AppContext.Provider value={{ state, dispatch, saveData, loadData }}>
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useAppContext must be used within AppProvider");
  }
  return context;
}
