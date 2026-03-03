"use client";

import { useMemo, useState } from "react";
import { Button } from "@/components/ui/Button";

type DayMap = Record<string, boolean>;

function createInitialDays(): DayMap {
  const today = new Date();
  const year = today.getFullYear();
  const month = today.getMonth();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const map: DayMap = {};
  // pre-fill 18 days as completed for demo
  for (let d = 1; d <= 18 && d <= daysInMonth; d++) {
    const key = `${year}-${String(month + 1).padStart(2, "0")}-${String(
      d
    ).padStart(2, "0")}`;
    map[key] = true;
  }
  return map;
}

export default function RewardsPage() {
  const today = new Date();
  const [completedDays, setCompletedDays] = useState<DayMap>(
    createInitialDays()
  );
  const [demoUnlocked, setDemoUnlocked] = useState(false);
  const [selectedToy, setSelectedToy] = useState<string | null>(null);
  const [confirmedToy, setConfirmedToy] = useState<string | null>(null);
  const [buttonDone, setButtonDone] = useState(false);

  const year = today.getFullYear();
  const month = today.getMonth();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const todayKey = `${year}-${String(month + 1).padStart(2, "0")}-${String(
    today.getDate()
  ).padStart(2, "0")}`;

  const daysCompleted = Object.keys(completedDays).length;
  const goal = 25;
  const isUnlocked = daysCompleted >= goal || demoUnlocked;

  const currentStreak = useMemo(() => {
    let streak = 0;
    for (let offset = 0; ; offset++) {
      const d = new Date(today);
      d.setDate(today.getDate() - offset);
      if (d.getMonth() !== month) break;
      const key = `${year}-${String(month + 1).padStart(2, "0")}-${String(
        d.getDate()
      ).padStart(2, "0")}`;
      if (completedDays[key]) streak += 1;
      else break;
    }
    return streak;
  }, [completedDays, month, today, year]);

  function markToday() {
    setCompletedDays((prev) => ({ ...prev, [todayKey]: true }));
    setButtonDone(true);
    setTimeout(() => setButtonDone(false), 2000);
  }

  const progressPercent = Math.min((daysCompleted / goal) * 100, 100);

  const boysToys = [
    {
      id: "dino",
      label: "Sunny the Explorer Dino",
      emoji: "🦕",
      desc: "A mini dinosaur figure ready for adventure",
      bg: "bg-sage-100",
    },
    {
      id: "rocket",
      label: "Rocket Ship Builder Kit",
      emoji: "🚀",
      desc: "5-piece snap-together rocket ship",
      bg: "bg-sun-100",
    },
    {
      id: "explorer-stickers",
      label: "Sunny Sticker Collection — Explorer",
      emoji: "⭐",
      desc: "20 holographic stickers with adventure themes",
      bg: "bg-cream-100",
    },
  ];

  const girlsToys = [
    {
      id: "unicorn",
      label: "Sunny the Unicorn Friend",
      emoji: "🦄",
      desc: "A mini unicorn figure with rainbow mane",
      bg: "bg-cream-100",
    },
    {
      id: "bracelet",
      label: "Charm Bracelet Kit",
      emoji: "💜",
      desc: "Make-your-own bracelet with 8 sunny charms",
      bg: "bg-[#F5E1FF]",
    },
    {
      id: "rainbow-stickers",
      label: "Sunny Sticker Collection — Rainbow",
      emoji: "🌈",
      desc: "20 holographic stickers with rainbow themes",
      bg: "bg-[#FFE4DC]",
    },
  ];

  const [category, setCategory] = useState<"boys" | "girls">("boys");
  const toys = category === "boys" ? boysToys : girlsToys;

  return (
    <div className="section bg-cream-50">
      <div className="page-container space-y-10">
        <header className="space-y-3">
          <h1 className="font-accent text-3xl text-navy-900 md:text-4xl">
            Healthy habits deserve to be celebrated.
          </h1>
          <p className="max-w-xl text-sm text-warm-gray md:text-base">
            The Sunny Rewards program makes vitamins exciting. Track daily
            progress, build streaks, and earn a real toy every month.
          </p>
        </header>

        <section className="space-y-4">
          <div className="grid gap-4 md:grid-cols-5">
            {[
              "Take vitamins daily",
              "Log it in the tracker",
              "Build your streak",
              "Hit 25 days",
              "Choose your reward",
            ].map((label, idx) => (
              <div key={label} className="space-y-2 text-sm">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-sun-100 text-xs font-semibold text-navy-900">
                  {idx + 1}
                </div>
                <p className="text-xs text-navy-900">{label}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-6 rounded-[24px] bg-white p-6 shadow-subtle">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-heading text-lg text-navy-900">
                This month&apos;s tracker
              </h2>
              <p className="text-xs text-warm-gray">
                Tap today when your child takes their vitamins.
              </p>
            </div>
            <div className="flex items-center gap-3 text-xs text-warm-gray">
              <span>Demo mode</span>
              <button
                type="button"
                onClick={() => setDemoUnlocked((v) => !v)}
                className={`inline-flex h-5 w-9 items-center rounded-full bg-cream-100 p-0.5 ${
                  demoUnlocked ? "justify-end" : "justify-start"
                }`}
              >
                <span
                  className={`h-4 w-4 rounded-full bg-sun-400 shadow-subtle`}
                />
              </button>
            </div>
          </div>

          <CalendarGrid
            year={year}
            month={month}
            daysInMonth={daysInMonth}
            completedDays={completedDays}
            today={today}
          />

          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <Button
              size="lg"
              onClick={markToday}
              disabled={!!completedDays[todayKey]}
            >
              {buttonDone || completedDays[todayKey]
                ? "Done! Great job! 🎉"
                : "Mark Today as Done ☀️"}
            </Button>
            <div className="flex-1 rounded-full bg-cream-100">
              <div
                className="h-2 rounded-full bg-sun-400"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            <StatCard
              label="Days completed"
              value={`${daysCompleted} of ${daysInMonth}`}
              helper="Goal: 25 days to unlock a reward"
            />
            <StatCard
              label="Current streak"
              value={`${currentStreak} days 🔥`}
              helper="Keep the streak going!"
            />
            <StatCard
              label="Reward status"
              value={
                isUnlocked
                  ? "Reward unlocked! 🎉"
                  : `${Math.max(goal - daysCompleted, 0)} more days to unlock`
              }
              helper={
                isUnlocked ? "Pick your toy below." : "You’re closer than you think."
              }
            />
          </div>
        </section>

        <section className="space-y-6 rounded-[24px] bg-cream-100 p-6 shadow-subtle">
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="font-heading text-lg text-navy-900">
                Monthly reward
              </h2>
              <p className="text-xs text-warm-gray">
                Complete 25 days this month to unlock toy selection.
              </p>
            </div>
          </div>

          {!isUnlocked && (
            <div className="flex flex-col items-center justify-center gap-3 rounded-[18px] border border-dashed border-cream-200 bg-white/60 p-6 text-center text-sm text-warm-gray">
              <p>
                Toys are currently locked. Complete 25 days or turn on demo mode
                to preview selection.
              </p>
            </div>
          )}

          <div
            className={`space-y-4 ${
              !isUnlocked ? "opacity-60 blur-[1px] md:blur-[1.5px]" : ""
            }`}
          >
            <div className="inline-flex rounded-full bg-cream-50 p-1 text-xs">
              <button
                type="button"
                onClick={() => setCategory("boys")}
                className={`rounded-full px-3 py-1 ${
                  category === "boys"
                    ? "bg-sun-400 text-navy-900 shadow-subtle"
                    : "text-warm-gray"
                }`}
              >
                🦸‍♂️ Boys
              </button>
              <button
                type="button"
                onClick={() => setCategory("girls")}
                className={`rounded-full px-3 py-1 ${
                  category === "girls"
                    ? "bg-sun-400 text-navy-900 shadow-subtle"
                    : "text-warm-gray"
                }`}
              >
                🧚‍♀️ Girls
              </button>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              {toys.map((toy) => {
                const selected = selectedToy === toy.id;
                return (
                  <button
                    key={toy.id}
                    type="button"
                    onClick={() => isUnlocked && setSelectedToy(toy.id)}
                    className={`flex flex-col items-stretch rounded-[24px] border p-4 text-left ${
                      selected
                        ? "border-sun-400 bg-white shadow-sun-soft"
                        : "border-cream-200 bg-white"
                    }`}
                  >
                    <div
                      className={`mb-3 flex h-20 w-full items-center justify-center rounded-[18px] ${toy.bg} text-3xl`}
                    >
                      {toy.emoji}
                    </div>
                    <p className="text-sm font-semibold text-navy-900">
                      {toy.label}
                    </p>
                    <p className="mt-1 text-xs text-warm-gray">{toy.desc}</p>
                    {selected && (
                      <p className="mt-2 text-[11px] font-medium text-sun-500">
                        Selected ✓
                      </p>
                    )}
                  </button>
                );
              })}
            </div>

            {isUnlocked && (
              <div className="pt-2">
                <Button
                  size="md"
                  disabled={!selectedToy}
                  onClick={() => setConfirmedToy(selectedToy)}
                >
                  Confirm My Reward
                </Button>
                {confirmedToy && (
                  <p className="mt-2 text-sm text-navy-900">
                    🎉 Amazing! Your reward will ship with your next order!
                  </p>
                )}
              </div>
            )}
          </div>
        </section>

        <section className="space-y-3 rounded-[24px] bg-white p-6 shadow-subtle">
          <h2 className="font-heading text-lg text-navy-900">Past months</h2>
          <table className="w-full text-sm">
            <thead className="border-b border-cream-200 text-xs uppercase tracking-[0.16em] text-warm-gray">
              <tr>
                <th className="py-2 text-left font-medium">Month</th>
                <th className="py-2 text-left font-medium">Days completed</th>
                <th className="py-2 text-left font-medium">Reward earned</th>
              </tr>
            </thead>
            <tbody className="text-sm text-navy-900">
              <tr>
                <td className="py-2">February 2025</td>
                <td className="py-2">27 / 28</td>
                <td className="py-2">Rocket Ship Builder Kit</td>
              </tr>
              <tr className="bg-cream-50/80">
                <td className="py-2">January 2025</td>
                <td className="py-2">25 / 31</td>
                <td className="py-2">Sunny the Explorer Dino</td>
              </tr>
              <tr>
                <td className="py-2">December 2024</td>
                <td className="py-2">22 / 31</td>
                <td className="py-2">Not unlocked</td>
              </tr>
            </tbody>
          </table>
        </section>
      </div>
    </div>
  );
}

function CalendarGrid({
  year,
  month,
  daysInMonth,
  completedDays,
  today,
}: {
  year: number;
  month: number;
  daysInMonth: number;
  completedDays: DayMap;
  today: Date;
}) {
  const firstDay = new Date(year, month, 1).getDay() || 7; // Monday=1
  const weeks: (number | null)[] = [];
  for (let i = 1; i < firstDay; i++) weeks.push(null);
  for (let d = 1; d <= daysInMonth; d++) weeks.push(d);

  const monthKey = `${year}-${String(month + 1).padStart(2, "0")}`;

  return (
    <div className="space-y-2">
      <div className="grid grid-cols-7 text-center text-[11px] uppercase tracking-[0.16em] text-warm-gray">
        {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d) => (
          <div key={d}>{d}</div>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-2">
        {weeks.map((day, idx) => {
          if (day === null) return <div key={idx} />;
          const key = `${monthKey}-${String(day).padStart(2, "0")}`;
          const isToday = day === today.getDate();
          const isCompleted = !!completedDays[key];
          const base =
            "flex h-10 w-10 items-center justify-center rounded-full text-xs";
          let classes =
            "border border-cream-200 text-warm-gray bg-white shadow-subtle";
          if (isCompleted) {
            classes =
              "bg-sun-400 text-navy-900 shadow-sun-soft border-transparent";
          } else if (isToday) {
            classes =
              "border-2 border-sun-400 bg-white text-navy-900 shadow-sun-soft";
          }
          return (
            <div key={idx} className="flex justify-center">
              <div className={`${base} ${classes}`}>{day}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function StatCard({
  label,
  value,
  helper,
}: {
  label: string;
  value: string;
  helper: string;
}) {
  return (
    <div className="rounded-[18px] bg-cream-50 p-4 text-sm">
      <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-warm-gray">
        {label}
      </p>
      <p className="mt-1 text-base font-semibold text-navy-900">{value}</p>
      <p className="mt-1 text-xs text-warm-gray">{helper}</p>
    </div>
  );
}

