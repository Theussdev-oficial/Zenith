import { protectedProcedure, router } from "../_core/trpc";
import { z } from "zod";
import { db } from "../db";

export const memoriesRouter = router({
  list: protectedProcedure.query(async ({ ctx }) => {
    return await db.getMemories(ctx.user.id);
  }),

  create: protectedProcedure
    .input(
      z.object({
        title: z.string(),
        category: z.string(),
        rating: z.number().min(1).max(5),
        date: z.string(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      return await db.createMemory(ctx.user.id, input);
    }),

  update: protectedProcedure
    .input(
      z.object({
        id: z.number(),
        title: z.string().optional(),
        rating: z.number().min(1).max(5).optional(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      return await db.updateMemory(ctx.user.id, input.id, input);
    }),

  delete: protectedProcedure
    .input(z.object({ id: z.number() }))
    .mutation(async ({ ctx, input }) => {
      return await db.deleteMemory(ctx.user.id, input.id);
    }),
});
