import type { DiagramId } from "@/data/projects";

function Box({
  x,
  y,
  w,
  h,
  title,
  subtitle,
  accent = false,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  title: string;
  subtitle?: string;
  accent?: boolean;
}) {
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx={4}
        fill="var(--surface)"
        stroke={accent ? "var(--accent)" : "var(--border-strong)"}
        strokeWidth={accent ? 1.5 : 1}
      />
      <text
        x={x + w / 2}
        y={subtitle ? y + h / 2 - 5 : y + h / 2 + 4}
        textAnchor="middle"
        fill="var(--ink)"
        fontSize="11.5"
        fontWeight="600"
        fontFamily="var(--font-mono)"
      >
        {title}
      </text>
      {subtitle ? (
        <text
          x={x + w / 2}
          y={y + h / 2 + 12}
          textAnchor="middle"
          fill="var(--muted)"
          fontSize="9.5"
          fontFamily="var(--font-sans)"
        >
          {subtitle}
        </text>
      ) : null}
    </g>
  );
}

function Zone({
  x,
  y,
  w,
  h,
  label,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  label: string;
}) {
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx={6}
        fill="var(--surface-subtle)"
        fillOpacity={0.55}
        stroke="var(--border-strong)"
        strokeDasharray="4 4"
        strokeWidth={1}
      />
      <text
        x={x + 10}
        y={y + 16}
        fill="var(--muted)"
        fontSize="9.5"
        fontWeight="600"
        fontFamily="var(--font-mono)"
      >
        {label}
      </text>
    </g>
  );
}

function Arrow({
  x1,
  y1,
  x2,
  y2,
  label,
}: {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  label?: string;
}) {
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  return (
    <g>
      <line
        x1={x1}
        y1={y1}
        x2={x2}
        y2={y2}
        stroke="var(--muted)"
        strokeWidth={1.25}
        markerEnd="url(#arrow-head)"
      />
      {label ? (
        <text
          x={mx}
          y={my - 5}
          textAnchor="middle"
          fill="var(--muted)"
          fontSize="9"
          fontFamily="var(--font-mono)"
        >
          {label}
        </text>
      ) : null}
    </g>
  );
}

function Defs() {
  return (
    <defs>
      <marker
        id="arrow-head"
        viewBox="0 0 10 10"
        refX="8"
        refY="5"
        markerWidth="6"
        markerHeight="6"
        orient="auto-start-reverse"
      >
        <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--muted)" />
      </marker>
    </defs>
  );
}

