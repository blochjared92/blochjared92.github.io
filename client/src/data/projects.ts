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
export interface ProjectChallenge {
  challenge: string;
  solution: string;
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
  challenges?: ProjectChallenge[];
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
    subtitle: "The site you're on, built with React and deployed with GitHub Actions",
    description:
      "This is the site you're on right now. It's a React app, and every time I push a change, GitHub Actions checks it, builds it, and puts it live on GitHub Pages. That works well for now, but the plan is to move it into a container and host it myself on my homelab. It's also turned into good practice at reading build output instead of assuming it's fine.",
    image: "/portfolio-architecture.svg",
    github: "https://github.com/blochjared92/blochjared92.github.io",
    demo: "/",
    tags: ["React", "TypeScript", "Vite", "Tailwind CSS", "Framer Motion", "GitHub Actions"],
    highlights: [
      "React and TypeScript, built with Vite",
      "Styled with Tailwind CSS",
      "Animated with Framer Motion",
      "Checked, built, and deployed by GitHub Actions on every push",
      "Works on phones as well as desktops",
      "Skips the heavier background effects on phones, slower devices, and for anyone who prefers less motion",
    ],
    // Every number here is reproducible: clone the repo, run `vite build`,
    // read the output. No Lighthouse score is quoted - this machine's Node
    // version couldn't run a real audit, and a made-up score is worse than
    // no score.
    metrics: [
      { label: "First load, JS + CSS", value: "169KB" },
      { label: "Smaller profile photo", value: "96%" },
      { label: "Build time", value: "<3s" },
    ],
    challenges: [
      { challenge: "Keeping every page looking like the same site", solution: "Colors, spacing, and card styles are defined once and shared, instead of being redone for each section" },
      { challenge: "Animations that don't slow the page down", solution: "The background animation checks the device first and turns itself off on small screens, slower hardware, and reduced-motion settings" },
      { challenge: "A dev tool was shipping to every visitor", solution: "A plugin left over from the tool I started this site with was adding a 368KB script to every page. I limited it to development, and the built index.html went from 368KB to 1.2KB with nothing else changing" },
      { challenge: "A 709KB PNG profile photo", solution: "Converted it to WebP at a size closer to how it's shown. It's now 28KB and I can't see a difference" },
      { challenge: "Every page's code loaded up front", solution: "The homepage loads right away, and the other pages load their code when you first open them" },
    ],
    impact: "My favorite fix here was getting the page's HTML from 368KB down to 1.2KB. I only found it because I read the build output.",
  },
  {
    id: "openshift-app",
    accent: "#3b82f6",
    title: "Flask + React on OpenShift",
    subtitle: "A small full-stack app, deployed the way I'd do it for real",
    status: "concept",
    description:
      "I want a project where I build both halves: a Flask API with a React front end, and the OpenShift setup that runs it. That means containers, a Helm chart, and a CI/CD pipeline, with a real app behind the YAML.",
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
    challenges: [
      { challenge: "Image size", solution: "Multi-stage builds should help. I'll know how much once there's something to measure" },
      { challenge: "Zero-downtime deploys", solution: "Leaning toward blue-green with OpenShift routes, but still weighing it against rolling updates" },
    ],
    impact: "Why it's on the list: I want to understand both the app and the platform it runs on.",
  },
  {
    id: "automation-infra",
    accent: "#8b5cf6",
    title: "Infrastructure Automation",
    subtitle: "Helm charts, playbooks, and GitOps",
    status: "concept",
    description:
      "A set of Helm charts, playbooks, and a GitOps workflow, sized to what one person can keep up with.",
    image: AUTOMATION_IMG,
    // aap-hashi-lab-2 (github.com/blochjared92/aap-hashi-lab-2) is the likely
    // home for this once it's far enough along to link.
    github: undefined,
    tags: ["Helm", "Docker", "GitOps", "Ansible", "Kubernetes", "YAML"],
    highlights: [
      "A few Helm charts I can reuse",
      "GitOps with ArgoCD, including drift detection",
      "Ansible playbooks to set up machines",
      "Moving Docker Compose services to Kubernetes",
      "Rotating secrets with Vault",
    ],
    metrics: [
      { label: "Status", value: "Planned" },
      { label: "Core Tool", value: "ArgoCD" },
      { label: "Secrets", value: "Vault" },
    ],
    challenges: [
      { challenge: "Environments drifting apart", solution: "Let ArgoCD keep everything in sync with Git" },
      { challenge: "Managing secrets by hand", solution: "Connect HashiCorp Vault to Kubernetes secrets" },
    ],
    impact: "Why it's on the list: I'd rather finish something small and real than plan something huge.",
  },
  {
    id: "cicd-pipeline",
    accent: "#6366f1",
    title: "CI/CD Pipeline Templates",
    subtitle: "Build, test, scan, and deploy steps I can reuse",
    status: "concept",
    description:
      "A set of pipeline templates that build, test, scan, and deploy a containerized app, so I'm not starting from scratch on every project.",
    image: "/cicd-pipeline-diagram.svg",
    github: undefined,
    tags: ["GitHub Actions", "Jenkins", "SonarQube", "Trivy", "ArgoCD"],
    highlights: [
      "Reusable GitHub Actions workflow templates",
      "Image scanning with Trivy",
      "Code quality gates with SonarQube",
      "Blue-green deployments",
      "Slack or Teams notifications",
    ],
    metrics: [
      { label: "Status", value: "Planned" },
      { label: "Scanner", value: "Trivy" },
      { label: "Gate", value: "SonarQube" },
    ],
    challenges: [
      { challenge: "Slow security scans", solution: "Run scans in parallel and cache base images" },
      { challenge: "Every project ending up with a different pipeline", solution: "Keep the shared steps in one place and have each project call them" },
    ],
    impact: "Why it's on the list: I want to be able to say exactly which step catches which kind of problem.",
  },
];

export function getProject(id: string): Project | undefined {
  return projects.find((p) => p.id === id);
}
