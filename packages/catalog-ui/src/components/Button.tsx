import { Button as BaseButton } from "@base-ui/react/button";
import type { ComponentPropsWithoutRef, ReactNode } from "react";

/** Accessible Base UI button styled with Linear/Vercel monochrome semantic tokens. */
export function Button({
  className = "",
  variant = "default",
  ...props
}: ComponentPropsWithoutRef<"button"> & { children: ReactNode; variant?: "default" | "ghost" }) {
  const base =
    "inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-md px-4 py-2 text-sm font-medium tracking-[-0.01em] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-action)] disabled:cursor-not-allowed disabled:opacity-50";
  const styles =
    variant === "ghost"
      ? "border border-[var(--color-border-control)] bg-transparent text-[var(--color-text)] hover:bg-[var(--color-surface-subtle)] active:bg-[var(--color-surface-elevated)]"
      : "border border-transparent bg-[var(--color-action)] text-[var(--color-on-action)] hover:opacity-90 active:opacity-80";
  return <BaseButton className={`${base} ${styles} ${className}`} {...props} />;
}
