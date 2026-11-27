export interface SkillGroup {
  category: string;
  items: string[];
}

export interface Certification {
  name: string;
  issuer: string;
  primary?: boolean;
}

export const PROFILE = {
  fullName: "Adepegba Isaiah Ayooluwa",
  displayName: "Isaiah Adepegba",
  role: "Junior DevOps Engineer",
  location: "Lagos State, Nigeria",
  availability: "Open to Junior DevOps & Cloud Engineering roles",
  email: "isaiahadepegba@gmail.com",
  github: "https://github.com/sensi012",
  githubHandle: "sensi012",
  linkedin: "https://linkedin.com/in/isaiah-adepegba",
  linkedinHandle: "in/isaiah-adepegba",
  portraitSrc: "/images/isaiah.jpg",
  portraitAlt: "Portrait of Isaiah Adepegba",
  summary:
    "Junior DevOps Engineer with hands-on experience designing and provisioning production-style AWS infrastructure — multi-tier VPCs, container compute, CI/CD pipelines, and observability — using modular Terraform across independent builds. Comfortable working across AWS, Azure, Python scripting, and Git/GitHub workflows, with a habit of documenting architecture decisions and lessons learned on every build.",
} as const;

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: "Cloud (AWS)",
    items: [
      "VPC",
      "EC2",
      "ECS Fargate",
      "ALB",
      "Auto Scaling",
      "RDS",
      "Lambda",
      "API Gateway",
      "DynamoDB",
      "S3",
      "CloudFront (OAC)",
      "IAM",
      "Secrets Manager",
      "CloudWatch",
      "SSM",
      "ECR",
      "SNS",
    ],
  },
  {
    category: "Infrastructure as Code",
    items: [
      "Terraform (modular design)",
      "Remote S3 state & native locking",
      "Terraform Workspaces",
      "Least-privilege IAM",
      "Packer",
    ],
  },
  {
    category: "Containers & CI/CD",
    items: [
      "Docker (multi-stage builds)",
      "Docker Compose",
      "GitHub Actions (OIDC auth)",
      "Trivy CVE scanning",
      "SBOM & SLSA provenance",
      "Nginx",
    ],
  },
  {
    category: "Scripting, OS & Other Cloud",
    items: [
      "Python (boto3, FastAPI, Flask)",
      "Bash",
      "Linux hardening (fail2ban, sysctl, auditd)",
      "Git & GitHub",
      "Microsoft Azure (AZ-900)",
    ],
  },
];

export const EDUCATION = {
  degree: "B.Tech, Physiology",
  institution: "Ladoke Akintola University of Technology (LAUTECH)",
  location: "Ogbomoso, Nigeria",
  period: "Nov 2019 – Dec 2024",
} as const;

export const CERTIFICATIONS: Certification[] = [
  {
    name: "Microsoft Certified: Azure Fundamentals (AZ-900)",
    issuer: "Microsoft",
    primary: true,
  },
  {
    name: "3MTT: Cloud Computing",
    issuer: "3MTT Nigeria",
  },
  {
    name: "Mentorship for Acceleration: Cloud Computing",
    issuer: "M4ACE",
  },
  {
    name: "AWS Educate: Introduction to Cloud 101",
    issuer: "Amazon Web Services",
  },
  {
    name: "AWS Development Tools & Services Overview",
    issuer: "AWS Skill Builder",
  },
  {
    name: "AWS Cloud Technology and Services Concepts",
    issuer: "DataCamp",
  },
  {
    name: "AWS Security and Cost Management Concepts",
    issuer: "DataCamp",
  },
  {
    name: "Getting Started with AWS",
    issuer: "Simplilearn",
  },
];
