import { router, protectedProcedure } from "../_core/trpc";
import { z } from "zod";
import { getDb } from "../db";
import { tasks, type InsertTask } from "../../drizzle/schema";
import { eq, and } from "drizzle-orm";

export const tasksRouter = router({
  list: protectedProcedure.query(async ({ ctx }) => {
    try {
      const db = await getDb();
      if (!db) return [];
      const userTasks = await db
        .select()
        .from(tasks)
        .where(eq(tasks.userId, ctx.user.id));
      return userTasks;
    } catch (error) {
      console.error("Error fetching tasks:", error);
      return [];
    }
  }),

  create: protectedProcedure
    .input(z.object({
      title: z.string().min(1),
      description: z.string().optional(),
      priority: z.enum(["low", "medium", "high"]).optional(),
      status: z.enum(["pending", "in_progress", "completed"]).optional(),
      dueDate: z.string().optional(),
    }))
    .mutation(async ({ ctx, input }) => {
      try {
        const db = await getDb();
        if (!db) throw new Error("Database not available");
        const newTask: InsertTask = {
          userId: ctx.user.id,
          title: input.title,
          description: input.description,
          priority: input.priority || "medium",
          status: input.status || "pending",
          dueDate: input.dueDate ? new Date(input.dueDate) : undefined,
        };
        const result = await db.insert(tasks).values(newTask);
        return { success: true, id: (result as any).insertId };
      } catch (error) {
        console.error("Error creating task:", error);
        throw new Error("Failed to create task");
      }
    }),

  update: protectedProcedure
    .input(z.object({
      id: z.number(),
      title: z.string().optional(),
      description: z.string().optional(),
      priority: z.enum(["low", "medium", "high"]).optional(),
      status: z.enum(["pending", "in_progress", "completed"]).optional(),
      dueDate: z.string().optional(),
    }))
    .mutation(async ({ ctx, input }) => {
      try {
        const db = await getDb();
        if (!db) throw new Error("Database not available");
        const { id, ...updateData } = input;
        const updateObj: any = { ...updateData };
        if (updateData.dueDate) {
          updateObj.dueDate = new Date(updateData.dueDate);
        }
        await db
          .update(tasks)
          .set(updateObj)
          .where(and(eq(tasks.id, id), eq(tasks.userId, ctx.user.id)));
        return { success: true };
      } catch (error) {
        console.error("Error updating task:", error);
        throw new Error("Failed to update task");
      }
    }),

  delete: protectedProcedure
    .input(z.object({ id: z.number() }))
    .mutation(async ({ ctx, input }) => {
      try {
        const db = await getDb();
        if (!db) throw new Error("Database not available");
        await db
          .delete(tasks)
          .where(and(eq(tasks.id, input.id), eq(tasks.userId, ctx.user.id)));
        return { success: true };
      } catch (error) {
        console.error("Error deleting task:", error);
        throw new Error("Failed to delete task");
      }
    }),
});
