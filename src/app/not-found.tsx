import Link from "next/link";

export default function NotFound() {
  return (
    <div className="max-w-5xl mx-auto px-6 py-24 space-y-4">
      <p className="text-xs font-mono uppercase tracking-wider text-[var(--muted)]">
        404 / Route Not Found
      </p>
      <h1 className="text-3xl font-semibold tracking-tight text-[var(--ink)]">
        This page does not exist.
      </h1>
      <p className="text-sm text-[var(--muted)] max-w-md">
        The requested route could not be found in this static build.
      </p>
      <div className="pt-2">
        <Link
          href="/"
          className="inline-block text-sm font-mono text-[var(--accent)] hover:underline"
        >
          &lt;- Return home
        </Link>
      </div>
    </div>
  );
}
