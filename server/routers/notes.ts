import { protectedProcedure, router } from "../_core/trpc";
import { z } from "zod";
import { db } from "../db";

export const notesRouter = router({
  list: protectedProcedure.query(async ({ ctx }) => {
    return await db.getNotes(ctx.user.id);
  }),

  create: protectedProcedure
    .input(
      z.object({
        title: z.string(),
        content: z.string(),
        category: z.string().optional(),
        isPinned: z.boolean().default(false),
      })
    )
    .mutation(async ({ ctx, input }) => {
      return await db.createNote(ctx.user.id, input);
    }),

  update: protectedProcedure
    .input(
      z.object({
        id: z.number(),
        title: z.string().optional(),
        content: z.string().optional(),
        category: z.string().optional(),
        isPinned: z.boolean().optional(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      return await db.updateNote(ctx.user.id, input.id, input);
    }),

  delete: protectedProcedure
    .input(z.object({ id: z.number() }))
    .mutation(async ({ ctx, input }) => {
      return await db.deleteNote(ctx.user.id, input.id);
    }),
});
