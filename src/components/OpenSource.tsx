
import { motion } from "framer-motion";
import {
  Github,
  GitBranch,
  Users,
  Code2,
  ExternalLink,
  CalendarDays,
  GitPullRequest,
} from "lucide-react";

const experience = {
  organization: "Open Source Connect India",
  role: "Open Source Contributor",
  duration: "September 2026 – October 2026",
  description:
    "Participated in the open-source ecosystem, gaining practical exposure to collaborative development, GitHub workflows, and community-driven software development.",
  highlights: [
    "Explored open-source repositories and their codebases.",
    "Learned collaborative development using Git and GitHub.",
    "Gained experience with pull request workflows and code contributions.",
    "Improved technical communication and problem-solving through open-source collaboration.",
  ],
  technologies: [
    "Java",
    "JavaScript",
    "React",
    "Node.js",
    "Express.js",
    "MongoDB",
    "Python",
    "Git",
    "GitHub",
  ],
};

export default function OpenSource() {
  return (
    <section id="opensource" className="section-container">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="section-title">Open Source Journey</h2>

        <p className="section-subtitle">
          Building, learning, and growing through open-source
          collaboration.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="glass-card mt-12 overflow-hidden p-6 sm:p-8"
      >
        {/* Header */}
        <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex items-start gap-4">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-accent/10">
              <Github className="h-8 w-8 text-accent" />
            </div>

            <div>
              <h3 className="text-xl font-bold">
                {experience.organization}
              </h3>

              <p className="mt-1 text-sm font-medium text-accent">
                {experience.role}
              </p>

              <div className="mt-2 flex items-center gap-2 text-xs text-muted-foreground">
                <CalendarDays className="h-3.5 w-3.5" />
                {experience.duration}
              </div>
            </div>
          </div>

          <span className="w-fit rounded-full border border-accent/20 bg-accent/10 px-3 py-1 text-xs font-medium text-accent">
            Open Source
          </span>
        </div>

        {/* Description */}
        <p className="mt-7 text-sm leading-7 text-muted-foreground">
          {experience.description}
        </p>

        {/* Highlights */}
        <div className="mt-8">
          <h4 className="mb-4 flex items-center gap-2 text-sm font-semibold">
            <GitBranch className="h-4 w-4 text-accent" />
            Experience & Learning
          </h4>

          <div className="space-y-3">
            {experience.highlights.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                className="flex items-start gap-3"
              >
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />

                <p className="text-sm leading-6 text-muted-foreground">
                  {item}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Technologies */}
        <div className="mt-8">
          <h4 className="mb-4 flex items-center gap-2 text-sm font-semibold">
            <Code2 className="h-4 w-4 text-accent" />
            Technologies & Tools
          </h4>

          <div className="flex flex-wrap gap-2">
            {experience.technologies.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-border bg-muted/50 px-3 py-1.5 text-xs text-muted-foreground transition-colors hover:border-accent/40 hover:text-accent"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-5">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Users className="h-4 w-4" />
            Community-driven development
          </div>

          <a
            href="https://github.com/LK-Prajapati07"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-medium text-accent transition-opacity hover:opacity-80"
          >
            View GitHub Profile
            <ExternalLink className="h-4 w-4" />
          </a>
        </div>
      </motion.div>
    </section>
  );
}
