/**
 * Unified type exports
 * Import shared types from this single entry point.
 */

export type * from "../drizzle/schema";
export * from "./_core/errors";

// ============ Habits ============
export type HabitFrequency = "daily" | "weekly" | "monthly";

export interface Habit {
  id: string;
  title: string;
  description?: string;
  frequency: HabitFrequency;
  category: string;
  color: string;
  icon: string;
  startDate: number; // timestamp
  targetDays?: number;
  isActive: boolean;
  createdAt: number;
  updatedAt: number;
}

export interface HabitCompletion {
  id: string;
  habitId: string;
  completedDate: string; // YYYY-MM-DD
  notes?: string;
  createdAt: number;
}

export interface HabitStats {
  totalCompletions: number;
  currentStreak: number;
  longestStreak: number;
  completionRate: number;
  lastCompletedDate?: string;
}

// ============ Tasks ============
export type TaskPriority = "low" | "medium" | "high";
export type TaskStatus = "pending" | "in_progress" | "completed";

export interface Task {
  id: string;
  title: string;
  description?: string;
  priority: TaskPriority;
  status: TaskStatus;
  dueDate?: string; // YYYY-MM-DD
  tags: string[];
  category?: string;
  isRecurring: boolean;
  recurringPattern?: string;
  completedAt?: number;
  createdAt: number;
  updatedAt: number;
}

export interface TaskStats {
  totalTasks: number;
  completedTasks: number;
  pendingTasks: number;
  completionRate: number;
  averageCompletionTime?: number;
}

// ============ Goals ============
export type GoalCategory = "health" | "finance" | "career" | "personal" | "wellness" | "education";
export type GoalStatus = "active" | "completed" | "archived";

export interface Milestone {
  id: string;
  title: string;
  targetDate: string; // YYYY-MM-DD
  completed: boolean;
  completedAt?: number;
  order: number;
}

export interface Goal {
  id: string;
  title: string;
  description?: string;
  category: GoalCategory;
  targetDate: string; // YYYY-MM-DD
  progress: number; // 0-100
  status: GoalStatus;
  milestones: Milestone[];
  createdAt: number;
  updatedAt: number;
}

export interface GoalStats {
  totalGoals: number;
  completedGoals: number;
  activeGoals: number;
  averageProgress: number;
}

// ============ Diary ============
export type MoodType = "😢" | "😕" | "😐" | "🙂" | "😄" | "🤩";

export interface DiaryEntry {
  id: string;
  date: string; // YYYY-MM-DD
  mood: MoodType;
  content: string;
  tags: string[];
  photos: string[];
  createdAt: number;
  updatedAt: number;
}

export interface MoodStats {
  averageMood: number;
  moodDistribution: Record<MoodType, number>;
  entriesCount: number;
}

// ============ Notes ============
export interface Note {
  id: string;
  title: string;
  content: string;
  category?: string;
  tags: string[];
  isPinned: boolean;
  color?: string;
  createdAt: number;
  updatedAt: number;
}

// ============ Financial ============
export type TransactionType = "income" | "expense";
export type PaymentMethod = "cash" | "card" | "transfer" | "other";

export interface Transaction {
  id: string;
  type: TransactionType;
  amount: number;
  category: string;
  description: string;
  date: string; // YYYY-MM-DD
  paymentMethod: PaymentMethod;
  tags: string[];
  createdAt: number;
  updatedAt: number;
}

export interface Budget {
  id: string;
  category: string;
  monthYear: string; // YYYY-MM
  limit: number;
  spent: number;
  createdAt: number;
  updatedAt: number;
}

export interface FinancialStats {
  totalIncome: number;
  totalExpenses: number;
  balance: number;
  expensesByCategory: Record<string, number>;
  incomeByCategory: Record<string, number>;
  averageDailySpending: number;
}

// ============ Productivity ============
export interface ProductivitySession {
  id: string;
  activity: string;
  duration: number; // seconds
  focusTime: number; // seconds
  breaks: number;
  date: string; // YYYY-MM-DD
  notes?: string;
  createdAt: number;
}

export interface ProductivityStats {
  totalSessions: number;
  totalFocusTime: number;
  averageSessionDuration: number;
  totalBreaks: number;
  focusScore: number; // 0-100
}

// ============ Life Tricks ============
export interface LifeTrick {
  id: string;
  title: string;
  content: string;
  category: string;
  tags: string[];
  source?: string;
  createdAt: number;
}

// ============ Settings ============
export type ThemeMode = "light" | "dark" | "auto";
export type Currency = "USD" | "EUR" | "BRL" | "GBP" | "JPY";

export interface AppSettings {
  theme: ThemeMode;
  currency: Currency;
  language: string;
  notificationsEnabled: boolean;
  dailyReminder: boolean;
  reminderTime: string; // HH:mm format
  autoBackup: boolean;
  backupFrequency: "daily" | "weekly" | "monthly";
  lastBackupDate?: number;
}

// ============ Dashboard ============
export interface DashboardData {
  todayHabits: {
    total: number;
    completed: number;
  };
  todayTasks: {
    total: number;
    completed: number;
  };
  financialSummary: {
    balance: number;
    todaySpending: number;
  };
  upcomingTasks: Task[];
  recentEntries: DiaryEntry[];
  motivationalQuote?: string;
}

// ============ Notifications ============
export interface NotificationPayload {
  type: "habit_reminder" | "task_reminder" | "goal_milestone" | "financial_alert";
  title: string;
  body: string;
  data: Record<string, any>;
}
