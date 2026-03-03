"use client";

import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "outline" | "subtle";
type Size = "sm" | "md" | "lg";

type Props = {
  variant?: Variant;
  size?: Size;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  fullWidth?: boolean;
} & ButtonHTMLAttributes<HTMLButtonElement>;

const baseStyles =
  "inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-transform transition-shadow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sunny-yellow/60 focus-visible:ring-offset-2 focus-visible:ring-offset-soft-cream disabled:pointer-events-none disabled:opacity-60";

const variantStyles: Record<Variant, string> = {
  primary:
    "bg-sunny-yellow text-deep-navy shadow-sm hover:-translate-y-0.5 hover:shadow-md",
  outline:
    "border border-deep-navy/15 bg-cloud-white text-deep-navy hover:-translate-y-0.5 hover:shadow-sm",
  subtle:
    "bg-soft-cream text-deep-navy shadow-none hover:-translate-y-0.5 hover:shadow-sm",
};

const sizeStyles: Record<Size, string> = {
  sm: "px-4 py-1.5 text-xs",
  md: "px-5 py-2 text-sm",
  lg: "px-6 py-2.5 text-sm md:text-base",
};

export function Button({
  variant = "primary",
  size = "md",
  leftIcon,
  rightIcon,
  className,
  fullWidth,
  children,
  ...props
}: Props) {
  return (
    <button
      className={cn(
        baseStyles,
        variantStyles[variant],
        sizeStyles[size],
        fullWidth && "w-full",
        className
      )}
      {...props}
    >
      {leftIcon && <span className="inline-flex items-center">{leftIcon}</span>}
      <span>{children}</span>
      {rightIcon && (
        <span className="inline-flex items-center">{rightIcon}</span>
      )}
    </button>
  );
}

