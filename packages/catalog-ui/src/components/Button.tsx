import { Button as BaseButton } from "@base-ui/react/button";
import type { ComponentPropsWithoutRef, ReactNode } from "react";

/** shadcn-style button on the Base UI primitive. */
export function Button({
  className = "",
  variant = "default",
  ...props
}: ComponentPropsWithoutRef<"button"> & { children: ReactNode; variant?: "default" | "ghost" }) {
  const base =
    "inline-flex items-center justify-center rounded-lg px-3 py-2 text-sm font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-action)] disabled:opacity-50";
  const styles =
    variant === "ghost"
      ? "hover:bg-[var(--color-surface-subtle)]"
      : "bg-[var(--color-action)] text-white hover:opacity-90";
  return <BaseButton className={`${base} ${styles} ${className}`} {...props} />;
}
