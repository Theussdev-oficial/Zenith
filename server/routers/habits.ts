import { protectedProcedure, router } from "../_core/trpc";
import { z } from "zod";
import { db } from "../db";

export const habitsRouter = router({
  list: protectedProcedure.query(async ({ ctx }) => {
    return await db.getHabits(ctx.user.id);
  }),

  create: protectedProcedure
    .input(
      z.object({
        name: z.string(),
        description: z.string().optional(),
        frequency: z.enum(["daily", "weekly", "monthly"]),
        color: z.string().default("#000000"),
        icon: z.string().optional(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      return await db.createHabit(ctx.user.id, input);
    }),

  update: protectedProcedure
    .input(
      z.object({
        id: z.number(),
        name: z.string().optional(),
        description: z.string().optional(),
        frequency: z.enum(["daily", "weekly", "monthly"]).optional(),
        color: z.string().optional(),
        icon: z.string().optional(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      return await db.updateHabit(ctx.user.id, input.id, input);
    }),

  delete: protectedProcedure
    .input(z.object({ id: z.number() }))
    .mutation(async ({ ctx, input }) => {
      return await db.deleteHabit(ctx.user.id, input.id);
    }),

  logCompletion: protectedProcedure
    .input(
      z.object({
        habitId: z.number(),
        date: z.string(),
        completed: z.boolean(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      return await db.logHabitCompletion(ctx.user.id, input.habitId, input.date);
    }),
});
