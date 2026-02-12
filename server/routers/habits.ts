import { router, protectedProcedure } from "../_core/trpc";
import { z } from "zod";
import { getDb } from "../db";
import { habits, habitLogs, type InsertHabit } from "../../drizzle/schema";
import { eq, and } from "drizzle-orm";
import { emitRealtimeUpdate, REALTIME_CHANNELS, REALTIME_EVENTS } from "../_core/realtime";

export const habitsRouter = router({
  list: protectedProcedure.query(async ({ ctx }) => {
    try {
      const db = await getDb();
      if (!db) return [];
      const userHabits = await db
        .select()
        .from(habits)
        .where(eq(habits.userId, ctx.user.id));
      return userHabits;
    } catch (error) {
      console.error("Error fetching habits:", error);
      return [];
    }
  }),

  create: protectedProcedure
    .input(z.object({
      name: z.string().min(1),
      description: z.string().optional(),
      frequency: z.enum(["daily", "weekly", "monthly"]),
      color: z.string().optional(),
    }))
    .mutation(async ({ ctx, input }) => {
      try {
        const db = await getDb();
        if (!db) throw new Error("Database not available");
        const newHabit: InsertHabit = {
          userId: ctx.user.id,
          name: input.name,
          description: input.description,
          frequency: input.frequency,
          color: input.color || "#3B82F6",
        };
        const result = await db.insert(habits).values(newHabit);
        const habitId = (result as any).insertId;
        
        // Emit real-time update
        emitRealtimeUpdate(REALTIME_CHANNELS.HABITS, REALTIME_EVENTS.CREATE, {
          id: habitId,
          ...newHabit,
        });
        
        return { success: true, id: habitId };
      } catch (error) {
        console.error("Error creating habit:", error);
        throw new Error("Failed to create habit");
      }
    }),

  update: protectedProcedure
    .input(z.object({
      id: z.number(),
      name: z.string().optional(),
      description: z.string().optional(),
      frequency: z.enum(["daily", "weekly", "monthly"]).optional(),
      color: z.string().optional(),
    }))
    .mutation(async ({ ctx, input }) => {
      try {
        const db = await getDb();
        if (!db) throw new Error("Database not available");
        const { id, ...updateData } = input;
        await db
          .update(habits)
          .set(updateData)
          .where(and(eq(habits.id, id), eq(habits.userId, ctx.user.id)));
        
        // Emit real-time update
        emitRealtimeUpdate(REALTIME_CHANNELS.HABITS, REALTIME_EVENTS.UPDATE, {
          id,
          ...updateData,
        });
        
        return { success: true };
      } catch (error) {
        console.error("Error updating habit:", error);
        throw new Error("Failed to update habit");
      }
    }),

  delete: protectedProcedure
    .input(z.object({ id: z.number() }))
    .mutation(async ({ ctx, input }) => {
      try {
        const db = await getDb();
        if (!db) throw new Error("Database not available");
        await db
          .delete(habits)
          .where(and(eq(habits.id, input.id), eq(habits.userId, ctx.user.id)));
        
        // Emit real-time update
        emitRealtimeUpdate(REALTIME_CHANNELS.HABITS, REALTIME_EVENTS.DELETE, {
          id: input.id,
        });
        
        return { success: true };
      } catch (error) {
        console.error("Error deleting habit:", error);
        throw new Error("Failed to delete habit");
      }
    }),

  logCompletion: protectedProcedure
    .input(z.object({
      habitId: z.number(),
      date: z.string(),
      completed: z.boolean(),
    }))
    .mutation(async ({ ctx, input }) => {
      try {
        const db = await getDb();
        if (!db) throw new Error("Database not available");
        const habit = await db
          .select()
          .from(habits)
          .where(and(eq(habits.id, input.habitId), eq(habits.userId, ctx.user.id)))
          .limit(1);

        if (habit.length === 0) {
          throw new Error("Habit not found");
        }

        const existingLog = await db
          .select()
          .from(habitLogs)
          .where(
            and(
              eq(habitLogs.habitId, input.habitId),
              eq(habitLogs.date, new Date(input.date))
            )
          )
          .limit(1);

        if (existingLog.length > 0) {
          await db
            .update(habitLogs)
            .set({ completed: input.completed })
            .where(eq(habitLogs.id, existingLog[0].id));
        } else {
          await db.insert(habitLogs).values({
            habitId: input.habitId,
            date: new Date(input.date),
            completed: input.completed,
          });
        }

        return { success: true };
      } catch (error) {
        console.error("Error logging habit completion:", error);
        throw new Error("Failed to log habit completion");
      }
    }),

  getStats: protectedProcedure
    .input(z.object({ habitId: z.number() }))
    .query(async ({ ctx, input }) => {
      try {
        const db = await getDb();
        if (!db) throw new Error("Database not available");
        const habit = await db
          .select()
          .from(habits)
          .where(and(eq(habits.id, input.habitId), eq(habits.userId, ctx.user.id)))
          .limit(1);

        if (habit.length === 0) {
          throw new Error("Habit not found");
        }

        const logs = await db
          .select()
          .from(habitLogs)
          .where(eq(habitLogs.habitId, input.habitId));

        const totalLogs = logs.length;
        const completedLogs = logs.filter((log) => log.completed).length;
        const completionRate = totalLogs > 0 ? (completedLogs / totalLogs) * 100 : 0;

        return {
          totalLogs,
          completedLogs,
          completionRate: Math.round(completionRate),
        };
      } catch (error) {
        console.error("Error fetching habit stats:", error);
        throw new Error("Failed to fetch habit stats");
      }
    }),
});
