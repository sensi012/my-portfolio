"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { PROJECTS, type ProjectCategory } from "@/data/projects";

const CATEGORIES: Array<"All" | ProjectCategory> = [
  "All",
  "AWS & VPC",
  "Containers & CI/CD",
  "Security & Observability",
];

export function ProjectList() {
  const [selected, setSelected] = useState<"All" | ProjectCategory>("All");

  const visibleProjects =
    selected === "All"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === selected);

  return (
    <div>
      <div
        role="tablist"
        aria-label="Filter projects by domain"
        className="flex flex-wrap gap-2 mb-8"
      >
        {CATEGORIES.map((category) => {
          const isActive = selected === category;
          const count =
            category === "All"
              ? PROJECTS.length
              : PROJECTS.filter((p) => p.category === category).length;

          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setSelected(category)}
              className={`px-3 py-1.5 text-xs font-mono rounded border transition-colors cursor-pointer ${
                isActive
                  ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--ink)] font-medium"
                  : "border-[var(--border)] bg-[var(--surface)] text-[var(--muted)] hover:text-[var(--ink)] hover:border-[var(--border-strong)]"
              }`}
            >
              {category} ({count})
            </button>
          );
        })}
      </div>

      <div className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
        {visibleProjects.map((project) => (
          <article
            key={project.slug}
            className="py-7 grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-8 items-start"
          >
            <div className="md:col-span-3 flex md:flex-col justify-between gap-2">
              <span className="font-mono text-xs text-[var(--muted)]">
                {project.index} / {project.category}
              </span>
              <div className="flex flex-wrap items-center gap-3 text-xs font-mono">
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[var(--muted)] hover:text-[var(--ink)] transition-colors"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                </a>
                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[var(--accent)] hover:underline"
                  >
                    <span>Live Demo</span>
                    <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                  </a>
                ) : null}
                {project.videoUrl ? (
                  <a
                    href={project.videoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[var(--accent)] hover:underline"
                  >
                    <span>Loom Demo</span>
                    <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                  </a>
                ) : null}
                {project.releaseUrl ? (
                  <a
                    href={project.releaseUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[var(--accent)] hover:underline"
                  >
                    <span>{project.releaseLabel ?? "Release"}</span>
                    <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                  </a>
                ) : null}
              </div>
            </div>

            <div className="md:col-span-9 space-y-4">
              <div>
                <h3 className="text-xl font-semibold tracking-tight text-[var(--ink)]">
                  <Link
                    href={`/projects/${project.slug}/`}
                    className="hover:text-[var(--accent)] transition-colors"
                  >
                    {project.title}
                  </Link>
                </h3>
                <p className="text-sm font-mono text-[var(--muted)] mt-0.5">
                  {project.subtitle}
                </p>
              </div>

              <p className="text-sm sm:text-base leading-relaxed text-[var(--muted)]">
                {project.summary}
              </p>

              <dl className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
                {project.metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="border border-[var(--border)] bg-[var(--surface)] px-3 py-2 rounded"
                  >
                    <dt className="text-[11px] font-mono text-[var(--muted)]">
                      {metric.label}
                    </dt>
                    <dd className="text-xs font-mono font-medium text-[var(--ink)] mt-0.5">
                      {metric.value}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <ul className="flex flex-wrap gap-1.5">
                  {project.stack.slice(0, 7).map((item) => (
                    <li
                      key={item}
                      className="px-2 py-0.5 text-[11px] font-mono text-[var(--muted)] bg-[var(--surface-subtle)] border border-[var(--border)] rounded"
                    >
                      {item}
                    </li>
                  ))}
                  {project.stack.length > 7 ? (
                    <li className="px-2 py-0.5 text-[11px] font-mono text-[var(--muted)]">
                      +{project.stack.length - 7} more
                    </li>
                  ) : null}
                </ul>

                <Link
                  href={`/projects/${project.slug}/`}
                  className="text-xs font-mono font-medium text-[var(--accent)] hover:underline whitespace-nowrap"
                >
                  Read case study -&gt;
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
