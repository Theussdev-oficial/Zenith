import { router } from "../_core/trpc";
import { habitsRouter } from "./habits";
import { tasksRouter } from "./tasks";
import { goalsRouter } from "./goals";
import { transactionsRouter } from "./transactions";
import { diaryRouter } from "./diary";
import { notesRouter } from "./notes";
import { memoriesRouter } from "./memories";
import { pomodoroRouter } from "./pomodoro";
import { budgetsRouter } from "./budgets";

export const featureRouters = router({
  habits: habitsRouter,
  tasks: tasksRouter,
  goals: goalsRouter,
  transactions: transactionsRouter,
  diary: diaryRouter,
  notes: notesRouter,
  memories: memoriesRouter,
  pomodoro: pomodoroRouter,
  budgets: budgetsRouter,
});
