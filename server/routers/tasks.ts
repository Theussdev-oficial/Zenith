import { protectedProcedure, router } from "../_core/trpc";
import { z } from "zod";
import { db } from "../db";

export const tasksRouter = router({
  list: protectedProcedure.query(async ({ ctx }) => {
    return await db.getTasks(ctx.user.id);
  }),

  create: protectedProcedure
    .input(
      z.object({
        title: z.string(),
        description: z.string().optional(),
        priority: z.enum(["low", "medium", "high"]),
        status: z.enum(["pending", "in_progress", "completed"]),
        dueDate: z.string().optional(),
        category: z.string().optional(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      return await db.createTask(ctx.user.id, input);
    }),

  update: protectedProcedure
    .input(
      z.object({
        id: z.number(),
        title: z.string().optional(),
        description: z.string().optional(),
        priority: z.enum(["low", "medium", "high"]).optional(),
        status: z.enum(["pending", "in_progress", "completed"]).optional(),
        dueDate: z.string().optional(),
        category: z.string().optional(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      return await db.updateTask(ctx.user.id, input.id, input);
    }),

  delete: protectedProcedure
    .input(z.object({ id: z.number() }))
    .mutation(async ({ ctx, input }) => {
      return await db.deleteTask(ctx.user.id, input.id);
    }),
});
