import { Button as BaseButton } from "@base-ui/react/button";
import type { ComponentPropsWithoutRef, ReactNode } from "react";

/** Accessible Base UI button wired to semantic DESIGN.md tokens. */
export function Button({
  className = "",
  variant = "default",
  ...props
}: ComponentPropsWithoutRef<"button"> & { children: ReactNode; variant?: "default" | "ghost" }) {
  const base =
    "inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-lg px-4 py-2 text-sm font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-action)] disabled:cursor-not-allowed disabled:opacity-50";
  const styles =
    variant === "ghost"
      ? "border border-[var(--color-border-control)] bg-[var(--color-surface)] text-[var(--color-text)] hover:bg-[var(--color-surface-subtle)]"
      : "bg-[var(--color-action)] text-[var(--color-on-action)] hover:opacity-90";
  return <BaseButton className={`${base} ${styles} ${className}`} {...props} />;
}
