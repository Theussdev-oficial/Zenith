import { COOKIE_NAME } from "../shared/const.js";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router } from "./_core/trpc";
import { habitsRouter } from "./routers/habits";
import { tasksRouter } from "./routers/tasks";
import { goalsRouter } from "./routers/goals";
import { transactionsRouter } from "./routers/transactions";
import { diaryRouter } from "./routers/diary";
import { notesRouter } from "./routers/notes";
import { pomodoroRouter } from "./routers/pomodoro";
import { memoriesRouter } from "./routers/memories";

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query((opts) => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),
  habits: habitsRouter,
  tasks: tasksRouter,
  goals: goalsRouter,
  transactions: transactionsRouter,
  diary: diaryRouter,
  notes: notesRouter,
  pomodoro: pomodoroRouter,
  memories: memoriesRouter,
});

export type AppRouter = typeof appRouter;
