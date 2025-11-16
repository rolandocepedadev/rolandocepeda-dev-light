"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import useDisableScroll from "../../hooks/useDisableScroll";

export default function LoadingScreen() {
  const [percent, setPercent] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const pathname = usePathname();

  // Disable loading screen on lab page
  const shouldShowLoading = pathname !== "/lab";

  useDisableScroll();

  useEffect(() => {
    const interval = setInterval(() => {
      setPercent((prev) => {
        if (prev >= 100) {
          setIsLoading(false);
          return 100;
        }
        return prev + 1;
      });
    }, 10);

    return () => clearInterval(interval);
  }, []);

  if (!shouldShowLoading) {
    return null;
  }

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={isLoading ? { opacity: 1 } : { opacity: 0 }}
      transition={{ delay: 1 }}
      className="loading-screen fixed flex items-center justify-center inset-0 z-[999] bg-black w-screen h-screen pointer-events-none"
    >
      <div className="overflow-hidden">
        <motion.p
          animate={!isLoading ? { y: "-100%" } : {}}
          transition={{ duration: 0.5, delay: 0.5, ease: [0.7, 0, 0.84, 0] }}
          className="text-sm font-semibold tracking-tight text-white"
        >
          {percent}
        </motion.p>
      </div>
    </motion.div>
  );
}
