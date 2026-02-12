import { protectedProcedure, router } from "../_core/trpc";
import { z } from "zod";
import { db } from "../db";

export const transactionsRouter = router({
  list: protectedProcedure.query(async ({ ctx }) => {
    return await db.getTransactions(ctx.user.id);
  }),

  create: protectedProcedure
    .input(
      z.object({
        type: z.enum(["income", "expense"]),
        amount: z.string(),
        category: z.string(),
        description: z.string(),
        date: z.string(),
        paymentMethod: z.enum(["cash", "card", "transfer", "other"]),
      })
    )
    .mutation(async ({ ctx, input }) => {
      return await db.createTransaction(ctx.user.id, input);
    }),

  update: protectedProcedure
    .input(
      z.object({
        id: z.number(),
        type: z.enum(["income", "expense"]).optional(),
        amount: z.string().optional(),
        category: z.string().optional(),
        description: z.string().optional(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      return await db.updateTransaction(ctx.user.id, input.id, input);
    }),

  delete: protectedProcedure
    .input(z.object({ id: z.number() }))
    .mutation(async ({ ctx, input }) => {
      return await db.deleteTransaction(ctx.user.id, input.id);
    }),
});
