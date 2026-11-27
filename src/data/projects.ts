export type ProjectCategory =
  | "AWS & VPC"
  | "Containers & CI/CD"
  | "Security & Observability";

export type DiagramId =
  | "shopnaija"
  | "school-result-portal"
  | "whistech-platform"
  | "lumina"
  | "jtech-server-monitoring";

export interface ArchitectureDecision {
  decision: string;
  choice: string;
  rationale: string;
}

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface Project {
  index: string;
  slug: DiagramId;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  summary: string;
  scenario: string;
  metrics: ProjectMetric[];
  stack: string[];
  repoUrl: string;
  liveUrl?: string;
  videoUrl?: string;
  decisions: ArchitectureDecision[];
  securityHighlights: string[];
  lessonsLearned: string[];
}

export const PROJECTS: Project[] = [
  {
    index: "01",
    slug: "shopnaija",
    title: "ShopNaija",
    subtitle: "Multi-Tier AWS E-Commerce Infrastructure & SSM Deployment",
    category: "AWS & VPC",
    summary:
      "Migrated a monolithic single-VPS storefront to a 3-tier AWS architecture provisioned with modular Terraform, automated zero-SSH deployments via Python (boto3) and SSM, and serverless media processing.",
    scenario:
      "After crossing 50,000 monthly users, a single-VPS setup suffered flash-sale crashes, exposed SSH/database ports, lacked automated backups, and relied on error-prone manual deployments. The goal was a resilient Multi-AZ environment with isolated network tiers and repeatable deployments.",
    metrics: [
      { label: "Network", value: "3-Tier VPC (6 Subnets)" },
      { label: "SSH Exposure", value: "0 Open Ports (SSM)" },
      { label: "Scaling", value: "2–6 EC2 Graviton ASG" },
      { label: "Cost Model", value: "~$108 Dev / ~$532 Prod" },
    ],
    stack: [
      "Terraform",
      "AWS VPC",
      "CloudFront (OAC)",
      "ALB",
      "EC2 Auto Scaling",
      "RDS PostgreSQL Multi-AZ",
      "Secrets Manager",
      "AWS Lambda",
      "Packer",
      "Python (boto3)",
      "FastAPI",
      "SSM",
      "Trivy",
    ],
    repoUrl: "https://github.com/sensi012/ShopNaija",
    decisions: [
      {
        decision: "Network isolation",
        choice: "6 subnets across 2 AZs (Public, Private App, Private DB)",
        rationale:
          "ALB terminates TLS in public subnets while EC2 instances and Multi-AZ RDS PostgreSQL sit in private subnets with zero direct internet ingress.",
      },
      {
        decision: "Fleet deployment",
        choice: "Python (boto3) script over AWS SSM Run Command",
        rationale:
          "Discovers active ASG instances, ships a release tarball to S3, and updates Uvicorn across the fleet without opening SSH port 22 or managing bastion hosts.",
      },
      {
        decision: "Media delivery & resizing",
        choice: "CloudFront dual-origin + Private S3 OAC + Lambda (Pillow)",
        rationale:
          "Static media requests bypass compute entirely via CloudFront OAC; S3 upload events asynchronously trigger Lambda thumbnail generation.",
      },
      {
        decision: "Environment parity",
        choice: "Terraform Workspaces (dev / prod) + Packer ARM64 AMI",
        rationale:
          "Allows single-NAT, Single-AZ dev (~$108/mo) and Multi-AZ, Graviton3 prod (~$532/mo) from one codebase with pre-baked AMI dependencies.",
      },
    ],
    securityHighlights: [
      "Strict security group chaining: Internet -> ALB (80/443) -> EC2 (8080) -> RDS (5432).",
      "IMDSv2 enforced on launch templates; EBS, RDS, and S3 encrypted at rest.",
      "Database credentials generated via random_password and stored in AWS Secrets Manager.",
      "Trivy integrated in GitHub Actions CI to scan Terraform IaC, Python dependencies, and secrets.",
      "Environment-scoped GitHub OIDC roles restricting dev pipelines from touching prod resources.",
    ],
    lessonsLearned: [
      "SSM Run Command runs in a non-interactive shell that does not source /etc/environment by default; startup scripts must explicitly source it so apps don't fall back to localhost.",
      "Python's built-in http.server returned 301 redirects on /health without a trailing slash, triggering continuous ALB target replacements until replaced with a direct 200 OK handler.",
      "S3 Gateway VPC Endpoints and single_nat_gateway toggles significantly cut NAT data processing charges in dev environments.",
    ],
  },
  {
    index: "02",
    slug: "school-result-portal",
    title: "School Result Portal",
    subtitle: "Serverless ECS Fargate & Multi-AZ RDS Architecture",
    category: "AWS & VPC",
    summary:
      "Containerized Flask portal on AWS ECS Fargate behind an Application Load Balancer with Multi-AZ RDS PostgreSQL, CPU-driven exam-season auto-scaling, and OIDC-authenticated CI/CD.",
    scenario:
      "Nigerian secondary schools often rely on physical result collection and paper archives that break down during holidays or peak release days. This architecture models a reliable, cost-documented cloud portal priced for real school budgets.",
    metrics: [
      { label: "Compute", value: "ECS Fargate (Serverless)" },
      { label: "Database", value: "RDS PostgreSQL Multi-AZ" },
      { label: "Auto-Scaling", value: "2 -> 4 Tasks (70% CPU)" },
      { label: "Standard Tier", value: "~$112 / month (eu-west-1)" },
    ],
    stack: [
      "Terraform",
      "AWS ECS Fargate",
      "ALB",
      "RDS PostgreSQL",
      "AWS ECR",
      "VPC",
      "CloudWatch",
      "Docker",
      "Flask",
      "GitHub Actions (OIDC)",
    ],
    repoUrl: "https://github.com/sensi012/School-Result-Portal",
    videoUrl: "https://www.loom.com/share/523d0f7c42524715a275f3401d02b19e",
    decisions: [
      {
        decision: "ECS Fargate over EC2",
        choice: "Serverless task execution in private subnets",
        rationale:
          "Eliminates OS patching and host management while keeping compute right-sized (0.25 vCPU / 0.5 GB baseline) for predictable school term workloads.",
      },
      {
        decision: "RDS Multi-AZ",
        choice: "Synchronous standby replica with automated failover",
        rationale:
          "Protects availability during result-release spikes when concurrent Matric/PIN queries peak.",
      },
      {
        decision: "Modular Terraform + Workspaces",
        choice: "Isolated vpc, ecs, rds, alb, and oidc modules",
        rationale:
          "Cleanly separates dev, staging, and prod states in an S3 remote backend so additional schools can reuse the same infrastructure blueprint.",
      },
      {
        decision: "Passwordless CI/CD",
        choice: "GitHub Actions + AWS OIDC + ECR SHA tagging",
        rationale:
          "Runs fmt/validate, Python syntax checks, Docker build verification, ECR push, and rolling ECS redeployment without static IAM keys.",
      },
    ],
    securityHighlights: [
      "Containers run as an unprivileged non-root user (appuser).",
      "ALB enforces HTTPS termination while ECS tasks and RDS reside strictly in private subnets.",
      "Deletion protection enabled on ALB and RDS in production workspaces.",
      "Centralized container logs streamed to CloudWatch (/ecs/school-result-portal-prod) with 30-day retention.",
    ],
    lessonsLearned: [
      "Documented a tiered cost breakdown (~$15 Starter / ~$112 Standard / ~$400 Enterprise) showing that the NAT Gateway alone accounts for ~$35/month and can be replaced with VPC Endpoints to cut ~31% of baseline spend.",
      "Scheduled ECS Application Auto Scaling actions handle predictable exam-release windows before traffic hits.",
    ],
  },
  {
    index: "03",
    slug: "whistech-platform",
    title: "WhisTech Platform",
    subtitle: "Hardened 3-Tier Container Stack with Trivy & ECR Gates",
    category: "Containers & CI/CD",
    summary:
      "Replaced a legacy monolithic PHP app with a 3-tier containerized React, Node.js/Express, and PostgreSQL stack featuring multi-stage builds (93% size reduction), network isolation, and Trivy CVE gates.",
    scenario:
      "WhisTech Solutions needed parity between local Docker Compose development and production ECR artifacts, with automated security scanning capable of blocking vulnerable images before they reach a registry.",
    metrics: [
      { label: "Image Reduction", value: "93% (~85MB API / ~42MB UI)" },
      { label: "Security Gate", value: "Trivy (Fails HIGH/CRIT)" },
      { label: "Container User", value: "UID 1001 (Non-Root)" },
      { label: "Registry", value: "ECR Immutable Tags" },
    ],
    stack: [
      "Docker",
      "Docker Compose",
      "Nginx",
      "Node.js / Express",
      "React",
      "PostgreSQL 16",
      "Terraform",
      "AWS ECR",
      "GitHub Actions (OIDC)",
      "Trivy",
    ],
    repoUrl: "https://github.com/sensi012/whistech-platform",
    decisions: [
      {
        decision: "Multi-stage Docker builds",
        choice: "Separate builder/deps stages -> minimal runtime & Nginx alpine",
        rationale:
          "Strips build tools, devDependencies, and raw frontend source from production layers, shrinking 400–600MB images to ~85MB (API) and ~42MB (frontend).",
      },
      {
        decision: "Backend network internal: true",
        choice: "Dual Docker networks (frontend-net and internal backend-net)",
        rationale:
          "PostgreSQL 16 has zero outbound internet route and cannot be reached from the Nginx/frontend tier, limiting lateral movement.",
      },
      {
        decision: "Trivy with exit-code: 1",
        choice: "Hard CI failure + SARIF upload + SBOM & SLSA provenance",
        rationale:
          "Ensures HIGH or CRITICAL CVEs block pull requests and ECR pushes automatically rather than relying on advisory warnings.",
      },
      {
        decision: "PID 1 signal handling",
        choice: 'CMD ["node", "src/index.js"] with SIGTERM graceful shutdown',
        rationale:
          "Avoids npm swallowing SIGTERM so in-flight requests drain cleanly (up to 30s) and the pg pool closes before container exit.",
      },
    ],
    securityHighlights: [
      "Both API and frontend images drop privileges to UID 1001 before COPY instructions.",
      "Nginx reverse proxy enforces rate limiting, gzip, security headers, and health-gated upstreams.",
      "Express API enforces Helmet headers, Zod schema validation, correlation IDs (X-Request-ID), and structured pino JSON logs.",
      "Terraform provisions ECR repositories with IMMUTABLE tags, scan-on-push, and lifecycle cleanup policies.",
    ],
    lessonsLearned: [
      "Running Jest integration tests against a real PostgreSQL 16 service container in CI catches SQL migration and constraint issues that mocked unit tests miss.",
      "Idempotent SQL migration tracking (_migrations table) prevents duplicate DDL execution across container restarts.",
    ],
  },
  {
    index: "04",
    slug: "lumina",
    title: "Lumina Static Site CI/CD",
    subtitle: "Zero-Downtime S3 + CloudFront OAC Pipeline via GitHub OIDC",
    category: "Containers & CI/CD",
    summary:
      "Eliminated manual FTP uploads with a modular Terraform and GitHub Actions OIDC pipeline that dynamically discovers target AWS resources by tags, syncs static builds to private S3, and invalidates CloudFront.",
    scenario:
      "Manual FTP uploads had caused a 4-hour outage from a single partial deploy. The requirement was a fully auditable, zero-credential pipeline where a merge to main publishes globally over HTTPS within seconds.",
    metrics: [
      { label: "CI/CD Auth", value: "OIDC (15m STS Tokens)" },
      { label: "Origin Security", value: "Private S3 + SigV4 OAC" },
      { label: "Secret Storage", value: "0 Long-Lived AWS Keys" },
      { label: "State Locking", value: "S3 Native Lockfile" },
    ],
    stack: [
      "Terraform 1.15",
      "AWS S3",
      "AWS CloudFront (OAC)",
      "AWS IAM (OIDC)",
      "GitHub Actions",
      "AWS CLI",
      "React / Vite",
    ],
    repoUrl: "https://github.com/sensi012/Lumina",
    liveUrl: "https://d39ms03uehpi2i.cloudfront.net/",
    decisions: [
      {
        decision: "CloudFront Origin Access Control (OAC)",
        choice: "Private S3 bucket with Block Public Access enabled",
        rationale:
          "Replaces legacy OAI with SigV4-signed origin requests, ensuring users cannot bypass CloudFront security headers or TLS enforcement.",
      },
      {
        decision: "Dynamic resource lookup in CI",
        choice: "AWS CLI queries by Project/Environment tags instead of hardcoded IDs",
        rationale:
          "Keeps bucket names and distribution IDs out of GitHub repository secrets; only the scoped IAM deploy role ARN is required.",
      },
      {
        decision: "Provider-level default_tags",
        choice: "Centralized Project, Environment, and ManagedBy tags",
        rationale:
          "Guarantees consistent cost allocation and tag-based CLI discovery across every module without repetitive tag blocks.",
      },
      {
        decision: "Modular Terraform layout",
        choice: "Dedicated s3, cloudfront, and iam modules with remote S3 state",
        rationale:
          "Clean separation of concerns with native S3 state locking and zero DynamoDB lock table overhead.",
      },
    ],
    securityHighlights: [
      "Zero static AWS_ACCESS_KEY_ID or AWS_SECRET_ACCESS_KEY secrets stored anywhere.",
      "IAM OIDC trust policy scoped strictly to the target GitHub repository.",
      "Least-privilege deploy policy limited to S3 sync/delete, bucket/distribution discovery, and CloudFront invalidations.",
      "Global HTTPS enforced via CloudFront with TLS 1.2+.",
    ],
    lessonsLearned: [
      "Tag-driven resource discovery makes GitHub Actions workflows portable across environments without editing secrets whenever infrastructure is recreated.",
      "This exact S3 + CloudFront OAC + OIDC pattern now powers this portfolio site itself (extended with a CloudFront Function for Next.js clean routes).",
    ],
  },
  {
    index: "05",
    slug: "jtech-server-monitoring",
    title: "Jtech Server Monitoring",
    subtitle: "EC2 Hardening, Zero-SSH SSM & CloudWatch Observability",
    category: "Security & Observability",
    summary:
      "Hardened Amazon Linux 2023 infrastructure provisioned with Terraform: zero open inbound ports via SSM Session Manager, IMDSv2 enforcement, fail2ban/sysctl hardening, and custom CloudWatch memory/disk alarms.",
    scenario:
      "Legacy EC2 instances had port 22 open to the internet, password auth enabled, and relied solely on AWS default hypervisor metrics — leaving memory exhaustion and full disks invisible until services crashed silently.",
    metrics: [
      { label: "Inbound Rules", value: "0 Open Ports (No SSH)" },
      { label: "Metadata", value: "IMDSv2 Required" },
      { label: "Alarms", value: "4 CloudWatch -> SNS" },
      { label: "Log Retention", value: "90-Day Audit Trail" },
    ],
    stack: [
      "Terraform 1.15",
      "AWS EC2 (AL2023)",
      "SSM Session Manager",
      "CloudWatch Agent",
      "CloudWatch Alarms & Logs",
      "Amazon SNS",
      "fail2ban",
      "auditd / sysctl",
      "dnf-automatic",
    ],
    repoUrl:
      "https://github.com/sensi012/Linux-server-hardening-automated-monitoring",
    decisions: [
      {
        decision: "Eliminate SSH entirely",
        choice: "AWS Systems Manager Session Manager over outbound HTTPS (443)",
        rationale:
          "Removes port 22 attack surface and static SSH key rotation; access is centrally granted/revoked via IAM and sessions are logged.",
      },
      {
        decision: "Close AWS memory & disk blind spots",
        choice: "CloudWatch Agent publishing to custom namespace Jtech/EC2",
        rationale:
          "Hypervisor metrics only cover CPU, network, and disk IOPS; OS-level agent metrics expose mem_used_percent and disk_used_percent every 60s.",
      },
      {
        decision: "Tuned alarm evaluation & recovery",
        choice: "2 periods for CPU/RAM, 1 period for Disk + ok_actions enabled",
        rationale:
          "Prevents noisy alerts on brief CPU spikes, reacts immediately to 90% disk saturation, and sends SNS recovery notices when alarms clear.",
      },
      {
        decision: "Immutable first-boot hardening",
        choice: "user_data script with set -euo pipefail + dynamic AL2023 AMI lookup",
        rationale:
          "Applies sysctl kernel controls, fail2ban, and security-only dnf-automatic patching before any application or engineer touches the box.",
      },
    ],
    securityHighlights: [
      "Hypervisor-enforced IMDSv2 (http_tokens = required) mitigates SSRF credential theft.",
      "Kernel sysctl hardening: SYN flood cookies, disabled IP forwarding/ICMP redirects, martian packet logging.",
      "fail2ban bans brute-force IPs for 1 hour after 3 failures in 10 minutes, shipping logs to /jtech/ec2/fail2ban.",
      "Three CloudWatch log groups (/jtech/ec2/harden, /jtech/ec2/auth, /jtech/ec2/fail2ban) with 90-day retention and an on-call runbook.",
    ],
    lessonsLearned: [
      "user_data executes once at instance creation; updating harden.sh requires replacing the instance via Terraform or running via SSM Run Command.",
      "SSM agent registration takes 2–3 minutes post-boot before start-session accepts connections.",
      "ok_actions closes the on-call feedback loop so engineers get automated confirmation when an incident resolves.",
    ],
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}
