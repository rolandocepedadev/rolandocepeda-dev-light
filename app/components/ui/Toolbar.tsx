"use client";

import { motion } from "framer-motion";
import { Button } from "./Button";

export function Toolbar() {
  return (
    <motion.div
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border-subtle"
    >
      <div className="max-w-7xl mx-auto px-6 py-4">
        {/* Desktop layout - 3 evenly spaced columns */}
        <div className="hidden md:grid grid-cols-3 gap-6 text-sm">
          {/* Column 1 */}
          <div className="text-center">
            <div className="text-text-muted text-xs mb-1">Working globally</div>
            <div className="flex items-center justify-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full shadow-lg shadow-green-500/50 animate-pulse"></div>
              <span className="text-text-secondary">US Based</span>
            </div>
          </div>

          {/* Column 2 */}
          <div className="text-center">
            <div className="text-text-muted text-xs mb-1">Building at</div>
            <div className="text-text-primary font-semibold">RAFT</div>
          </div>

          {/* Column 3 */}
          <div className="flex items-center justify-center">
            <Button
              size="sm"
              href="mailto:hello@rolandocepeda.dev"
              className="text-xs px-3 py-1.5 h-8"
            >
              Get in touch →
            </Button>
          </div>
        </div>

        {/* Mobile layout - stack vertically */}
        <div className="md:hidden grid grid-cols-1 gap-3 text-sm">
          <div className="flex items-center justify-center gap-2">
            <div className="w-2 h-2 bg-green-500 rounded-full shadow-lg shadow-green-500/50 animate-pulse"></div>
            <span className="text-text-secondary">US Based</span>
            <span className="text-text-muted">• Working globally</span>
          </div>

          <div className="text-center">
            <span className="text-text-muted text-xs">Building at </span>
            <span className="text-text-primary font-semibold">RAFT</span>
          </div>

          <div className="flex justify-center">
            <Button
              size="sm"
              href="mailto:hello@rolandocepeda.dev"
              className="text-xs px-3 py-1.5 h-8"
            >
              Get in touch →
            </Button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
