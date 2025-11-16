"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";
// import { ProjectCard } from "../components/ui/ProjectCard";
import ProjectCard from "../ui/ProjectCard";
import { projects } from "@/data/projects";

function Copy({
  children,
  delay = 0,
}: {
  children: React.ReactNode;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ y: "100%" }}
      whileInView={{ y: "0%" }}
      viewport={{ once: true }}
      transition={{
        duration: 0.6,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
      className="overflow-hidden"
    >
      <div>{children}</div>
    </motion.div>
  );
}

export function ProjectsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, {
    once: true,
    margin: "0px 0px -55% 0px",
  });

  return (
    <section
      ref={sectionRef}
      className="flex flex-col items-center py-28 px-4 lg:px-8"
    >
      <h2 className="flex justify-between w-full mb-6 lg:mb-8">
        <Copy>
          <span className="text-[clamp(48px,12vw,200px)] font-bold tracking-tight leading-[0.8] uppercase text-text-primary">
            Work
          </span>
        </Copy>
        <Copy delay={0.2}>
          <span className="text-[clamp(48px,12vw,200px)] font-bold tracking-tight leading-[0.8] uppercase text-text-primary">
            &apos;25
          </span>
        </Copy>
      </h2>

      <ul className="flex flex-col lg:flex-row gap-3 lg:gap-4 w-full mb-8 lg:mb-16">
        <motion.li
          initial={{ y: 24, opacity: 0, scale: 0.98 }}
          animate={isInView ? { y: 0, opacity: 1, scale: 1 } : {}}
          transition={{
            duration: 1.5,
            ease: [0.16, 1, 0.3, 1],
          }}
          key={projects[0].title}
          className="w-full lg:w-1/2"
        >
          {/*<ProjectCard
            title={projects[0].title}
            description={projects[0].description}
            image={projects[0].image}
            href={projects[0].href}
            techStack={projects[0].techStack}
            delay={0}
          />*/}
          <ProjectCard project={projects[0]} index={0} />
        </motion.li>
        <motion.li
          initial={{ y: 24, opacity: 0, scale: 0.98 }}
          animate={isInView ? { y: 0, opacity: 1, scale: 1 } : {}}
          transition={{
            duration: 1.5,
            delay: 0.2,
            ease: [0.16, 1, 0.3, 1],
          }}
          key={projects[1].title}
          className="w-full lg:w-1/2"
        >
          {/*<ProjectCard
            title={projects[1].title}
            description={projects[1].description}
            image={projects[1].image}
            href={projects[1].href}
            techStack={projects[1].techStack}
            delay={0}
          />*/}
          <ProjectCard project={projects[1]} index={1} />
        </motion.li>
      </ul>

      <Link
        href="/projects"
        className="flex items-center gap-1 group hover:gap-2 transition-all duration-300"
      >
        <span className="text-[clamp(20px,1.5vw,32px)] font-medium text-text-primary group-hover:text-text-secondary transition-colors duration-300">
          See all
        </span>
        <svg
          className="w-6 h-6 text-text-primary group-hover:text-text-secondary transition-colors duration-300"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M17 8l4 4m0 0l-4 4m4-4H3"
          />
        </svg>
      </Link>
    </section>
  );
}
