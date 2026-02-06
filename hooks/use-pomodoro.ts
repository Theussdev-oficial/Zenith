import { useAppContext } from "@/lib/app-context";
import { useState, useEffect, useRef } from "react";

export interface PomodoroSession {
  id: string;
  duration: number; // em minutos
  completed: boolean;
  startTime: number;
  endTime?: number;
  date: string;
}

export function usePomodoro() {
  const { state, dispatch } = useAppContext();
  const [timeLeft, setTimeLeft] = useState(25 * 60); // 25 minutos em segundos
  const [isRunning, setIsRunning] = useState(false);
  const [isBreak, setIsBreak] = useState(false);
  const intervalRef = useRef<any>(null);

  useEffect(() => {
    if (isRunning && timeLeft > 0) {
      intervalRef.current = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0 && isRunning) {
      // Sessão completada
      if (!isBreak) {
        addSession(isBreak ? 5 : 25);
        setIsBreak(true);
        setTimeLeft(5 * 60); // 5 minutos de pausa
      } else {
        setIsBreak(false);
        setTimeLeft(25 * 60); // Próximo pomodoro
      }
      setIsRunning(false);
    }

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isRunning, timeLeft, isBreak]);

  const addSession = (duration: number) => {
    const newSession: PomodoroSession = {
      id: Math.random().toString(36).substr(2, 9),
      duration,
      completed: true,
      startTime: Date.now() - duration * 60 * 1000,
      endTime: Date.now(),
      date: new Date().toISOString().split("T")[0],
    };
    dispatch({
      type: "SET_POMODORO_SESSIONS",
      payload: [...(state.pomodoroSessions || []), newSession],
    } as any);
  };

  const startTimer = () => setIsRunning(true);
  const pauseTimer = () => setIsRunning(false);
  const resetTimer = () => {
    setIsRunning(false);
    setTimeLeft(isBreak ? 5 * 60 : 25 * 60);
  };

  const skipSession = () => {
    setIsRunning(false);
    setIsBreak(!isBreak);
    setTimeLeft(isBreak ? 25 * 60 : 5 * 60);
  };

  return {
    timeLeft,
    isRunning,
    isBreak,
    startTimer,
    pauseTimer,
    resetTimer,
    skipSession,
    sessions: state.pomodoroSessions || [],
  };
}
