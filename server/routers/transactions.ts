import { router, protectedProcedure } from "../_core/trpc";
import { z } from "zod";
import { getDb } from "../db";
import { transactions, type InsertTransaction } from "../../drizzle/schema";
import { eq, and } from "drizzle-orm";

export const transactionsRouter = router({
  list: protectedProcedure.query(async ({ ctx }) => {
    try {
      const db = await getDb();
      if (!db) return [];
      const userTransactions = await db
        .select()
        .from(transactions)
        .where(eq(transactions.userId, ctx.user.id));
      return userTransactions;
    } catch (error) {
      console.error("Error fetching transactions:", error);
      return [];
    }
  }),

  create: protectedProcedure
    .input(z.object({
      type: z.enum(["income", "expense"]),
      category: z.string().min(1),
      amount: z.string(),
      description: z.string().optional(),
      date: z.string(),
    }))
    .mutation(async ({ ctx, input }) => {
      try {
        const db = await getDb();
        if (!db) throw new Error("Database not available");
        const newTransaction = {
          userId: ctx.user.id,
          type: input.type,
          category: input.category,
          amount: input.amount,
          description: input.description,
          date: new Date(input.date),
        };
        const result = await db.insert(transactions).values(newTransaction as any);
        return { success: true, id: (result as any).insertId };
      } catch (error) {
        console.error("Error creating transaction:", error);
        throw new Error("Failed to create transaction");
      }
    }),

  update: protectedProcedure
    .input(z.object({
      id: z.number(),
      type: z.enum(["income", "expense"]).optional(),
      category: z.string().optional(),
      amount: z.string().optional(),
      description: z.string().optional(),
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
          .update(transactions)
          .set(updateObj)
          .where(and(eq(transactions.id, id), eq(transactions.userId, ctx.user.id)));
        return { success: true };
      } catch (error) {
        console.error("Error updating transaction:", error);
        throw new Error("Failed to update transaction");
      }
    }),

  delete: protectedProcedure
    .input(z.object({ id: z.number() }))
    .mutation(async ({ ctx, input }) => {
      try {
        const db = await getDb();
        if (!db) throw new Error("Database not available");
        await db
          .delete(transactions)
          .where(and(eq(transactions.id, input.id), eq(transactions.userId, ctx.user.id)));
        return { success: true };
      } catch (error) {
        console.error("Error deleting transaction:", error);
        throw new Error("Failed to delete transaction");
      }
    }),
});
