import { router, protectedProcedure } from "../_core/trpc";
import { z } from "zod";
import { getDb } from "../db";
import { diaryEntries, type InsertDiaryEntry } from "../../drizzle/schema";
import { eq, and } from "drizzle-orm";

export const diaryRouter = router({
  list: protectedProcedure.query(async ({ ctx }) => {
    try {
      const db = await getDb();
      if (!db) return [];
      const userEntries = await db
        .select()
        .from(diaryEntries)
        .where(eq(diaryEntries.userId, ctx.user.id));
      return userEntries;
    } catch (error) {
      console.error("Error fetching diary entries:", error);
      return [];
    }
  }),

  create: protectedProcedure
    .input(z.object({
      title: z.string().optional(),
      content: z.string().min(1),
      mood: z.string().optional(),
      date: z.string(),
    }))
    .mutation(async ({ ctx, input }) => {
      try {
        const db = await getDb();
        if (!db) throw new Error("Database not available");
        const newEntry: InsertDiaryEntry = {
          userId: ctx.user.id,
          title: input.title,
          content: input.content,
          mood: input.mood,
          date: new Date(input.date),
        };
        const result = await db.insert(diaryEntries).values(newEntry);
        return { success: true, id: (result as any).insertId };
      } catch (error) {
        console.error("Error creating diary entry:", error);
        throw new Error("Failed to create diary entry");
      }
    }),

  update: protectedProcedure
    .input(z.object({
      id: z.number(),
      title: z.string().optional(),
      content: z.string().optional(),
      mood: z.string().optional(),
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
          .update(diaryEntries)
          .set(updateObj)
          .where(and(eq(diaryEntries.id, id), eq(diaryEntries.userId, ctx.user.id)));
        return { success: true };
      } catch (error) {
        console.error("Error updating diary entry:", error);
        throw new Error("Failed to update diary entry");
      }
    }),

  delete: protectedProcedure
    .input(z.object({ id: z.number() }))
    .mutation(async ({ ctx, input }) => {
      try {
        const db = await getDb();
        if (!db) throw new Error("Database not available");
        await db
          .delete(diaryEntries)
          .where(and(eq(diaryEntries.id, input.id), eq(diaryEntries.userId, ctx.user.id)));
        return { success: true };
      } catch (error) {
        console.error("Error deleting diary entry:", error);
        throw new Error("Failed to delete diary entry");
      }
    }),
});
