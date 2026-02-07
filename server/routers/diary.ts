import { protectedProcedure, router } from "../_core/trpc";
import { z } from "zod";
import { db } from "../db";

export const diaryRouter = router({
  list: protectedProcedure.query(async ({ ctx }) => {
    return await db.getDiaryEntries(ctx.user.id);
  }),

  create: protectedProcedure
    .input(
      z.object({
        date: z.string(),
        mood: z.enum(["😢", "😕", "😐", "🙂", "😄", "🤩"]),
        content: z.string(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      return await db.createDiaryEntry(ctx.user.id, input);
    }),

  update: protectedProcedure
    .input(
      z.object({
        id: z.number(),
        mood: z.enum(["😢", "😕", "😐", "🙂", "😄", "🤩"]).optional(),
        content: z.string().optional(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      return await db.updateDiaryEntry(ctx.user.id, input.id, input);
    }),

  delete: protectedProcedure
    .input(z.object({ id: z.number() }))
    .mutation(async ({ ctx, input }) => {
      return await db.deleteDiaryEntry(ctx.user.id, input.id);
    }),
});
