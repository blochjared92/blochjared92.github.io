/* ============================================================
   Tools grouped by category, one row each. Brand icons come from
   the Simple Icons CDN. Hovering a tool lights it up in its brand color.
   ============================================================ */
import type { CSSProperties } from "react";
import { Cloud } from "lucide-react";
import SectionHeading from "./SectionHeading";

/* Map each skill to a Simple Icons slug + brand hex.
   Icons are served as SVGs from cdn.simpleicons.org.
   Tools without a distinct brand icon fall back to a generic dot. */
type Skill = { name: string; slug?: string; hex?: string; cloud?: boolean };

const skillCategories: { label: string; skills: Skill[] }[] = [
  {
    label: "Containers",
    skills: [
      { name: "OpenShift", slug: "redhatopenshift", hex: "EE0000" },
      { name: "Kubernetes", slug: "kubernetes", hex: "326CE5" },
      { name: "Docker", slug: "docker", hex: "2496ED" },
      { name: "Helm", slug: "helm", hex: "7C8CFF" },
      { name: "Podman", slug: "podman", hex: "B867CC" },
    ],
  },
  {
    label: "CI/CD & Automation",
    skills: [
      { name: "GitHub Actions", slug: "githubactions", hex: "2088FF" },
      { name: "Jenkins", slug: "jenkins", hex: "D24939" },
      { name: "Tekton / OpenShift Pipelines", slug: "tekton", hex: "FD495C" },
      { name: "ArgoCD", slug: "argo", hex: "EF7B4D" },
      { name: "Ansible", slug: "ansible", hex: "EE0000" },
    ],
  },
  {
    label: "Infrastructure as Code",
    skills: [
      { name: "Terraform", slug: "terraform", hex: "7B42BC" },
      { name: "Kustomize", slug: "kubernetes", hex: "326CE5" },
      { name: "YAML", slug: "yaml", hex: "CB171E" },
    ],
  },
  {
    label: "Monitoring",
    skills: [
      { name: "Prometheus", slug: "prometheus", hex: "E6522C" },
      { name: "Grafana", slug: "grafana", hex: "F46800" },
      { name: "Instana" },
      { name: "AppDynamics" },
      { name: "Splunk", slug: "splunk", hex: "FFFFFF" },
      { name: "Jaeger", slug: "jaeger", hex: "66CFE3" },
      { name: "AlertManager", slug: "prometheus", hex: "E6522C" },
    ],
  },
  {
    label: "Cloud & Messaging",
    skills: [
      { name: "AWS", cloud: true },
      { name: "Azure", cloud: true },
      { name: "Apache Kafka", slug: "apachekafka", hex: "FFFFFF" },
    ],
  },
  {
    label: "Languages",
    skills: [
      { name: "Python", slug: "python", hex: "3776AB" },
      { name: "Bash", slug: "gnubash", hex: "4EAA25" },
      { name: "JavaScript", slug: "javascript", hex: "F7DF1E" },
      { name: "Java/Kotlin", slug: "kotlin", hex: "7F52FF" },
    ],
  },
];

function SkillPill({ skill }: { skill: Skill }) {
  return (
    <span
      className="skill-pill inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-sm"
      style={{ "--brand": skill.hex ? `#${skill.hex}` : "var(--accent-1)" } as CSSProperties}
    >
      {skill.slug ? (
        <img
          src={`https://cdn.simpleicons.org/${skill.slug}/${skill.hex}`}
          alt=""
          aria-hidden="true"
          width={16}
          height={16}
          loading="lazy"
          className="w-4 h-4 flex-shrink-0"
          onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = "none"; }}
        />
      ) : skill.cloud ? (
        <Cloud className="w-4 h-4 flex-shrink-0" style={{ color: "var(--accent-1)" }} />
      ) : (
        <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: "var(--accent-1)" }} />
      )}
      {skill.name}
    </span>
  );
}

export default function SkillsSection() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <SectionHeading title="What I Work With" />
        <dl>
          {skillCategories.map((cat) => (
            <div key={cat.label} className="skill-row list-row md:grid-cols-[14rem_minmax(0,1fr)]">
              <dt className="fluid-body font-medium text-foreground">{cat.label}</dt>
              <dd className="flex flex-wrap gap-2">
                {cat.skills.map((skill) => (
                  <SkillPill key={skill.name} skill={skill} />
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
