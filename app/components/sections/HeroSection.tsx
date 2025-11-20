"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useState, useEffect } from "react";
import useInitialLoad from "@/contexts/initial-load-context";

const titles = [
  "DEVOPS ENGINEER",
  "SOFTWARE ENGINEER",
  "KEYBOARD ENTHUSIAST",
  "COFFEE LOVER",
];

function TypewriterEffect() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isTyping, setIsTyping] = useState(true);

  useEffect(() => {
    let timeout: NodeJS.Timeout;

    if (isTyping) {
      // Typing phase
      if (currentText.length < titles[currentIndex].length) {
        timeout = setTimeout(() => {
          setCurrentText((prev) =>
            titles[currentIndex].substring(0, prev.length + 1),
          );
        }, 100);
      } else {
        // Pause before deleting
        timeout = setTimeout(() => {
          setIsTyping(false);
        }, 2000);
      }
    } else {
      // Deleting phase
      if (currentText.length > 0) {
        timeout = setTimeout(() => {
          setCurrentText((prev) => prev.substring(0, prev.length - 1));
        }, 50);
      } else {
        // Move to next title and start typing
        timeout = setTimeout(() => {
          setCurrentIndex((prev) => (prev + 1) % titles.length);
          setIsTyping(true);
        }, 0);
      }
    }

    return () => clearTimeout(timeout);
  }, [currentText, isTyping, currentIndex]);

  return (
    <span className="inline-block min-h-[1em]">
      {currentText}
      <span className="animate-pulse">|</span>
    </span>
  );
}

export function HeroSection() {
  const { isInitialLoad } = useInitialLoad();

  return (
    <section
      className="min-h-screen flex items-center justify-center px-6 py-20 pt-40 md:pt-32"
      style={{
        background: `
          /* Black fade at bottom */
          linear-gradient(
            to bottom,
            rgba(0,0,0,0) 60%,
            rgba(0,0,0,0.6) 85%,
            rgba(0,0,0,1) 100%
          ),

          /* Vignette bottom-left */
          radial-gradient(
            circle at 12% 78%,
            #191B2D 0%,
            #161119 20%,
            #231B0E 38%,
            rgba(0,0,0,0) 70%
          ),

          /* Main diagonal sweep */
          linear-gradient(
            118deg,
            #363021 0%,
            #464746 12%,
            #3F454D 24%,
            #474B5E 38%,
            #313957 52%,
            #2A385E 63%,
            #25355C 72%,
            #2E4B76 82%,
            #526E9D 94%,
            #A6A6A6 100%
          )
        `,
      }}
    >
      <div className="w-full max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-center pt-20">
          {/* Image Column */}
          <motion.div
            initial={{ opacity: 0, x: -50, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{
              duration: 1,
              delay: isInitialLoad ? 3.8 : 0.6,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="flex justify-center lg:justify-start order-2 lg:order-1"
          >
            <div className="relative">
              <div className="w-80 h-80 lg:w-96 lg:h-96 relative">
                <Image
                  src="/profile.png"
                  alt="Rolando Cepeda"
                  fill
                  priority
                  sizes="(max-width: 768px) 320px, 384px"
                  quality={90}
                  className="object-cover rounded-full shadow-card border border-border-subtle"
                />
              </div>
              {/* Subtle background decoration */}
              <motion.div
                className="absolute -inset-4 bg-linear-to-br from-accent-soft to-transparent rounded-full -z-10 opacity-60"
                initial={{ scale: 0, rotate: 180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{
                  duration: 1.5,
                  delay: isInitialLoad ? 4.2 : 0.8,
                  ease: [0.16, 1, 0.3, 1],
                }}
              />
            </div>
          </motion.div>

          {/* Content Column */}
          <div className="space-y-8 text-center lg:text-left order-1 lg:order-2">
            {/* Main Headline */}
            <div className="space-y-6 overflow-hidden">
              <motion.h1 className="text-5xl lg:text-7xl font-bold text-text-primary leading-[0.9] tracking-tight">
                <motion.span
                  initial={{ opacity: 0, y: 100 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.8,
                    delay: isInitialLoad ? 3.4 : 0.2,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="block"
                >
                  HELLO, I&apos;M
                </motion.span>
                <motion.span
                  initial={{ opacity: 0, y: 100 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.8,
                    delay: isInitialLoad ? 3.6 : 0.4,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="block lg:inline bg-linear-to-r from-white via-gray-200 to-white bg-clip-text text-transparent"
                >
                  ROLANDO CEPEDA
                </motion.span>
              </motion.h1>

              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{
                  duration: 0.6,
                  delay: isInitialLoad ? 3.8 : 0.6,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="text-xl lg:text-2xl font-medium text-text-secondary"
              >
                <TypewriterEffect />
              </motion.div>
            </div>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: isInitialLoad ? 4.0 : 0.8,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="text-lg text-text-secondary max-w-2xl leading-relaxed"
            >
              Building scalable systems and elegant interfaces. I specialize in
              cloud infrastructure, CI/CD pipelines, and full-stack development,
              helping teams deliver software faster and more reliably.
            </motion.p>

            {/* CTA Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: isInitialLoad ? 4.2 : 1.0,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="flex justify-center lg:justify-start"
            >
              <motion.button
                onClick={() => window.open("/resume", "_blank")}
                className="inline-flex items-center justify-center px-6 py-3 text-sm font-medium text-text-primary bg-accent hover:bg-accent-hover border border-border-subtle rounded-md transition-colors duration-150 hover:shadow-hover"
                whileHover={{
                  scale: 1.05,
                  boxShadow: "0 10px 25px rgba(255,255,255,0.1)",
                }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
              >
                View Resume
              </motion.button>
            </motion.div>

            {/* Quick Links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: isInitialLoad ? 4.4 : 1.2,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="flex items-center gap-6 justify-center lg:justify-start text-sm"
            >
              <motion.a
                href="https://github.com/rolandocepedadev"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-text-muted hover:text-foreground transition-colors duration-150 group"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <svg
                  className="w-4 h-4"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                </svg>
                GitHub
                <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-150">
                  ↗
                </span>
              </motion.a>

              <motion.div
                className="w-1 h-1 bg-border-subtle rounded-full"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{
                  delay: isInitialLoad ? 4.6 : 1.4,
                  duration: 0.3,
                }}
              />

              <motion.a
                href="https://www.linkedin.com/in/rolando-cepeda-3a520814a/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-text-muted hover:text-foreground transition-colors duration-150 group"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <svg
                  className="w-4 h-4"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
                LinkedIn
                <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-150">
                  ↗
                </span>
              </motion.a>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
