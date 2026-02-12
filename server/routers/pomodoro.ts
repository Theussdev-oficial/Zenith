import { router, protectedProcedure } from "../_core/trpc";
import { z } from "zod";
import { getDb } from "../db";
import { pomodoroSessions, type InsertPomodoroSession } from "../../drizzle/schema";
import { eq, and } from "drizzle-orm";

export const pomodoroRouter = router({
  list: protectedProcedure.query(async ({ ctx }) => {
    try {
      const db = await getDb();
      if (!db) return [];
      const userSessions = await db
        .select()
        .from(pomodoroSessions)
        .where(eq(pomodoroSessions.userId, ctx.user.id));
      return userSessions;
    } catch (error) {
      console.error("Error fetching pomodoro sessions:", error);
      return [];
    }
  }),

  create: protectedProcedure
    .input(z.object({
      taskId: z.number().optional(),
      duration: z.number(),
      completed: z.boolean().optional(),
      date: z.string(),
    }))
    .mutation(async ({ ctx, input }) => {
      try {
        const db = await getDb();
        if (!db) throw new Error("Database not available");
        const newSession: InsertPomodoroSession = {
          userId: ctx.user.id,
          taskId: input.taskId,
          duration: input.duration,
          completed: input.completed || false,
          date: new Date(input.date),
        };
        const result = await db.insert(pomodoroSessions).values(newSession);
        return { success: true, id: (result as any).insertId };
      } catch (error) {
        console.error("Error creating pomodoro session:", error);
        throw new Error("Failed to create pomodoro session");
      }
    }),

  update: protectedProcedure
    .input(z.object({
      id: z.number(),
      taskId: z.number().optional(),
      duration: z.number().optional(),
      completed: z.boolean().optional(),
      date: z.string().optional(),
    }))
    .mutation(async ({ ctx, input }) => {
      try {
        const db = await getDb();
        if (!db) throw new Error("Database not available");
        const { id, ...updateData } = input;
        const updateObj: any = { ...updateData };
        if (updateData.date) {
          updateObj.date = new Date(updateData.date);
        }
        await db
          .update(pomodoroSessions)
          .set(updateObj)
          .where(and(eq(pomodoroSessions.id, id), eq(pomodoroSessions.userId, ctx.user.id)));
        return { success: true };
      } catch (error) {
        console.error("Error updating pomodoro session:", error);
        throw new Error("Failed to update pomodoro session");
      }
    }),

  delete: protectedProcedure
    .input(z.object({ id: z.number() }))
    .mutation(async ({ ctx, input }) => {
      try {
        const db = await getDb();
        if (!db) throw new Error("Database not available");
        await db
          .delete(pomodoroSessions)
          .where(and(eq(pomodoroSessions.id, input.id), eq(pomodoroSessions.userId, ctx.user.id)));
        return { success: true };
      } catch (error) {
        console.error("Error deleting pomodoro session:", error);
        throw new Error("Failed to delete pomodoro session");
      }
    }),
});
