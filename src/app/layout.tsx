import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { Navbar } from "@/components/Navbar";
import { PROFILE } from "@/data/profile";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${PROFILE.displayName} — ${PROFILE.role}`,
  description:
    "DevOps & AWS Cloud Infrastructure portfolio of Isaiah Adepegba. Modular Terraform, multi-tier VPCs, ECS Fargate, Docker, GitHub Actions OIDC, and Linux observability.",
  openGraph: {
    title: `${PROFILE.displayName} — ${PROFILE.role}`,
    description:
      "Production-style AWS infrastructure, Terraform IaC, container security, and CI/CD case studies.",
    type: "website",
  },
};

const THEME_INIT_SCRIPT = `
(function() {
  try {
    var saved = localStorage.getItem('theme');
    var theme = saved === 'dark' || saved === 'light'
      ? saved
      : (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    document.documentElement.setAttribute('data-theme', theme);
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <footer className="border-t border-[var(--border)] mt-24">
          <div className="max-w-5xl mx-auto px-6 py-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs font-mono text-[var(--muted)]">
            <div>
              <span>{PROFILE.fullName}</span>
              <span className="mx-2 text-[var(--border-strong)]">/</span>
              <span>{PROFILE.location}</span>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <span>Built with Next.js static export</span>
              <span className="text-[var(--border-strong)]">·</span>
              <span>Deployed via Terraform + OIDC to S3 &amp; CloudFront</span>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
