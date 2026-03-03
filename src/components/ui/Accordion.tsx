"use client";

import { useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

type Item = {
  id: string;
  question: string;
  answer: string;
};

type Props = {
  items: Item[];
};

export function Accordion({ items }: Props) {
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <div className="divide-y divide-cream-200 rounded-[24px] bg-white shadow-subtle">
      {items.map((item) => {
        const open = item.id === openId;
        return (
          <div key={item.id}>
            <button
              type="button"
              className="flex w-full items-center justify-between gap-4 px-4 py-3 text-left"
              onClick={() => setOpenId(open ? null : item.id)}
            >
              <span className="text-sm font-medium text-navy-900">
                {item.question}
              </span>
              <span
                className={cn(
                  "flex h-6 w-6 items-center justify-center rounded-full bg-cream-100 text-xs text-navy-900 transition-transform",
                  open && "rotate-45"
                )}
              >
                +
              </span>
            </button>
            {open && (
              <div className="px-4 pb-4 text-sm text-warm-gray">
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

