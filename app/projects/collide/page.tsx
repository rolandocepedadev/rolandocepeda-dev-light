"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Button } from "../../components/ui/Button";

export default function PortfolioProject() {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-border-subtle">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-text-secondary hover:text-text-primary transition-colors duration-200"
          >
            ← Back to Home
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="py-16 lg:py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center space-y-6"
          >
            <h1 className="text-4xl lg:text-6xl font-bold text-text-primary">
              Collide
            </h1>
            <p className="text-xl lg:text-2xl text-text-secondary max-w-3xl mx-auto">
              A comprehensive team collaboration platform enabling seamless
              project management and real-time communication
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button href="https://collide-demo.com" external>
                View Demo
              </Button>
              <Button
                variant="secondary"
                href="https://github.com/rolandocepeda/collide"
                external
              >
                View on GitHub
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Project Image */}
      <motion.section
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="px-6 mb-16"
      >
        <div className="max-w-6xl mx-auto">
          <div className="relative aspect-[16/10] bg-hover-surface rounded-xl overflow-hidden shadow-hover">
            <div className="flex items-center justify-center h-full text-text-muted">
              <div className="text-center">
                <div className="w-24 h-24 bg-border-subtle rounded-lg mb-4 mx-auto flex items-center justify-center">
                  <svg
                    className="w-12 h-12"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
                <p>Project Screenshot Placeholder</p>
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      {/* Project Details */}
      <section className="px-6 pb-20">
        <div className="max-w-4xl mx-auto">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
              >
                <h2 className="text-3xl font-bold text-text-primary mb-4">
                  Overview
                </h2>
                <p className="text-text-secondary leading-relaxed">
                  Collide is a modern team collaboration platform designed to
                  streamline project management and enhance team communication.
                  Built with React and Node.js, it features real-time messaging,
                  task management, file sharing, and integrated video calls to
                  keep teams connected and productive.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                <h3 className="text-2xl font-semibold text-text-primary mb-4">
                  Key Features
                </h3>
                <ul className="space-y-3 text-text-secondary">
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 bg-accent rounded-full mt-2.5 flex-shrink-0"></span>
                    Real-time messaging with Socket.io for instant team
                    communication
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 bg-accent rounded-full mt-2.5 flex-shrink-0"></span>
                    Task management with drag-and-drop kanban boards
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 bg-accent rounded-full mt-2.5 flex-shrink-0"></span>
                    File sharing and collaborative document editing
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 bg-accent rounded-full mt-2.5 flex-shrink-0"></span>
                    Integrated video calls and screen sharing capabilities
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 bg-accent rounded-full mt-2.5 flex-shrink-0"></span>
                    Advanced user permissions and team management
                  </li>
                </ul>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.5 }}
              >
                <h3 className="text-2xl font-semibold text-text-primary mb-4">
                  Technical Implementation
                </h3>
                <p className="text-text-secondary leading-relaxed mb-4">
                  The platform is built with a React frontend and Node.js
                  backend, utilizing Socket.io for real-time communication.
                  PostgreSQL serves as the primary database, with Redis for
                  caching and session management. The application features a
                  microservices architecture for scalability.
                </p>
                <p className="text-text-secondary leading-relaxed">
                  File uploads are handled through AWS S3 with CloudFront CDN
                  for optimal performance. The video calling feature is
                  implemented using WebRTC with a TURN server for NAT traversal.
                  JWT authentication ensures secure user sessions across all
                  services.
                </p>
              </motion.div>
            </div>

            {/* Sidebar */}
            <div className="space-y-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6 }}
                className="bg-surface border border-border-subtle rounded-xl p-6"
              >
                <h3 className="text-lg font-semibold text-text-primary mb-4">
                  Tech Stack
                </h3>
                <div className="flex flex-wrap gap-2">
                  {[
                    "React",
                    "Node.js",
                    "PostgreSQL",
                    "Socket.io",
                    "WebRTC",
                    "AWS S3",
                    "Redis",
                  ].map((tech) => (
                    <span
                      key={tech}
                      className="inline-flex items-center px-3 py-1 bg-hover-surface text-text-secondary text-sm rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.7 }}
                className="bg-surface border border-border-subtle rounded-xl p-6"
              >
                <h3 className="text-lg font-semibold text-text-primary mb-4">
                  Project Info
                </h3>
                <div className="space-y-3 text-sm">
                  <div>
                    <span className="text-text-muted">Role:</span>
                    <span className="text-text-secondary ml-2">
                      Full-Stack Development
                    </span>
                  </div>
                  <div>
                    <span className="text-text-muted">Timeline:</span>
                    <span className="text-text-secondary ml-2">6 months</span>
                  </div>
                  <div>
                    <span className="text-text-muted">Status:</span>
                    <span className="text-text-secondary ml-2">
                      In Development
                    </span>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.8 }}
              >
                <Button href="/" className="w-full">
                  ← Back to Projects
                </Button>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
