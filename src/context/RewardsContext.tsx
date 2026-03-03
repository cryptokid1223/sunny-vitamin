"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

type RewardToy = {
  id: string;
  name: string;
  category: "boys" | "girls";
};

type RewardsContextValue = {
  completedDays: Record<string, boolean>;
  selectedToy: RewardToy | null;
  currentStreak: number;
  monthlyProgress: number;
  isRewardUnlocked: boolean;
  markDayComplete: (dateKey: string) => void;
  selectToy: (toy: RewardToy) => void;
  confirmReward: () => void;
};

const RewardsContext = createContext<RewardsContextValue | undefined>(
  undefined
);

const STORAGE_KEY = "sunny-rewards-v1";
const GOAL_DAYS = 25;

function getMonthKey(date: Date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(
    2,
    "0"
  )}`;
}

export function RewardsProvider({ children }: { children: React.ReactNode }) {
  const [completedDays, setCompletedDays] = useState<Record<string, boolean>>(
    {}
  );
  const [selectedToy, setSelectedToy] = useState<RewardToy | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw) as {
        completedDays: Record<string, boolean>;
        selectedToy: RewardToy | null;
      };
      setCompletedDays(parsed.completedDays ?? {});
      setSelectedToy(parsed.selectedToy ?? null);
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      const data = JSON.stringify({ completedDays, selectedToy });
      window.localStorage.setItem(STORAGE_KEY, data);
    } catch {
      // ignore
    }
  }, [completedDays, selectedToy]);

  const markDayComplete = useCallback((dateKey: string) => {
    setCompletedDays((prev) => ({ ...prev, [dateKey]: true }));
  }, []);

  const selectToy = useCallback((toy: RewardToy) => {
    setSelectedToy(toy);
  }, []);

  const confirmReward = useCallback(() => {
    // For now this simply persists; a real app might call an API
  }, []);

  const value = useMemo<RewardsContextValue>(() => {
    const today = new Date();
    const monthKey = getMonthKey(today);

    const monthEntries = Object.entries(completedDays).filter(([key]) =>
      key.startsWith(monthKey)
    );
    const monthlyProgress = monthEntries.length;
    const isRewardUnlocked = monthlyProgress >= GOAL_DAYS;

    // compute current streak (backwards from today)
    let currentStreak = 0;
    for (let i = 0; ; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() - i);
      const key = `${getMonthKey(date)}-${String(date.getDate()).padStart(
        2,
        "0"
      )}`;
      if (completedDays[key]) currentStreak += 1;
      else break;
    }

    return {
      completedDays,
      selectedToy,
      currentStreak,
      monthlyProgress,
      isRewardUnlocked,
      markDayComplete,
      selectToy,
      confirmReward,
    };
  }, [completedDays, selectedToy, markDayComplete, selectToy, confirmReward]);

  return (
    <RewardsContext.Provider value={value}>
      {children}
    </RewardsContext.Provider>
  );
}

export function useRewards() {
  const ctx = useContext(RewardsContext);
  if (!ctx) {
    throw new Error("useRewards must be used within a RewardsProvider");
  }
  return ctx;
}

