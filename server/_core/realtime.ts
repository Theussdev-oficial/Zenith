import { EventEmitter } from "events";

/**
 * Simple in-memory event emitter for real-time updates
 * In production, this would be replaced with Supabase Realtime or WebSockets
 */
export const realtimeEmitter = new EventEmitter();

export function emitRealtimeUpdate(channel: string, event: string, data: any) {
  realtimeEmitter.emit(`${channel}:${event}`, data);
}

export function subscribeToRealtimeUpdates(
  channel: string,
  event: string,
  callback: (data: any) => void
) {
  const eventName = `${channel}:${event}`;
  realtimeEmitter.on(eventName, callback);

  return () => {
    realtimeEmitter.off(eventName, callback);
  };
}

// Channels for each feature
export const REALTIME_CHANNELS = {
  HABITS: "habits",
  TASKS: "tasks",
  GOALS: "goals",
  NOTES: "notes",
  MEMORIES: "memories",
  DIARY: "diary",
  POMODORO: "pomodoro",
  BUDGETS: "budgets",
  TRANSACTIONS: "transactions",
};

// Events
export const REALTIME_EVENTS = {
  CREATE: "create",
  UPDATE: "update",
  DELETE: "delete",
};
