import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

export const SPRING_EASE = [0.22, 1, 0.36, 1] as const;

export function RevealSection({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.48, delay, ease: SPRING_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function PageEntrance({ children, routeKey }: { children: ReactNode; routeKey: string }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      key={routeKey}
      initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.36, ease: SPRING_EASE }}
    >
      {children}
    </motion.div>
  );
}
