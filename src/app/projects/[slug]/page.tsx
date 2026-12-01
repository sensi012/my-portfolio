import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { ArchitectureDiagram } from "@/components/ArchitectureDiagram";
import { PROFILE } from "@/data/profile";
import { getProjectBySlug, PROJECTS } from "@/data/projects";

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return { title: `Not Found — ${PROFILE.displayName}` };
  }
  return {
    title: `${project.title} — ${PROFILE.displayName}`,
    description: project.summary,
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    notFound();
  }

  const currentIdx = PROJECTS.findIndex((p) => p.slug === project.slug);
  const prevProject = currentIdx > 0 ? PROJECTS[currentIdx - 1] : null;
  const nextProject =
    currentIdx < PROJECTS.length - 1 ? PROJECTS[currentIdx + 1] : null;

  return (
    <div className="max-w-5xl mx-auto px-6 pt-10 sm:pt-14">
      <Link
        href="/#projects"
        className="inline-flex items-center gap-1.5 text-xs font-mono text-[var(--muted)] hover:text-[var(--ink)] transition-colors"
      >
        <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
        <span>All projects</span>
      </Link>

      {/* Header */}
      <header className="mt-8 pb-10 border-b border-[var(--border)] space-y-5">
        <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[var(--muted)]">
          <span>Project {project.index}</span>
          <span className="text-[var(--border-strong)]">/</span>
          <span>{project.category}</span>
        </div>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[var(--ink)]">
              {project.title}
            </h1>
            <p className="text-base sm:text-lg font-mono text-[var(--muted)]">
              {project.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-mono rounded bg-[var(--ink)] text-[var(--bg)] hover:opacity-90 transition-opacity"
            >
              <span>View Repository</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-mono rounded border border-[var(--accent)] text-[var(--accent)] bg-[var(--accent-soft)] hover:opacity-90 transition-opacity"
              >
                <span>Live Demo</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            ) : null}
            {project.videoUrl ? (
              <a
                href={project.videoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-mono rounded border border-[var(--accent)] text-[var(--accent)] bg-[var(--accent-soft)] hover:opacity-90 transition-opacity"
              >
                <span>Loom Walkthrough</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            ) : null}
            {project.releaseUrl ? (
              <a
                href={project.releaseUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-mono rounded border border-[var(--accent)] text-[var(--accent)] bg-[var(--accent-soft)] hover:opacity-90 transition-opacity"
              >
                <span>{project.releaseLabel ?? "Release"}</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            ) : null}
          </div>
        </div>

        <dl className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
          {project.metrics.map((metric) => (
            <div
              key={metric.label}
              className="border border-[var(--border)] bg-[var(--surface)] px-4 py-3 rounded"
            >
              <dt className="text-[11px] font-mono text-[var(--muted)]">
                {metric.label}
              </dt>
              <dd className="text-sm font-mono font-medium text-[var(--ink)] mt-1">
                {metric.value}
              </dd>
            </div>
          ))}
        </dl>
      </header>

      {/* Scenario & Stack */}
      <section className="py-10 border-b border-[var(--border)] grid grid-cols-1 md:grid-cols-12 gap-8">
        <div className="md:col-span-7 space-y-3">
          <h2 className="text-xs font-mono uppercase tracking-wider text-[var(--muted)]">
            Problem &amp; Context
          </h2>
          <p className="text-base leading-relaxed text-[var(--ink)]">
            {project.scenario}
          </p>
          <p className="text-sm sm:text-base leading-relaxed text-[var(--muted)]">
            {project.summary}
          </p>
        </div>

        <div className="md:col-span-5 space-y-3">
          <h2 className="text-xs font-mono uppercase tracking-wider text-[var(--muted)]">
            Stack
          </h2>
          <ul className="flex flex-wrap gap-1.5">
            {project.stack.map((item) => (
              <li
                key={item}
                className="px-2.5 py-1 text-xs font-mono text-[var(--ink)] bg-[var(--surface)] border border-[var(--border)] rounded"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Architecture Schematic */}
      <section className="py-10 border-b border-[var(--border)] space-y-4">
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="text-xs font-mono uppercase tracking-wider text-[var(--muted)]">
            Architecture Overview
          </h2>
          <span className="text-xs font-mono text-[var(--muted)]">
            Simplified data &amp; trust boundary flow
          </span>
        </div>

        <div className="border border-[var(--border)] bg-[var(--surface)] rounded p-4 sm:p-6 overflow-x-auto">
          <ArchitectureDiagram diagramId={project.slug} />
        </div>
      </section>

      {/* Architecture Decisions */}
      <section className="py-10 border-b border-[var(--border)] space-y-5">
        <h2 className="text-xs font-mono uppercase tracking-wider text-[var(--muted)]">
          Key Architecture Decisions
        </h2>

        <div className="border border-[var(--border)] bg-[var(--surface)] rounded overflow-hidden">
          <div className="divide-y divide-[var(--border)]">
            {project.decisions.map((item) => (
              <div
                key={item.decision}
                className="p-5 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6"
              >
                <div className="md:col-span-4 space-y-1">
                  <p className="text-sm font-semibold text-[var(--ink)]">
                    {item.decision}
                  </p>
                  <p className="text-xs font-mono text-[var(--accent)]">
                    {item.choice}
                  </p>
                </div>
                <p className="md:col-span-8 text-sm leading-relaxed text-[var(--muted)]">
                  {item.rationale}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Security & Lessons Learned */}
      <section className="py-10 border-b border-[var(--border)] grid grid-cols-1 md:grid-cols-2 gap-10">
        <div className="space-y-4">
          <h2 className="text-xs font-mono uppercase tracking-wider text-[var(--muted)]">
            Security &amp; Operations Controls
          </h2>
          <ul className="space-y-3">
            {project.securityHighlights.map((point) => (
              <li
                key={point}
                className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--ink)]"
              >
                <CheckCircle2
                  className="w-4 h-4 text-[var(--accent)] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-4">
          <h2 className="text-xs font-mono uppercase tracking-wider text-[var(--muted)]">
            What Surprised Me &amp; Lessons Learned
          </h2>
          <ul className="space-y-3">
            {project.lessonsLearned.map((lesson) => (
              <li
                key={lesson}
                className="border-l-2 border-[var(--border-strong)] pl-3.5 text-sm leading-relaxed text-[var(--muted)]"
              >
                {lesson}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Next / Prev Navigation */}
      <nav
        aria-label="Project navigation"
        className="pt-10 grid grid-cols-1 sm:grid-cols-2 gap-4"
      >
        {prevProject ? (
          <Link
            href={`/projects/${prevProject.slug}/`}
            className="border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--border-strong)] rounded p-4 transition-colors"
          >
            <span className="text-xs font-mono text-[var(--muted)]">
              &lt;- Previous
            </span>
            <p className="text-sm font-semibold text-[var(--ink)] mt-1">
              {prevProject.title}
            </p>
          </Link>
        ) : (
          <div />
        )}

        {nextProject ? (
          <Link
            href={`/projects/${nextProject.slug}/`}
            className="border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--border-strong)] rounded p-4 text-left sm:text-right transition-colors"
          >
            <span className="text-xs font-mono text-[var(--muted)]">
              Next -&gt;
            </span>
            <p className="text-sm font-semibold text-[var(--ink)] mt-1">
              {nextProject.title}
            </p>
          </Link>
        ) : null}
      </nav>
    </div>
  );
}
