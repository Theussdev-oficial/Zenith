import React, { createContext, useContext, useReducer, useEffect, ReactNode } from "react";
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
  settings: defaultSettings,
  isLoading: true,
};

interface AppContextType {
  state: AppState;
  saveData: () => Promise<void>;
  loadData: () => Promise<void>;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, setState] = React.useState<AppState>(initialState);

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
        setState((prev) => ({
          ...prev,
          habits: parsedData.habits || [],
          tasks: parsedData.tasks || [],
          goals: parsedData.goals || [],
          diaryEntries: parsedData.diaryEntries || [],
          notes: parsedData.notes || [],
          transactions: parsedData.transactions || [],
          budgets: parsedData.budgets || [],
          productivitySessions: parsedData.productivitySessions || [],
          settings: parsedData.settings || defaultSettings,
          isLoading: false,
        }));
      } else {
        setState((prev) => ({ ...prev, isLoading: false }));
      }
    } catch (error) {
      console.error("Error loading data:", error);
      setState((prev) => ({ ...prev, isLoading: false }));
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  useEffect(() => {
    saveData();
  }, [state]);

  return (
    <AppContext.Provider value={{ state, saveData, loadData }}>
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
