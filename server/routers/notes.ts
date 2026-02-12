import { router, protectedProcedure } from "../_core/trpc";
import { z } from "zod";
import { getDb } from "../db";
import { notes, type InsertNote } from "../../drizzle/schema";
import { eq, and } from "drizzle-orm";

export const notesRouter = router({
  list: protectedProcedure.query(async ({ ctx }) => {
    try {
      const db = await getDb();
      if (!db) return [];
      const userNotes = await db
        .select()
        .from(notes)
        .where(eq(notes.userId, ctx.user.id));
      return userNotes;
    } catch (error) {
      console.error("Error fetching notes:", error);
      return [];
    }
  }),

  create: protectedProcedure
    .input(z.object({
      title: z.string().min(1),
      content: z.string().min(1),
      color: z.string().optional(),
    }))
    .mutation(async ({ ctx, input }) => {
      try {
        const db = await getDb();
        if (!db) throw new Error("Database not available");
        const newNote: InsertNote = {
          userId: ctx.user.id,
          title: input.title,
          content: input.content,
          color: input.color || "#FEF08A",
        };
        const result = await db.insert(notes).values(newNote);
        return { success: true, id: (result as any).insertId };
      } catch (error) {
        console.error("Error creating note:", error);
        throw new Error("Failed to create note");
      }
    }),

  update: protectedProcedure
    .input(z.object({
      id: z.number(),
      title: z.string().optional(),
      content: z.string().optional(),
      color: z.string().optional(),
    }))
    .mutation(async ({ ctx, input }) => {
      try {
        const db = await getDb();
        if (!db) throw new Error("Database not available");
        const { id, ...updateData } = input;
        await db
          .update(notes)
          .set(updateData)
          .where(and(eq(notes.id, id), eq(notes.userId, ctx.user.id)));
        return { success: true };
      } catch (error) {
        console.error("Error updating note:", error);
        throw new Error("Failed to update note");
      }
    }),

  delete: protectedProcedure
    .input(z.object({ id: z.number() }))
    .mutation(async ({ ctx, input }) => {
      try {
        const db = await getDb();
        if (!db) throw new Error("Database not available");
        await db
          .delete(notes)
          .where(and(eq(notes.id, input.id), eq(notes.userId, ctx.user.id)));
        return { success: true };
      } catch (error) {
        console.error("Error deleting note:", error);
        throw new Error("Failed to delete note");
      }
    }),
});
