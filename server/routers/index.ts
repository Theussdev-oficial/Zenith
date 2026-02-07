import { router } from "../_core/trpc";
import { habitsRouter } from "./habits";
import { tasksRouter } from "./tasks";
import { goalsRouter } from "./goals";
import { transactionsRouter } from "./transactions";
import { diaryRouter } from "./diary";
import { notesRouter } from "./notes";
import { pomodoroRouter } from "./pomodoro";
import { memoriesRouter } from "./memories";

export const featureRouter = router({
  habits: habitsRouter,
  tasks: tasksRouter,
  goals: goalsRouter,
  transactions: transactionsRouter,
  diary: diaryRouter,
  notes: notesRouter,
  pomodoro: pomodoroRouter,
  memories: memoriesRouter,
});
