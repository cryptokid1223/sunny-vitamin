"use client";

import React from "react";
import { CartProvider } from "@/context/CartContext";
import { RewardsProvider } from "@/context/RewardsContext";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <CartProvider>
      <RewardsProvider>{children}</RewardsProvider>
    </CartProvider>
  );
}

