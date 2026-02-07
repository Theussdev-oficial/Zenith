import { protectedProcedure, router } from "../_core/trpc";
import { z } from "zod";
import { db } from "../db";

export const pomodoroRouter = router({
  list: protectedProcedure.query(async ({ ctx }) => {
    return await db.getPomodoroSessions(ctx.user.id);
  }),

  create: protectedProcedure
    .input(
      z.object({
        duration: z.number(),
        completed: z.boolean(),
        date: z.string(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      return await db.createPomodoroSession(ctx.user.id, input);
    }),
});
