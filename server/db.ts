import { eq, and, desc, gte, lte } from "drizzle-orm";
import type { MySqlDatabase } from "drizzle-orm/mysql-core";
import {
  users,
  habits,
  habitLogs,
  tasks,
  goals,
  diaryEntries,
  notes,
  transactions,
  budgets,
  pomodoroSessions,
  memories,
  type InsertUser,
  type InsertHabit,
  type InsertHabitLog,
  type InsertTask,
  type InsertGoal,
  type InsertDiaryEntry,
  type InsertNote,
  type InsertTransaction,
  type InsertBudget,
  type InsertPomodoroSession,
  type InsertMemory,
} from "../drizzle/schema";

// This will be injected from the server context
let dbConnection: any;

export function setDatabase(db: any) {
  dbConnection = db;
}

function getDb() {
  if (!dbConnection) {
    throw new Error("Database not initialized");
  }
  return dbConnection;
}

export const db = {
  // ===== USER OPERATIONS =====
  upsertUser: async (data: InsertUser) => {
    const db = getDb();
    const existing = await db.query.users.findFirst({
      where: eq(users.openId, data.openId),
    });

    if (existing) {
      return await db.update(users).set(data).where(eq(users.id, existing.id));
    }

    return await db.insert(users).values(data);
  },

  getUserByOpenId: async (openId: string) => {
    const db = getDb();
    return await db.query.users.findFirst({
      where: eq(users.openId, openId),
    });
  },

  getUserById: async (userId: number) => {
    const db = getDb();
    return await db.query.users.findFirst({
      where: eq(users.id, userId),
    });
  },

  // ===== HABIT OPERATIONS =====
  getHabits: async (userId: number) => {
    const db = getDb();
    return await db.query.habits.findMany({
      where: eq(habits.userId, userId),
      orderBy: desc(habits.createdAt),
    });
  },

  createHabit: async (userId: number, data: Omit<InsertHabit, "userId">) => {
    const db = getDb();
    const result = await db.insert(habits).values({ ...data, userId });
    return result;
  },

  updateHabit: async (userId: number, habitId: number, data: Partial<InsertHabit>) => {
    const db = getDb();
    return await db.update(habits).set(data).where(and(eq(habits.id, habitId), eq(habits.userId, userId)));
  },

  deleteHabit: async (userId: number, habitId: number) => {
    const db = getDb();
    return await db.delete(habits).where(and(eq(habits.id, habitId), eq(habits.userId, userId)));
  },

  logHabitCompletion: async (userId: number, habitId: number, date: string) => {
    const db = getDb();
    const existing = await db.query.habitLogs.findFirst({
      where: and(eq(habitLogs.habitId, habitId), eq(habitLogs.date, date)),
    });

    if (existing) {
      return await db.update(habitLogs).set({ completed: true }).where(eq(habitLogs.id, existing.id));
    }

    return await db.insert(habitLogs).values({ habitId, userId, date, completed: true });
  },

  getHabitLogs: async (userId: number, habitId: number, startDate: string, endDate: string) => {
    const db = getDb();
    return await db.query.habitLogs.findMany({
      where: and(eq(habitLogs.habitId, habitId), eq(habitLogs.userId, userId), gte(habitLogs.date, startDate), lte(habitLogs.date, endDate)),
      orderBy: desc(habitLogs.date),
    });
  },

  // ===== TASK OPERATIONS =====
  getTasks: async (userId: number) => {
    const db = getDb();
    return await db.query.tasks.findMany({
      where: eq(tasks.userId, userId),
      orderBy: desc(tasks.createdAt),
    });
  },

  createTask: async (userId: number, data: Omit<InsertTask, "userId">) => {
    const db = getDb();
    return await db.insert(tasks).values({ ...data, userId });
  },

  updateTask: async (userId: number, taskId: number, data: Partial<InsertTask>) => {
    const db = getDb();
    return await db.update(tasks).set(data).where(and(eq(tasks.id, taskId), eq(tasks.userId, userId)));
  },

  deleteTask: async (userId: number, taskId: number) => {
    const db = getDb();
    return await db.delete(tasks).where(and(eq(tasks.id, taskId), eq(tasks.userId, userId)));
  },

  // ===== GOAL OPERATIONS =====
  getGoals: async (userId: number) => {
    const db = getDb();
    return await db.query.goals.findMany({
      where: eq(goals.userId, userId),
      orderBy: desc(goals.createdAt),
    });
  },

  createGoal: async (userId: number, data: Omit<InsertGoal, "userId">) => {
    const db = getDb();
    return await db.insert(goals).values({ ...data, userId });
  },

  updateGoal: async (userId: number, goalId: number, data: Partial<InsertGoal>) => {
    const db = getDb();
    return await db.update(goals).set(data).where(and(eq(goals.id, goalId), eq(goals.userId, userId)));
  },

  deleteGoal: async (userId: number, goalId: number) => {
    const db = getDb();
    return await db.delete(goals).where(and(eq(goals.id, goalId), eq(goals.userId, userId)));
  },

  // ===== TRANSACTION OPERATIONS =====
  getTransactions: async (userId: number) => {
    const db = getDb();
    return await db.query.transactions.findMany({
      where: eq(transactions.userId, userId),
      orderBy: desc(transactions.date),
    });
  },

  createTransaction: async (userId: number, data: Omit<InsertTransaction, "userId">) => {
    const db = getDb();
    return await db.insert(transactions).values({ ...data, userId });
  },

  updateTransaction: async (userId: number, transactionId: number, data: Partial<InsertTransaction>) => {
    const db = getDb();
    return await db.update(transactions).set(data).where(and(eq(transactions.id, transactionId), eq(transactions.userId, userId)));
  },

  deleteTransaction: async (userId: number, transactionId: number) => {
    const db = getDb();
    return await db.delete(transactions).where(and(eq(transactions.id, transactionId), eq(transactions.userId, userId)));
  },

  // ===== DIARY OPERATIONS =====
  getDiaryEntries: async (userId: number) => {
    const db = getDb();
    return await db.query.diaryEntries.findMany({
      where: eq(diaryEntries.userId, userId),
      orderBy: desc(diaryEntries.date),
    });
  },

  createDiaryEntry: async (userId: number, data: Omit<InsertDiaryEntry, "userId">) => {
    const db = getDb();
    return await db.insert(diaryEntries).values({ ...data, userId });
  },

  updateDiaryEntry: async (userId: number, entryId: number, data: Partial<InsertDiaryEntry>) => {
    const db = getDb();
    return await db.update(diaryEntries).set(data).where(and(eq(diaryEntries.id, entryId), eq(diaryEntries.userId, userId)));
  },

  deleteDiaryEntry: async (userId: number, entryId: number) => {
    const db = getDb();
    return await db.delete(diaryEntries).where(and(eq(diaryEntries.id, entryId), eq(diaryEntries.userId, userId)));
  },

  // ===== NOTE OPERATIONS =====
  getNotes: async (userId: number) => {
    const db = getDb();
    return await db.query.notes.findMany({
      where: eq(notes.userId, userId),
      orderBy: desc(notes.createdAt),
    });
  },

  createNote: async (userId: number, data: Omit<InsertNote, "userId">) => {
    const db = getDb();
    return await db.insert(notes).values({ ...data, userId });
  },

  updateNote: async (userId: number, noteId: number, data: Partial<InsertNote>) => {
    const db = getDb();
    return await db.update(notes).set(data).where(and(eq(notes.id, noteId), eq(notes.userId, userId)));
  },

  deleteNote: async (userId: number, noteId: number) => {
    const db = getDb();
    return await db.delete(notes).where(and(eq(notes.id, noteId), eq(notes.userId, userId)));
  },

  // ===== POMODORO OPERATIONS =====
  getPomodoroSessions: async (userId: number) => {
    const db = getDb();
    return await db.query.pomodoroSessions.findMany({
      where: eq(pomodoroSessions.userId, userId),
      orderBy: desc(pomodoroSessions.date),
    });
  },

  createPomodoroSession: async (userId: number, data: Omit<InsertPomodoroSession, "userId">) => {
    const db = getDb();
    return await db.insert(pomodoroSessions).values({ ...data, userId });
  },

  updatePomodoroSession: async (userId: number, sessionId: number, data: Partial<InsertPomodoroSession>) => {
    const db = getDb();
    return await db.update(pomodoroSessions).set(data).where(and(eq(pomodoroSessions.id, sessionId), eq(pomodoroSessions.userId, userId)));
  },

  // ===== MEMORY OPERATIONS =====
  getMemories: async (userId: number) => {
    const db = getDb();
    return await db.query.memories.findMany({
      where: eq(memories.userId, userId),
      orderBy: desc(memories.createdAt),
    });
  },

  createMemory: async (userId: number, data: Omit<InsertMemory, "userId">) => {
    const db = getDb();
    return await db.insert(memories).values({ ...data, userId });
  },

  updateMemory: async (userId: number, memoryId: number, data: Partial<InsertMemory>) => {
    const db = getDb();
    return await db.update(memories).set(data).where(and(eq(memories.id, memoryId), eq(memories.userId, userId)));
  },

  deleteMemory: async (userId: number, memoryId: number) => {
    const db = getDb();
    return await db.delete(memories).where(and(eq(memories.id, memoryId), eq(memories.userId, userId)));
  },

  // ===== BUDGET OPERATIONS =====
  getBudgets: async (userId: number, month: string) => {
    const db = getDb();
    return await db.query.budgets.findMany({
      where: and(eq(budgets.userId, userId), eq(budgets.month, month)),
    });
  },

  createBudget: async (userId: number, data: Omit<InsertBudget, "userId">) => {
    const db = getDb();
    return await db.insert(budgets).values({ ...data, userId });
  },

  updateBudget: async (userId: number, budgetId: number, data: Partial<InsertBudget>) => {
    const db = getDb();
    return await db.update(budgets).set(data).where(and(eq(budgets.id, budgetId), eq(budgets.userId, userId)));
  },
};
