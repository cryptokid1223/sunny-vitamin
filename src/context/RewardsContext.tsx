"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

type DayStatus = "empty" | "completed" | "missed";

type RewardsState = {
  year: number;
  month: number; // 0-indexed
  days: Record<number, DayStatus>;
  goal: number;
  selectedToyId?: string;
};

type RewardsContextValue = {
  state: RewardsState;
  markTodayComplete: () => void;
  toggleDay: (day: number) => void;
  selectToy: (toyId: string) => void;
  completedCount: number;
  streak: number;
  unlocked: boolean;
};

const RewardsContext = createContext<RewardsContextValue | undefined>(undefined);

const STORAGE_KEY = "sunny-rewards-v1";
const GOAL_DAYS = 25;

function createInitialState(): RewardsState {
  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const days: Record<number, DayStatus> = {};
  for (let d = 1; d <= daysInMonth; d++) {
    days[d] = "empty";
  }
  return { year, month, days, goal: GOAL_DAYS };
}

export const RewardsProvider = ({ children }: { children: React.ReactNode }) => {
  const [state, setState] = useState<RewardsState>(() => createInitialState());

  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw) as RewardsState;
      const now = new Date();
      if (parsed.year === now.getFullYear() && parsed.month === now.getMonth()) {
        setState(parsed);
      } else {
        setState(createInitialState());
      }
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore
    }
  }, [state]);

  const markTodayComplete = useCallback(() => {
    const now = new Date();
    const today = now.getDate();
    setState((prev) => ({
      ...prev,
      days: { ...prev.days, [today]: "completed" },
    }));
  }, []);

  const toggleDay = useCallback((day: number) => {
    setState((prev) => {
      const current = prev.days[day] ?? "empty";
      const next: DayStatus =
        current === "completed" ? "missed" : current === "missed" ? "empty" : "completed";
      return {
        ...prev,
        days: { ...prev.days, [day]: next },
      };
    });
  }, []);

  const selectToy = useCallback((toyId: string) => {
    setState((prev) => ({ ...prev, selectedToyId: toyId }));
  }, []);

  const value = useMemo<RewardsContextValue>(() => {
    const daysEntries = Object.entries(state.days);
    const completedCount = daysEntries.filter(
      ([, status]) => status === "completed"
    ).length;

    let streak = 0;
    const now = new Date();
    const today = now.getDate();
    for (let d = today; d >= 1; d--) {
      if (state.days[d] === "completed") streak++;
      else break;
    }

    const unlocked = completedCount >= state.goal;

    return {
      state,
      markTodayComplete,
      toggleDay,
      selectToy,
      completedCount,
      streak,
      unlocked,
    };
  }, [state, markTodayComplete, toggleDay, selectToy]);

  return (
    <RewardsContext.Provider value={value}>{children}</RewardsContext.Provider>
  );
};

export const useRewards = () => {
  const ctx = useContext(RewardsContext);
  if (!ctx) {
    throw new Error("useRewards must be used within a RewardsProvider");
  }
  return ctx;
};

