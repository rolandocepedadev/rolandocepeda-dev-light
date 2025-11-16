"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { redirect } from "next/navigation";
import Link from "next/link";
import { use } from "react";
import { Toolbar } from "../../components/ui/Toolbar";
import { projects } from "@/data/projects";

type PageParams = {
  slug: string;
};

export default function Project({ params }: { params: Promise<PageParams> }) {
  const unwrappedParams = use(params);

  const project = projects.find(
    (project) => project.slug === unwrappedParams.slug,
  );

  if (!project) {
    redirect("/projects");
  }

  return (
    <main className="bg-background">
      <Toolbar />
      <div className="px-2 lg:px-4 pt-[200px] md:pt-[clamp(128px,12vw,500px)]">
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
            href="/projects"
            className="inline-flex items-center gap-2 text-sm font-medium text-neutral-600 hover:text-neutral-900 transition-colors duration-300 group"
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
            Back to Projects
          </Link>
        </motion.div>

        <motion.div
          initial={{ y: "24px", opacity: 0, scale: 0.95 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          transition={{
            duration: 1,
            delay: 0.8,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="flex flex-col items-center gap-[clamp(64px,6vw,200px)] px-3 lg:px-4 pt-[clamp(64px,10vw,128px)] pb-3 lg:pb-4 rounded-2xl lg:rounded-[20px] bg-neutral-900"
        >
          <div className="overflow-hidden">
            <motion.h1
              initial={{ y: "100%" }}
              animate={{ y: "0%" }}
              transition={{
                duration: 1,
                delay: 1,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="w-full text-neutral-100 text-center text-5xl md:text-[clamp(64px,8vw,180px)] font-bold uppercase leading-[0.85]"
            >
              {project.title}
            </motion.h1>
          </div>

          <div className="flex flex-col gap-12 lg:gap-16 2xl:gap-[clamp(64px,5vw,150px)] px-4 lg:px-5 pt-5 lg:pt-6 pb-4 lg:pb-5 rounded-lg lg:rounded-xl bg-neutral-800">
            <div className="flex flex-col gap-8 lg:grid lg:grid-cols-12">
              <div className="flex flex-col gap-3 col-span-2">
                <div className="overflow-hidden">
                  <motion.p
                    initial={{ y: "100%" }}
                    animate={{ y: 0 }}
                    transition={{
                      duration: 1,
                      delay: 1.2,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="text-xs lg:text-[clamp(14px,0.8vw,18px)] text-neutral-400 uppercase font-medium tracking-wider"
                  >
                    Year
                  </motion.p>
                </div>

                <div className="overflow-hidden">
                  <motion.p
                    initial={{ y: "100%" }}
                    animate={{ y: 0 }}
                    transition={{
                      duration: 1,
                      delay: 1.3,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="text-[clamp(48px,3.5vw,96px)] text-neutral-100 font-semibold tracking-tight leading-[0.8]"
                  >
                    {project.year}
                  </motion.p>
                </div>
              </div>

              <div className="flex flex-col gap-3 col-span-4">
                <div className="overflow-hidden">
                  <motion.p
                    initial={{ y: "100%" }}
                    animate={{ y: 0 }}
                    transition={{
                      duration: 1,
                      delay: 1.2,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="text-xs lg:text-[clamp(14px,0.8vw,18px)] text-neutral-400 uppercase font-medium tracking-wider"
                  >
                    Services
                  </motion.p>
                </div>

                <ul className="flex gap-1.5 2xl:gap-2 flex-wrap">
                  {project.keywords.map((keyword, index) => (
                    <motion.li
                      key={keyword}
                      initial={{ y: 24, opacity: 0, scale: 0.9 }}
                      animate={{ y: 0, opacity: 1, scale: 1 }}
                      transition={{
                        duration: 1,
                        delay: 1.3 + index * 0.025,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      className="text-[10px] lg:text-[clamp(12px,0.7vw,16px)] text-neutral-100 uppercase tracking-[1.1] bg-neutral-100/10 px-2 3xl:px-3 pt-2 pb-1.5 rounded-md whitespace-nowrap font-mono"
                    >
                      {keyword}
                    </motion.li>
                  ))}
                </ul>
              </div>

              <div className="hidden lg:block col-span-1"></div>

              <div className="flex flex-col gap-3 col-span-5">
                <div className="overflow-hidden">
                  <motion.p
                    initial={{ y: "100%" }}
                    animate={{ y: 0 }}
                    transition={{
                      duration: 1,
                      delay: 1.2,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="text-xs lg:text-[clamp(14px,0.8vw,18px)] text-neutral-400 uppercase font-medium tracking-wider"
                  >
                    Summary
                  </motion.p>
                </div>

                <div className="overflow-hidden">
                  <motion.p
                    initial={{ y: "100%" }}
                    animate={{ y: 0 }}
                    transition={{
                      duration: 1,
                      delay: 1.3,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="text-[clamp(16px,1.3vw,30px)] text-neutral-100 font-medium leading-[1.3]"
                  >
                    {project.summary}
                  </motion.p>
                </div>

                {project.url ? (
                  <div className="overflow-hidden">
                    {/*<motion.a
                      initial={{ y: "100%" }}
                      animate={{ y: 0 }}
                      transition={{
                        duration: 1,
                        delay: 1.3,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs lg:text-[clamp(14px,0.8vw,18px)] text-neutral-400 uppercase font-medium tracking-wider flex items-center gap-1 hover:underline hover:text-neutral-100 transition-all duration-300"
                    >
                      Visit site
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                        />
                      </svg>
                    </motion.a>*/}
                  </div>
                ) : null}
              </div>
            </div>

            <div className="flex flex-col gap-4 lg:gap-5">
              {project.media.map((media, index) => {
                // Every 4th item (index 2, 6, 10...) starts a half-width pair
                if (index % 4 === 2) {
                  return (
                    <div key={index} className="flex gap-4 lg:gap-5">
                      <motion.div
                        initial={{ y: 32, opacity: 0, scale: 0.98 }}
                        animate={{ y: 0, opacity: 1, scale: 1 }}
                        transition={{
                          duration: 1,
                          delay: 1.5 + index * 0.1,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                        className="w-1/2 h-[160px] lg:h-[clamp(300px,20vw,600px)] rounded-lg lg:rounded-xl overflow-hidden relative bg-neutral-700"
                      >
                        <Image
                          src={media.url}
                          alt={project.title}
                          fill
                          className="object-cover"
                        />
                      </motion.div>
                      {project.media[index + 1] && (
                        <motion.div
                          initial={{ y: 32, opacity: 0, scale: 0.98 }}
                          animate={{ y: 0, opacity: 1, scale: 1 }}
                          transition={{
                            duration: 1,
                            delay: 1.5 + (index + 1) * 0.1,
                            ease: [0.16, 1, 0.3, 1],
                          }}
                          className="w-1/2 h-[160px] lg:h-[clamp(300px,20vw,600px)] rounded-lg lg:rounded-xl overflow-hidden relative bg-neutral-700"
                        >
                          <Image
                            src={project.media[index + 1].url}
                            alt={project.title}
                            fill
                            className="object-cover"
                          />
                        </motion.div>
                      )}
                    </div>
                  );
                }

                // Skip if this item is part of a half-width pair
                if (index % 4 === 3) {
                  return null;
                }

                // Render full-width items
                return (
                  <motion.div
                    key={index}
                    initial={{ y: 32, opacity: 0, scale: 0.98 }}
                    animate={{ y: 0, opacity: 1, scale: 1 }}
                    transition={{
                      duration: 1,
                      delay: 1.5 + index * 0.1,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="w-full h-[200px] lg:h-[clamp(400px,35vw,800px)] rounded-lg lg:rounded-xl overflow-hidden relative bg-neutral-700"
                  >
                    <Image
                      src={media.url}
                      alt={project.title}
                      fill
                      className="object-cover"
                    />
                  </motion.div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </main>
  );
}
