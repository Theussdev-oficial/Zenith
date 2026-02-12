import { router, protectedProcedure } from "../_core/trpc";
import { z } from "zod";
import { getDb } from "../db";
import { goals, type InsertGoal } from "../../drizzle/schema";
import { eq, and } from "drizzle-orm";

export const goalsRouter = router({
  list: protectedProcedure.query(async ({ ctx }) => {
    try {
      const db = await getDb();
      if (!db) return [];
      const userGoals = await db
        .select()
        .from(goals)
        .where(eq(goals.userId, ctx.user.id));
      return userGoals;
    } catch (error) {
      console.error("Error fetching goals:", error);
      return [];
    }
  }),

  create: protectedProcedure
    .input(z.object({
      title: z.string().min(1),
      description: z.string().optional(),
      category: z.string().optional(),
      targetDate: z.string().optional(),
      progress: z.number().optional(),
    }))
    .mutation(async ({ ctx, input }) => {
      try {
        const db = await getDb();
        if (!db) throw new Error("Database not available");
        const newGoal: InsertGoal = {
          userId: ctx.user.id,
          title: input.title,
          description: input.description,
          category: input.category,
          targetDate: input.targetDate ? new Date(input.targetDate) : undefined,
          progress: input.progress || 0,
        };
        const result = await db.insert(goals).values(newGoal);
        return { success: true, id: (result as any).insertId };
      } catch (error) {
        console.error("Error creating goal:", error);
        throw new Error("Failed to create goal");
      }
    }),

  update: protectedProcedure
    .input(z.object({
      id: z.number(),
      title: z.string().optional(),
      description: z.string().optional(),
      category: z.string().optional(),
      targetDate: z.string().optional(),
      progress: z.number().optional(),
    }))
    .mutation(async ({ ctx, input }) => {
      try {
        const db = await getDb();
        if (!db) throw new Error("Database not available");
        const { id, ...updateData } = input;
        const updateObj: any = { ...updateData };
        if (updateData.targetDate) {
          updateObj.targetDate = new Date(updateData.targetDate);
        }
        await db
          .update(goals)
          .set(updateObj)
          .where(and(eq(goals.id, id), eq(goals.userId, ctx.user.id)));
        return { success: true };
      } catch (error) {
        console.error("Error updating goal:", error);
        throw new Error("Failed to update goal");
      }
    }),

  delete: protectedProcedure
    .input(z.object({ id: z.number() }))
    .mutation(async ({ ctx, input }) => {
      try {
        const db = await getDb();
        if (!db) throw new Error("Database not available");
        await db
          .delete(goals)
          .where(and(eq(goals.id, input.id), eq(goals.userId, ctx.user.id)));
        return { success: true };
      } catch (error) {
        console.error("Error deleting goal:", error);
        throw new Error("Failed to delete goal");
      }
    }),
});
