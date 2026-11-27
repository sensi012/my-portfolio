import { ArrowUpRight, Mail } from "lucide-react";
import Link from "next/link";
import { CopyEmailButton } from "@/components/CopyEmailButton";
import { ProjectList } from "@/components/ProjectList";
import {
  CERTIFICATIONS,
  EDUCATION,
  PROFILE,
  SKILL_GROUPS,
} from "@/data/profile";

export default function HomePage() {
  return (
    <div className="max-w-5xl mx-auto px-6">
      {/* Hero */}
      <section className="pt-14 pb-16 sm:pt-20 sm:pb-20 border-b border-[var(--border)]">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12 items-start">
          <div className="md:col-span-8 space-y-6">
            <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-[var(--muted)]">
              <span className="inline-flex items-center gap-2 text-[var(--accent)] font-medium">
                <span
                  className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]"
                  aria-hidden="true"
                />
                {PROFILE.availability}
              </span>
              <span className="text-[var(--border-strong)]">/</span>
              <span>{PROFILE.location}</span>
            </div>

            <div className="space-y-2">
              <h1 className="text-3xl sm:text-5xl font-semibold tracking-tight text-[var(--ink)]">
                {PROFILE.displayName}
              </h1>
              <p className="text-base sm:text-lg font-mono text-[var(--muted)]">
                {PROFILE.role} — AWS · Terraform · Containers · CI/CD
              </p>
            </div>

            <p className="text-base leading-relaxed text-[var(--muted)] max-w-2xl">
              {PROFILE.summary}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded bg-[var(--ink)] text-[var(--bg)] hover:opacity-90 transition-opacity"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
                <span>Get in touch</span>
              </a>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-mono rounded border border-[var(--border)] bg-[var(--surface)] text-[var(--ink)] hover:border-[var(--border-strong)] transition-colors"
              >
                <span>GitHub</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-mono rounded border border-[var(--border)] bg-[var(--surface)] text-[var(--ink)] hover:border-[var(--border-strong)] transition-colors"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
              <Link
                href="/#projects"
                className="px-2 py-2 text-sm font-mono text-[var(--accent)] hover:underline"
              >
                Inspect builds -&gt;
              </Link>
            </div>
          </div>

          <div className="md:col-span-4 flex md:justify-end">
            <figure className="w-56 sm:w-64 md:w-full max-w-[260px]">
              <div className="aspect-[4/5] overflow-hidden rounded border border-[var(--border)] bg-[var(--surface)]">
                <img
                  src={PROFILE.portraitSrc}
                  alt={PROFILE.portraitAlt}
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <figcaption className="mt-2.5 flex items-center justify-between text-[11px] font-mono text-[var(--muted)]">
                <span>{PROFILE.fullName}</span>
                <span>AZ-900</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="py-16 sm:py-20 border-b border-[var(--border)]">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-mono uppercase tracking-wider text-[var(--muted)]">
              Selected Builds
            </p>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[var(--ink)] mt-1">
              Infrastructure &amp; DevOps Projects
            </h2>
          </div>
          <p className="text-sm text-[var(--muted)] max-w-md">
            Each build includes Terraform modules, security boundaries, cost or
            resource tradeoffs, and post-build lessons learned.
          </p>
        </div>

        <ProjectList />
      </section>

      {/* Technical Specification / Skills */}
      <section id="skills" className="py-16 sm:py-20 border-b border-[var(--border)]">
        <div className="mb-8">
          <p className="text-xs font-mono uppercase tracking-wider text-[var(--muted)]">
            Technical Stack
          </p>
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[var(--ink)] mt-1">
            Tools &amp; Capabilities
          </h2>
        </div>

        <div className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
          {SKILL_GROUPS.map((group) => (
            <div
              key={group.category}
              className="py-5 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 items-baseline"
            >
              <h3 className="md:col-span-3 text-xs font-mono font-medium uppercase tracking-wider text-[var(--muted)]">
                {group.category}
              </h3>
              <p className="md:col-span-9 text-sm sm:text-base leading-relaxed text-[var(--ink)]">
                {group.items.join(" · ")}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Education & Certifications */}
      <section id="credentials" className="py-16 sm:py-20 border-b border-[var(--border)]">
        <div className="mb-8">
          <p className="text-xs font-mono uppercase tracking-wider text-[var(--muted)]">
            Credentials
          </p>
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[var(--ink)] mt-1">
            Education &amp; Certifications
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-5">
            <h3 className="text-xs font-mono uppercase tracking-wider text-[var(--muted)] mb-4">
              Education
            </h3>
            <div className="border border-[var(--border)] bg-[var(--surface)] rounded p-5 space-y-2">
              <p className="text-base font-semibold text-[var(--ink)]">
                {EDUCATION.degree}
              </p>
              <p className="text-sm text-[var(--muted)]">
                {EDUCATION.institution}
              </p>
              <p className="text-xs font-mono text-[var(--muted)] pt-1">
                {EDUCATION.location} · {EDUCATION.period}
              </p>
            </div>
          </div>

          <div className="md:col-span-7">
            <h3 className="text-xs font-mono uppercase tracking-wider text-[var(--muted)] mb-4">
              Certifications &amp; Training
            </h3>
            <ul className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
              {CERTIFICATIONS.map((cert) => (
                <li
                  key={cert.name}
                  className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4"
                >
                  <span
                    className={`text-sm ${
                      cert.primary
                        ? "font-semibold text-[var(--ink)]"
                        : "text-[var(--ink)]"
                    }`}
                  >
                    {cert.name}
                  </span>
                  <span className="text-xs font-mono text-[var(--muted)] shrink-0">
                    {cert.issuer}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="pt-16 sm:pt-20">
        <div className="border border-[var(--border)] bg-[var(--surface)] rounded p-6 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <p className="text-xs font-mono uppercase tracking-wider text-[var(--muted)]">
              Contact
            </p>
            <h2 className="text-2xl font-semibold tracking-tight text-[var(--ink)]">
              Open to Junior DevOps &amp; Cloud roles
            </h2>
            <p className="text-sm sm:text-base text-[var(--muted)]">
              Reach out by email for roles, infrastructure projects, or code
              walkthroughs.
            </p>
          </div>

          <div className="flex flex-col items-start md:items-end gap-3">
            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={`mailto:${PROFILE.email}`}
                className="text-sm font-mono font-medium text-[var(--ink)] hover:text-[var(--accent)] transition-colors"
              >
                {PROFILE.email}
              </a>
              <CopyEmailButton email={PROFILE.email} />
            </div>
            <div className="flex items-center gap-4 text-xs font-mono text-[var(--muted)]">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-[var(--ink)] transition-colors"
              >
                <span>github.com/{PROFILE.githubHandle}</span>
                <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
              </a>
              <span>/</span>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-[var(--ink)] transition-colors"
              >
                <span>linkedin.com/{PROFILE.linkedinHandle}</span>
                <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
