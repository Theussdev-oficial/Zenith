import { router, protectedProcedure } from "../_core/trpc";
import { z } from "zod";
import { getDb } from "../db";
import { budgets, type InsertBudget } from "../../drizzle/schema";
import { eq, and } from "drizzle-orm";

export const budgetsRouter = router({
  list: protectedProcedure.query(async ({ ctx }) => {
    try {
      const db = await getDb();
      if (!db) return [];
      const userBudgets = await db
        .select()
        .from(budgets)
        .where(eq(budgets.userId, ctx.user.id));
      return userBudgets;
    } catch (error) {
      console.error("Error fetching budgets:", error);
      return [];
    }
  }),

  create: protectedProcedure
    .input(z.object({
      category: z.string().min(1),
      limit: z.string(),
      spent: z.string().optional(),
      month: z.string(),
    }))
    .mutation(async ({ ctx, input }) => {
      try {
        const db = await getDb();
        if (!db) throw new Error("Database not available");
        const newBudget: InsertBudget = {
          userId: ctx.user.id,
          category: input.category,
          limit: input.limit,
          spent: input.spent || "0",
          month: input.month,
        };
        const result = await db.insert(budgets).values(newBudget);
        return { success: true, id: (result as any).insertId };
      } catch (error) {
        console.error("Error creating budget:", error);
        throw new Error("Failed to create budget");
      }
    }),

  update: protectedProcedure
    .input(z.object({
      id: z.number(),
      category: z.string().optional(),
      limit: z.string().optional(),
      spent: z.string().optional(),
      month: z.string().optional(),
    }))
    .mutation(async ({ ctx, input }) => {
      try {
        const db = await getDb();
        if (!db) throw new Error("Database not available");
        const { id, ...updateData } = input;
        await db
          .update(budgets)
          .set(updateData)
          .where(and(eq(budgets.id, id), eq(budgets.userId, ctx.user.id)));
        return { success: true };
      } catch (error) {
        console.error("Error updating budget:", error);
        throw new Error("Failed to update budget");
      }
    }),

  delete: protectedProcedure
    .input(z.object({ id: z.number() }))
    .mutation(async ({ ctx, input }) => {
      try {
        const db = await getDb();
        if (!db) throw new Error("Database not available");
        await db
          .delete(budgets)
          .where(and(eq(budgets.id, input.id), eq(budgets.userId, ctx.user.id)));
        return { success: true };
      } catch (error) {
        console.error("Error deleting budget:", error);
        throw new Error("Failed to delete budget");
      }
    }),
});
