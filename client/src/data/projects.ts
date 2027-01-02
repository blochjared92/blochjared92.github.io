/* ============================================================
   Single source of truth for portfolio projects.
   Used by the homepage teaser, /projects, and /project/:id.
   Palette: blue (#3b82f6) / purple (#8b5cf6) only.
   ============================================================ */

// Self-hosted - these used to point at a Manus-platform CDN URL, which is
// fine for a preview session but not something to depend on for a live site.
const OPENSHIFT_IMG = "/openshift-app.webp";
const AUTOMATION_IMG = "/automation-infra.webp";

export interface ProjectMetric {
  label: string;
  value: string;
}
export interface ProjectDecision {
  decision: string;
  rationale: string;
}
export interface Project {
  id: string;
  accent: string;
  title: string;
  subtitle: string;
  description: string;
  image?: string;
  github?: string;
  demo?: string;
  tags: string[];
  highlights: string[];
  metrics: ProjectMetric[];
  decisions?: ProjectDecision[];
  impact?: string;
  /* "concept" = not yet built. A planned project shown for the technical
     thinking behind it, not as a claim of shipped work. Omit for real,
     shipped projects. See portfolio-website below for the one project on
     this list that's actually real and independently verifiable. */
  status?: "concept";
}

export const projects: Project[] = [
  {
    id: "portfolio-website",
    accent: "#8b5cf6",
    title: "This Portfolio Website",
    subtitle: "A React and TypeScript application with automated CI/CD",
    description:
      "A single-page React application with a component-driven architecture. Every push to main runs a GitHub Actions workflow that type-checks, builds, and deploys the site to GitHub Pages. The next phase is migrating it to a containerized, self-hosted platform on my homelab.",
    image: "/portfolio-architecture.svg",
    github: "https://github.com/blochjared92/blochjared92.github.io",
    demo: "/",
    tags: ["React", "TypeScript", "Vite", "Tailwind CSS", "Framer Motion", "GitHub Actions"],
    highlights: [
      "Component-driven React and TypeScript front end, bundled with Vite",
      "Tailwind CSS with centralized design tokens for color and spacing",
      "Animations and page transitions with Framer Motion",
      "Automated type-checking, build, and deployment through GitHub Actions",
      "Responsive layout across mobile and desktop",
      "Adaptive rendering that disables heavy visual effects on small screens, low-core devices, and reduced-motion settings",
    ],
    // These come from the `vite build` output.
    metrics: [
      { label: "Initial JS + CSS (gzip)", value: "169KB" },
      { label: "Image Size Reduction", value: "98%" },
      { label: "Build Time", value: "<3s" },
    ],
    decisions: [
      { decision: "Centralized Design Tokens", rationale: "Color, spacing, and card styles are defined once and shared across every page, so the design stays consistent and global changes happen in one place." },
      { decision: "Adaptive Visual Effects", rationale: "The particle canvas only runs when the device supports it. It is disabled on small screens, low-core hardware, and reduced-motion settings to protect performance and accessibility." },
      { decision: "Separate Development and Production Builds", rationale: "Development tooling is restricted to the local dev server through the Vite config, which reduced the built index.html from 368KB to 1.2KB." },
      { decision: "WebP Image Delivery", rationale: "Images are encoded as WebP and sized for their display dimensions. The profile photo went from 1.9MB to 34KB, a 98% reduction." },
      { decision: "Route-Level Code Splitting", rationale: "The homepage is bundled up front as the most common entry point, and every other route loads on demand to keep the initial download small." },
    ],
    impact: "Result: a 1.2KB HTML entry point, on-demand route loading, and a fully automated path from commit to production.",
  },
  {
    id: "openshift-app",
    accent: "#3b82f6",
    title: "Flask + React on OpenShift",
    subtitle: "Full-stack application with Kubernetes-native deployment",
    status: "concept",
    description:
      "A full-stack application with a Flask API and React front end, packaged and deployed on Red Hat OpenShift. The scope covers containerization, Helm packaging, and an automated CI/CD pipeline.",
    image: OPENSHIFT_IMG,
    github: undefined,
    tags: ["OpenShift", "Flask", "React", "Docker", "Helm", "PostgreSQL"],
    highlights: [
      "Multi-stage Docker builds to keep the image lean",
      "Helm chart with environment-specific value overrides",
      "OpenShift Routes with TLS termination",
      "Horizontal Pod Autoscaling based on CPU metrics",
      "Persistent Volume Claims for database storage",
    ],
    metrics: [
      { label: "Status", value: "Planned" },
      { label: "Stack", value: "Flask+React" },
      { label: "Target", value: "OpenShift" },
    ],
    decisions: [
      { decision: "Container Image Size", rationale: "Multi-stage builds to separate build dependencies from the runtime image, with size measured before and after." },
      { decision: "Zero-Downtime Deployment Strategy", rationale: "Evaluating blue-green deployments through OpenShift Routes against rolling updates." },
    ],
    impact: "Goal: demonstrate the full path from application code to a production-style OpenShift deployment.",
  },
  {
    id: "automation-infra",
    accent: "#8b5cf6",
    title: "Infrastructure Automation",
    subtitle: "Helm charts, Ansible playbooks, and GitOps workflows",
    status: "concept",
    description:
      "An automation toolkit for containerized workloads, combining reusable Helm charts, Ansible provisioning, and a GitOps deployment workflow.",
    image: AUTOMATION_IMG,
    // aap-hashi-lab-2 (github.com/blochjared92/aap-hashi-lab-2) is the likely
    // home for this once it's far enough along to link.
    github: undefined,
    tags: ["Helm", "Docker", "GitOps", "Ansible", "Kubernetes", "YAML"],
    highlights: [
      "Reusable Helm chart library",
      "GitOps workflow with drift detection through ArgoCD",
      "Ansible playbooks for environment provisioning",
      "Docker Compose to Kubernetes migration",
      "Secret rotation through HashiCorp Vault",
    ],
    metrics: [
      { label: "Status", value: "Planned" },
      { label: "Core Tool", value: "ArgoCD" },
      { label: "Secrets", value: "Vault" },
    ],
    decisions: [
      { decision: "Preventing Environment Drift", rationale: "ArgoCD with automated sync, using Git as the single source of truth." },
      { decision: "Secrets Management", rationale: "HashiCorp Vault integrated with Kubernetes secrets to replace manual handling." },
    ],
    impact: "Goal: a fully declarative environment that can be rebuilt from source control.",
  },
  {
    id: "cicd-pipeline",
    accent: "#6366f1",
    title: "CI/CD Pipeline Templates",
    subtitle: "Reusable build, test, scan, and deploy stages",
    status: "concept",
    description:
      "A modular set of CI/CD pipeline templates for containerized applications, with standardized build, test, security scan, and deploy stages behind configurable gates.",
    image: "/cicd-pipeline-diagram.svg",
    github: undefined,
    tags: ["GitHub Actions", "Jenkins", "SonarQube", "Trivy", "ArgoCD"],
    highlights: [
      "Reusable GitHub Actions workflow templates",
      "Container image vulnerability scanning with Trivy",
      "Code quality gates with SonarQube",
      "Blue-green deployment support",
      "Slack and Teams notifications",
    ],
    metrics: [
      { label: "Status", value: "Planned" },
      { label: "Scanner", value: "Trivy" },
      { label: "Gate", value: "SonarQube" },
    ],
    decisions: [
      { decision: "Security Scan Performance", rationale: "Parallel scan stages with cached base images to limit added pipeline time." },
      { decision: "Pipeline Standardization", rationale: "Centralized reusable workflows that individual projects reference, rather than copied configuration." },
    ],
    impact: "Goal: a consistent, auditable path to deployment with clear quality and security gates.",
  },
];

export function getProject(id: string): Project | undefined {
  return projects.find((p) => p.id === id);
}