export function ArchitectureDiagram({ diagramId }: { diagramId: DiagramId }) {
  if (diagramId === "skipper") {
    return (
      <svg
        viewBox="0 0 760 320"
        role="img"
        aria-label="Skipper CLI intent-to-runtime architecture diagram"
        className="w-full h-auto"
      >
        <Defs />
        <Box
          x={16}
          y={132}
          w={116}
          h={56}
          title="Intent Input"
          subtitle="skipper.yaml / compose"
        />
        <Arrow x1={132} y1={160} x2={158} y2={160} />
        <Box
          x={158}
          y={126}
          w={124}
          h={68}
          title="Skipper CLI"
          subtitle="28 Cmds · JSON · Dry-Run"
          accent
        />

        <Zone x={304} y={18} w={206} h={284} label="CORE ENGINE (23 PKGS)" />
        <Box
          x={318}
          y={46}
          w={178}
          h={64}
          title="Smart Builder"
          subtitle="Go / Node / Py Distroless"
        />
        <Box
          x={318}
          y={128}
          w={178}
          h={64}
          title="K8s & GitOps Synth"
          subtitle="YAML · ArgoCD · Flux"
          accent
        />
        <Box
          x={318}
          y={210}
          w={178}
          h={68}
          title="Diagnostics & OpMem"
          subtitle="8 Rules · Ledger · 10 MCP"
        />

        <Arrow x1={282} y1={145} x2={318} y2={78} />
        <Arrow x1={282} y1={160} x2={318} y2={160} />
        <Arrow x1={282} y1={175} x2={318} y2={244} />

        <Zone x={532} y={18} w={212} h={284} label="TARGETS & SUPPLY CHAIN" />
        <Box
          x={546}
          y={46}
          w={184}
          h={64}
          title="Docker / Compose"
          subtitle="Local Multi-Service Stack"
        />
        <Box
          x={546}
          y={128}
          w={184}
          h={64}
          title="Kubernetes / kind"
          subtitle="Canary · Drift · Rollback"
          accent
        />
        <Box
          x={546}
          y={210}
          w={184}
          h={68}
          title="Security & Secrets"
          subtitle="Trivy · SBOM · Cosign · ESO"
        />

        <Arrow x1={496} y1={78} x2={546} y2={78} label="OCI" />
        <Arrow x1={496} y1={160} x2={546} y2={160} label="Apply" />
        <Arrow x1={496} y1={244} x2={546} y2={244} label="Gate" />
      </svg>
    );
  }

  if (diagramId === "shopnaija") {
    return (
      <svg
        viewBox="0 0 760 360"
        role="img"
        aria-label="ShopNaija 3-tier AWS architecture diagram"
        className="w-full h-auto"
      >
        <Defs />
        <Box x={20} y={145} w={105} h={52} title="Client" subtitle="HTTPS Traffic" />
        <Arrow x1={125} y1={171} x2={165} y2={171} />
        <Box
          x={165}
          y={140}
          w={130}
          h={62}
          title="CloudFront"
          subtitle="Edge CDN + OAC"
          accent
        />

        <Zone x={325} y={18} w={415} h={324} label="AWS VPC (3-TIER / MULTI-AZ)" />

        {/* Dynamic branch */}
        <Arrow x1={295} y1={155} x2={345} y2={95} label="/*" />
        <Box
          x={345}
          y={58}
          w={150}
          h={56}
          title="ALB (Public)"
          subtitle="TLS Termination"
        />
        <Arrow x1={495} y1={86} x2={545} y2={86} label=":8080" />
        <Box
          x={545}
          y={48}
          w={175}
          h={72}
          title="EC2 ASG (Private)"
          subtitle="FastAPI + SSM Deploy"
          accent
        />

        {/* RDS & Secrets */}
        <Arrow x1={632} y1={120} x2={632} y2={162} label=":5432" />
        <Box
          x={545}
          y={162}
          w={175}
          h={56}
          title="RDS PostgreSQL"
          subtitle="Multi-AZ Private DB"
        />

        <Arrow x1={545} y1={98} x2={445} y2={162} />
        <Box
          x={345}
          y={162}
          w={155}
          h={56}
          title="Secrets Manager"
          subtitle="Dynamic Credentials"
        />

        {/* Static Media & Lambda branch */}
        <Arrow x1={295} y1={188} x2={345} y2={265} label="OAC" />
        <Box
          x={345}
          y={245}
          w={155}
          h={62}
          title="Private S3"
          subtitle="Static + Uploads"
        />
        <Arrow x1={500} y1={276} x2={545} y2={276} label="Event" />
        <Box
          x={545}
          y={245}
          w={175}
          h={62}
          title="Lambda + CW/SNS"
          subtitle="Pillow Resize + Alerts"
        />
      </svg>
    );
  }

  if (diagramId === "school-result-portal") {
    return (
      <svg
        viewBox="0 0 760 280"
        role="img"
        aria-label="School Result Portal ECS Fargate architecture diagram"
        className="w-full h-auto"
      >
        <Defs />
        <Box x={20} y={115} w={110} h={52} title="Students" subtitle="Browser / PIN" />
        <Arrow x1={130} y1={141} x2={165} y2={141} />
        <Box x={165} y={110} w={115} h={62} title="CloudFront" subtitle="Route 53 + CDN" />

        <Zone x={305} y={24} w={435} h={230} label="AWS VPC (PUBLIC + PRIVATE SUBNETS)" />
        <Arrow x1={280} y1={141} x2={325} y2={141} label="HTTPS" />
        <Box x={325} y={110} w={120} h={62} title="ALB" subtitle="Public Subnets" />

        <Arrow x1={445} y1={141} x2={485} y2={141} />
        <Box
          x={485}
          y={62}
          w={230}
          h={72}
          title="ECS Fargate (Private)"
          subtitle="Flask + Gunicorn (2 -> 4 tasks)"
          accent
        />

        <Arrow x1={600} y1={134} x2={600} y2={170} label="SSL :5432" />
        <Box
          x={485}
          y={170}
          w={230}
          h={62}
          title="RDS PostgreSQL Multi-AZ"
          subtitle="Encrypted Private Subnet"
        />

        <Box
          x={325}
          y={192}
          w={125}
          h={46}
          title="GitHub OIDC"
          subtitle="ECR + Rolling Deploy"
        />
        <Arrow x1={387} y1={192} x2={485} y2={105} />
      </svg>
    );
  }

  if (diagramId === "whistech-platform") {
    return (
      <svg
        viewBox="0 0 760 320"
        role="img"
        aria-label="WhisTech containerised 3-tier architecture and CI pipeline diagram"
        className="w-full h-auto"
      >
        <Defs />
        <Zone x={20} y={18} w={720} h={172} label="RUNTIME STACK (DOCKER COMPOSE / NGINX)" />
        <Box x={36} y={78} w={95} h={56} title="Client" subtitle="HTTP :80" />
        <Arrow x1={131} y1={106} x2={166} y2={106} />
        <Box
          x={166}
          y={72}
          w={135}
          h={68}
          title="Nginx Proxy"
          subtitle="Rate Limit + Gzip"
          accent
        />

        <Arrow x1={301} y1={88} x2={342} y2={68} label="/*" />
        <Box
          x={342}
          y={42}
          w={160}
          h={52}
          title="React Frontend"
          subtitle="~42MB Alpine (UID 1001)"
        />

        <Arrow x1={301} y1={122} x2={342} y2={140} label="/api/*" />
        <Box
          x={342}
          y={114}
          w={160}
          h={58}
          title="Node / Express"
          subtitle="~85MB API (Helmet + Zod)"
          accent
        />

        <Zone x={528} y={36} w={196} h={138} label="backend-net (internal: true)" />
        <Arrow x1={502} y1={143} x2={544} y2={122} />
        <Box
          x={544}
          y={84}
          w={164}
          h={68}
          title="PostgreSQL 16"
          subtitle="No External Route"
        />

        <Zone x={20} y={208} w={720} h={96} label="CI/CD SECURITY GATE (GITHUB ACTIONS)" />
        <Box x={36} y={238} w={145} h={50} title="PR / Merge" subtitle="Jest + Real Postgres" />
        <Arrow x1={181} y1={263} x2={220} y2={263} />
        <Box
          x={220}
          y={238}
          w={165}
          h={50}
          title="Trivy CVE Gate"
          subtitle="Fail HIGH / CRITICAL"
          accent
        />
        <Arrow x1={385} y1={263} x2={425} y2={263} />
        <Box x={425} y={238} w={140} h={50} title="AWS OIDC" subtitle="Short-Lived STS" />
        <Arrow x1={565} y1={263} x2={600} y2={263} />
        <Box
          x={600}
          y={238}
          w={125}
          h={50}
          title="AWS ECR"
          subtitle="Immutable + SBOM"
        />
      </svg>
    );
  }

  if (diagramId === "lumina") {
    return (
      <svg
        viewBox="0 0 760 270"
        role="img"
        aria-label="Lumina zero-downtime S3 and CloudFront OIDC pipeline diagram"
        className="w-full h-auto"
      >
        <Defs />
        <Zone x={20} y={20} w={340} h={226} label="CI/CD DEPLOYMENT (ZERO STATIC KEYS)" />
        <Box x={40} y={62} w={135} h={54} title="git push main" subtitle="GitHub Actions" />
        <Arrow x1={175} y1={89} x2={210} y2={89} label="OIDC" />
        <Box
          x={210}
          y={62}
          w={130}
          h={54}
          title="AWS STS"
          subtitle="15m Temp Role"
          accent
        />
        <Arrow x1={190} y1={116} x2={190} y2={166} />
        <Box
          x={40}
          y={166}
          w={300}
          h={58}
          title="Dynamic AWS CLI Lookup"
          subtitle="Find bucket & CF by Project/Env tags"
        />

        <Zone x={390} y={20} w={350} h={226} label="GLOBAL STATIC DELIVERY (AWS)" />
        <Arrow x1={340} y1={195} x2={415} y2={195} label="s3 sync" />
        <Box
          x={415}
          y={166}
          w={150}
          h={58}
          title="Private S3"
          subtitle="Block Public Access"
        />

        <Arrow x1={490} y1={166} x2={490} y2={122} label="OAC SigV4" />
        <Box
          x={415}
          y={60}
          w={155}
          h={62}
          title="CloudFront CDN"
          subtitle="HTTPS TLS 1.2+ Edge"
          accent
        />
        <Arrow x1={570} y1={91} x2={610} y2={91} />
        <Box x={610} y={64} w={110} h={54} title="Browser" subtitle="Global Users" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 760 280"
      role="img"
      aria-label="Jtech Server Monitoring SSM and CloudWatch architecture diagram"
      className="w-full h-auto"
    >
      <Defs />
      <Box x={20} y={108} w={125} h={58} title="Engineer" subtitle="aws ssm session" />
      <Arrow x1={145} y1={137} x2={180} y2={137} label="IAM" />
      <Box
        x={180}
        y={104}
        w={135}
        h={66}
        title="SSM Tunnel"
        subtitle="HTTPS :443 Only"
        accent
      />
      <Arrow x1={315} y1={137} x2={350} y2={137} />

      <Zone x={350} y={24} w={195} h={230} label="HARDENED EC2 (0 INBOUND)" />
      <Box
        x={368}
        y={56}
        w={159}
        h={56}
        title="Amazon Linux 2023"
        subtitle="IMDSv2 + sysctl"
      />
      <Box
        x={368}
        y={122}
        w={159}
        h={50}
        title="fail2ban + auditd"
        subtitle="dnf-automatic sec"
      />
      <Box
        x={368}
        y={182}
        w={159}
        h={54}
        title="CloudWatch Agent"
        subtitle="Jtech/EC2 Mem/Disk"
        accent
      />

      <Arrow x1={527} y1={198} x2={578} y2={120} label="60s" />
      <Box
        x={578}
        y={56}
        w={162}
        h={74}
        title="CloudWatch"
        subtitle="4 Alarms + 90d Logs"
      />
      <Arrow x1={659} y1={130} x2={659} y2={174} label="Alarm/OK" />
      <Box
        x={578}
        y={174}
        w={162}
        h={60}
        title="SNS Topic"
        subtitle="On-Call Email Alerts"
        accent
      />
    </svg>
  );
}
