import { protectedProcedure, router } from "../_core/trpc";
import { z } from "zod";
import { db } from "../db";

export const goalsRouter = router({
  list: protectedProcedure.query(async ({ ctx }) => {
    return await db.getGoals(ctx.user.id);
  }),

  create: protectedProcedure
    .input(
      z.object({
        title: z.string(),
        description: z.string().optional(),
        category: z.enum(["health", "finance", "career", "personal", "wellness", "education"]),
        targetDate: z.string(),
        progress: z.number().default(0),
      })
    )
    .mutation(async ({ ctx, input }) => {
      return await db.createGoal(ctx.user.id, input);
    }),

  update: protectedProcedure
    .input(
      z.object({
        id: z.number(),
        title: z.string().optional(),
        description: z.string().optional(),
        progress: z.number().optional(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      return await db.updateGoal(ctx.user.id, input.id, input);
    }),

  delete: protectedProcedure
    .input(z.object({ id: z.number() }))
    .mutation(async ({ ctx, input }) => {
      return await db.deleteGoal(ctx.user.id, input.id);
    }),
});
