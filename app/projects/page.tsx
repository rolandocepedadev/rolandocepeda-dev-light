"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import ProjectCard from "../components/ui/ProjectCard";
import { Toolbar } from "../components/ui/Toolbar";
import { projects } from "@/data/projects";

export default function Projects() {
  return (
    <main className="bg-background min-h-screen">
      <Toolbar />
      <div className="px-4 lg:px-8 pt-[200px] md:pt-[clamp(128px,12vw,500px)]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.6,
            delay: 0.3,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="mb-8"
        >
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-text-secondary hover:text-text-primary transition-colors duration-300 group"
          >
            <svg
              className="w-4 h-4 group-hover:-translate-x-1 transition-transform duration-300"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M10 19l-7-7m0 0l7-7m-7 7h18"
              />
            </svg>
            Back to Home
          </Link>
        </motion.div>
        <div className="overflow-hidden mb-3 lg:mb-5">
          <motion.p
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            transition={{
              duration: 0.8,
              delay: 0.8,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="text-[clamp(14px,1.2vw,24px)] font-medium text-text-secondary"
          >
            [2016-2025]
          </motion.p>
        </div>
        <div className="overflow-hidden">
          <motion.h1
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            transition={{
              duration: 1,
              delay: 0.9,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="text-[clamp(48px,7.5vw,200px)] font-bold uppercase leading-[0.8] tracking-tight text-text-primary"
          >
            Selected Projects
          </motion.h1>
        </div>
      </div>

      <ProjectList />
    </main>
  );
}

function ProjectList() {
  return (
    <div className="px-2 lg:px-4 py-4 lg:py-6">
      <motion.div
        initial={{ y: "24px", opacity: 0, scale: 0.95 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        transition={{
          duration: 1,
          delay: 0.8,
          ease: [0.16, 1, 0.3, 1],
        }}
        className="w-full bg-section-alt rounded-2xl lg:rounded-[20px] p-3 lg:p-4"
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 lg:gap-4">
          {projects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>
      </motion.div>
    </div>
  );
}
