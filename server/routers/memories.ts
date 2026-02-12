import { router, protectedProcedure } from "../_core/trpc";
import { z } from "zod";
import { getDb } from "../db";
import { memories, type InsertMemory } from "../../drizzle/schema";
import { eq, and } from "drizzle-orm";

export const memoriesRouter = router({
  list: protectedProcedure.query(async ({ ctx }) => {
    try {
      const db = await getDb();
      if (!db) return [];
      const userMemories = await db
        .select()
        .from(memories)
        .where(eq(memories.userId, ctx.user.id));
      return userMemories;
    } catch (error) {
      console.error("Error fetching memories:", error);
      return [];
    }
  }),

  create: protectedProcedure
    .input(z.object({
      title: z.string().min(1),
      description: z.string().min(1),
      type: z.enum(["memory", "achievement", "lesson"]),
      isFavorite: z.boolean().optional(),
      date: z.string(),
    }))
    .mutation(async ({ ctx, input }) => {
      try {
        const db = await getDb();
        if (!db) throw new Error("Database not available");
        const newMemory: InsertMemory = {
          userId: ctx.user.id,
          title: input.title,
          description: input.description,
          type: input.type,
          isFavorite: input.isFavorite || false,
          date: new Date(input.date),
        };
        const result = await db.insert(memories).values(newMemory);
        return { success: true, id: (result as any).insertId };
      } catch (error) {
        console.error("Error creating memory:", error);
        throw new Error("Failed to create memory");
      }
    }),

  update: protectedProcedure
    .input(z.object({
      id: z.number(),
      title: z.string().optional(),
      description: z.string().optional(),
      type: z.enum(["memory", "achievement", "lesson"]).optional(),
      isFavorite: z.boolean().optional(),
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
          .update(memories)
          .set(updateObj)
          .where(and(eq(memories.id, id), eq(memories.userId, ctx.user.id)));
        return { success: true };
      } catch (error) {
        console.error("Error updating memory:", error);
        throw new Error("Failed to update memory");
      }
    }),

  delete: protectedProcedure
    .input(z.object({ id: z.number() }))
    .mutation(async ({ ctx, input }) => {
      try {
        const db = await getDb();
        if (!db) throw new Error("Database not available");
        await db
          .delete(memories)
          .where(and(eq(memories.id, input.id), eq(memories.userId, ctx.user.id)));
        return { success: true };
      } catch (error) {
        console.error("Error deleting memory:", error);
        throw new Error("Failed to delete memory");
      }
    }),
});
