"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type RevealOnScrollProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  amount?: number;
};

const HIDDEN = {
  opacity: 0,
  filter: "blur(12px)",
  y: 40,
};

const VISIBLE = {
  opacity: 1,
  filter: "blur(0px)",
  y: 0,
};

function RevealOnScroll({ children, className, delay = 0, amount = 0.1 }: RevealOnScrollProps) {
  const reducedMotion = useReducedMotion();

  if (reducedMotion) {
    return <div className={cn(className)}>{children}</div>;
  }

  return (
    <motion.div
      className={cn(className)}
      initial={HIDDEN}
      whileInView={VISIBLE}
      viewport={{ once: false, amount }}
      transition={{
        duration: 0.65,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.div>
  );
}

export type { RevealOnScrollProps };
export { RevealOnScroll };
