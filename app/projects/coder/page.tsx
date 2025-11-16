"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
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
              CODER
            </h1>
            <p className="text-xl lg:text-2xl text-text-secondary max-w-3xl mx-auto">
              Cyber Ops Deployment &amp; Environment Runner – a DevSecOps
              platform that lets cyber operators spin up mission-ready ranges in
              minutes instead of days.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button href="https://rolandocepeda.dev" external>
                View Portfolio
              </Button>
              <Button
                variant="secondary"
                href="https://github.com/rolandocepeda"
                external
              >
                View GitHub Profile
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
          <div className="relative aspect-[16/10] bg-secondary-background rounded-xl overflow-hidden shadow-card">
            <Image
              src="/projects/coder/deployments.png"
              alt="CODER deployments dashboard showing active cyber ranges"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 1200px"
            />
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
                  CODER (Cyber Ops Deployment &amp; Environment Runner) is a
                  DevSecOps platform that allows cyber operators to deploy
                  on-demand cyber mission test environments through a single,
                  modern interface. It wraps GitLab CI/CD, Terraform, Proxmox,
                  and Azure into a cohesive experience so operators can request,
                  monitor, and destroy full ranges without waiting on
                  infrastructure teams.
                </p>
                <p className="text-text-secondary leading-relaxed mt-4">
                  The system reduced environment creation from multi-day manual
                  work to a repeatable workflow that takes about five minutes,
                  while preserving all the guardrails, logging, and security
                  controls required for classified networks.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                <h3 className="text-2xl font-semibold text-text-primary mb-4">
                  Key Capabilities
                </h3>
                <ul className="space-y-3 text-text-secondary">
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 bg-accent rounded-full mt-2.5 flex-shrink-0"></span>
                    Ephemeral cyber ranges on demand, provisioned and destroyed
                    via GitLab pipelines backed by Terraform and Proxmox.
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 bg-accent rounded-full mt-2.5 flex-shrink-0"></span>
                    Multi-cloud support: Proxmox clusters for targets and Azure
                    AVD for operator workstations.
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 bg-accent rounded-full mt-2.5 flex-shrink-0"></span>
                    User-aware deployments with owner, username, and uptime
                    metadata so teams can search and audit deployments across
                    enclaves.
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 bg-accent rounded-full mt-2.5 flex-shrink-0"></span>
                    Robust destroy workflows with state locking, retries, and
                    safety rails to prevent orphaned infrastructure.
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 bg-accent rounded-full mt-2.5 flex-shrink-0"></span>
                    Built from MVP to production in two sprints and deployed
                    into a Top Secret network for real cyber mission testing.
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
                  The UI is built with Next.js, TypeScript, Tailwind CSS, and
                  Framer Motion to provide a responsive, operator-friendly
                  experience. CODER talks to GitLab CI/CD components that
                  orchestrate Terraform modules, Ansible roles, and Packer
                  images to create and configure Proxmox VMs, Azure AVD
                  workstations, networking, and domain controllers.
                </p>
                <p className="text-text-secondary leading-relaxed">
                  Proxmox clusters host target systems, while Azure handles
                  operator access. The platform standardizes environment
                  definitions, centralizes state and logging, and provides clear
                  status for ranges (queued, ready, destroying, error). This
                  turns what used to be a manual three-day provisioning process
                  into an automated, repeatable pipeline that takes minutes and
                  can be safely run inside classified networks.
                </p>
              </motion.div>
            </div>

            {/* Sidebar */}
            <div className="space-y-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6 }}
                className="bg-secondary-background border border-border-subtle rounded-xl p-6 shadow-card"
              >
                <h3 className="text-lg font-semibold text-text-primary mb-4">
                  Tech Stack
                </h3>
                <div className="flex flex-wrap gap-2">
                  {[
                    "Next.js",
                    "TypeScript",
                    "Tailwind CSS",
                    "Framer Motion",
                    "GitLab CI/CD",
                    "Terraform",
                    "Ansible",
                    "Proxmox",
                    "Azure",
                    "Packer",
                  ].map((tech) => (
                    <span
                      key={tech}
                      className="inline-flex items-center px-3 py-1 bg-accent-soft text-text-secondary text-sm rounded-full border border-border-subtle hover:bg-hover-surface transition-colors duration-150"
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
                className="bg-secondary-background border border-border-subtle rounded-xl p-6 shadow-card"
              >
                <h3 className="text-lg font-semibold text-text-primary mb-4">
                  Project Info
                </h3>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-text-muted font-medium">Role:</span>
                    <span className="text-text-secondary">
                      Technical Lead &amp; Full-Stack Developer
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-text-muted font-medium">
                      Timeline:
                    </span>
                    <span className="text-text-secondary">
                      MVP in 2 sprints, ongoing evolution
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-text-muted font-medium">Status:</span>
                    <span className="text-text-secondary">
                      Deployed to multiple networks (including TS)
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-text-muted font-medium">Impact:</span>
                    <span className="text-text-secondary">
                      Reduced range provisioning from ~3 days to ~5 minutes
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
