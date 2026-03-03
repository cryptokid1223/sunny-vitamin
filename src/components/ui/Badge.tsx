import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "pill" | "outline" | "solid";

type Props = {
  variant?: Variant;
  icon?: ReactNode;
} & HTMLAttributes<HTMLSpanElement>;

export function Badge({
  variant = "pill",
  icon,
  className,
  children,
  ...props
}: Props) {
  const base = "inline-flex items-center gap-1.5 rounded-full text-xs font-medium";
  const variants: Record<Variant, string> = {
    pill: "bg-soft-cream px-3 py-1 text-deep-navy",
    outline:
      "border border-deep-navy/15 bg-cloud-white px-3 py-1 text-warm-gray",
    solid: "bg-sunny-orange px-3 py-1 text-deep-navy",
  };

  return (
    <span className={cn(base, variants[variant], className)} {...props}>
      {icon && <span aria-hidden>{icon}</span>}
      <span>{children}</span>
    </span>
  );
}

