"use client";

import { motion } from "framer-motion";

interface SkillPillProps {
  children: React.ReactNode;
  delay?: number;
}

export function SkillPill({ children, delay = 0 }: SkillPillProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{
        duration: 0.5,
        delay,
        ease: "easeOut",
      }}
      whileHover={{
        scale: 1.02,
        transition: { type: "spring", damping: 25, stiffness: 400 },
      }}
      className="inline-flex items-center px-3 py-1.5 bg-accent-soft border border-border-subtle rounded-full text-sm font-medium text-text-secondary hover:bg-hover-surface hover:border-gray-700 hover:text-foreground shadow-subtle hover:shadow-card transition-all duration-150 cursor-default select-none"
    >
      {children}
    </motion.div>
  );
}
